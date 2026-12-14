import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { getClientIp, BoundedRateLimiter } from '../../../../lib/securityUtils';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { getMediaBucket } from '../../../../lib/mediaBucket';
import { inferManagedAttachmentKind } from '../../../../lib/managedContentAttachments';

export const runtime = 'edge';

const MAX_FILE_BYTES = 100 * 1024 * 1024;
const limiter = new BoundedRateLimiter(60_000, 20);
const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

const FILE_TYPES: Record<string, { extension: RegExp; kind: 'image' | 'video' | 'audio' | 'pdf' | 'document' }> = {
  'image/jpeg': { extension: /\.(jpe?g)$/i, kind: 'image' },
  'image/png': { extension: /\.png$/i, kind: 'image' },
  'image/webp': { extension: /\.webp$/i, kind: 'image' },
  'image/gif': { extension: /\.gif$/i, kind: 'image' },
  'video/mp4': { extension: /\.mp4$/i, kind: 'video' },
  'video/webm': { extension: /\.webm$/i, kind: 'video' },
  'video/quicktime': { extension: /\.mov$/i, kind: 'video' },
  'audio/mpeg': { extension: /\.mp3$/i, kind: 'audio' },
  'audio/mp4': { extension: /\.m4a$/i, kind: 'audio' },
  'audio/ogg': { extension: /\.ogg$/i, kind: 'audio' },
  'audio/wav': { extension: /\.wav$/i, kind: 'audio' },
  'audio/webm': { extension: /\.weba?$/i, kind: 'audio' },
  'application/pdf': { extension: /\.pdf$/i, kind: 'pdf' },
  'application/msword': { extension: /\.doc$/i, kind: 'document' },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { extension: /\.docx$/i, kind: 'document' },
  'application/vnd.ms-excel': { extension: /\.xls$/i, kind: 'document' },
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': { extension: /\.xlsx$/i, kind: 'document' },
  'application/vnd.ms-powerpoint': { extension: /\.ppt$/i, kind: 'document' },
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': { extension: /\.pptx$/i, kind: 'document' },
  'text/plain': { extension: /\.txt$/i, kind: 'document' },
  'text/csv': { extension: /\.csv$/i, kind: 'document' },
};

function jsonError(error: string, status: number, code?: string) {
  return NextResponse.json({ error, code }, { status, headers: NO_STORE });
}

function safeFileName(raw: string | null): string | null {
  if (!raw) return null;
  let decoded = raw;
  try { decoded = decodeURIComponent(raw); } catch { return null; }
  const normalized = decoded.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  if (normalized.length > 140 || normalized.includes('/') || normalized.includes('\\') || normalized.includes('..')) return null;
  const safe = normalized.replace(/[^A-Za-z0-9._-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  return safe && safe.length <= 120 ? safe : null;
}

function mediaUrl(key: string): string {
  return '/api/media/' + key.split('/').map(encodeURIComponent).join('/');
}

function safeKey(value: unknown, uid: string): string | null {
  if (typeof value !== 'string') return null;
  const prefix = `school/${uid}/`;
  if (!value.startsWith(prefix)) return null;
  return /^school\/[A-Za-z0-9_-]{10,128}\/[a-f0-9-]{36}-[A-Za-z0-9._-]{1,120}$/i.test(value) ? value : null;
}

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  return !origin || origin === req.nextUrl.origin;
}

async function authorize(req: NextRequest, permission: 'content.read' | 'content.create' | 'content.edit') {
  if (!sameOrigin(req)) return { ok: false as const, response: jsonError('Cross-origin media request rejected.', 403, 'ORIGIN_REJECTED') };
  const auth = await requirePermission(req.headers, permission, {
    primaryOwnerOnly: true,
    requireReauth: permission !== 'content.read',
    auditAction: `managed_media_${permission.replace('.', '_')}`,
    auditTarget: '/api/admin/media',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return { ok: false as const, response: NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code },
      { status: auth.status, headers: NO_STORE }
    ) };
  }
  return { ok: true as const, auth };
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many media requests. Please wait and retry.', 429);
  const result = await authorize(req, 'content.read');
  if (!result.ok) return result.response;
  const bucket = getMediaBucket();
  if (!bucket) return jsonError('Media storage is not configured. Bind the Cloudflare R2 bucket as MEDIA_BUCKET.', 503, 'MEDIA_BUCKET_UNAVAILABLE');

  try {
    const prefix = `school/${result.auth.uid}/`;
    const listing = await bucket.list({ prefix, limit: 500 });
    const assets = listing.objects.map((object) => {
      const name = object.key.slice(prefix.length).replace(/^[a-f0-9-]{36}-/i, '');
      const contentType = object.httpMetadata?.contentType || '';
      return {
        id: object.key.split('/').pop() || object.key,
        label: name || 'Uploaded file',
        url: mediaUrl(object.key),
        storageKey: object.key,
        size: object.size,
        uploadedAt: object.uploaded?.toISOString() || null,
        contentType,
        kind: inferManagedAttachmentKind(contentType, name),
      };
    });
    return NextResponse.json({ assets, truncated: listing.truncated }, { headers: NO_STORE });
  } catch {
    return jsonError('The media library could not be read from Cloudflare R2.', 503, 'MEDIA_LIST_FAILED');
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many uploads. Please wait and retry.', 429);
  const result = await authorize(req, 'content.create');
  if (!result.ok) return result.response;

  const bucket = getMediaBucket();
  if (!bucket) return jsonError('Media storage is not configured. Create the R2 bucket and bind it as MEDIA_BUCKET before uploading.', 503, 'MEDIA_BUCKET_UNAVAILABLE');

  const name = safeFileName(req.headers.get('x-file-name'));
  const contentType = (req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  const sizeHeader = Number(req.headers.get('x-file-size') || req.headers.get('content-length') || 0);
  const spec = FILE_TYPES[contentType];
  if (!name || !spec || !spec.extension.test(name)) {
    return jsonError('Unsupported file. Use a matching image, PDF, video, audio, or office-document extension.', 415, 'UNSUPPORTED_MEDIA_TYPE');
  }
  if (!Number.isSafeInteger(sizeHeader) || sizeHeader < 1 || sizeHeader > MAX_FILE_BYTES) {
    return jsonError('Files must be between 1 byte and 100 MB.', 413, 'MEDIA_SIZE_LIMIT');
  }
  if (!req.body) return jsonError('The upload body is empty.', 400, 'EMPTY_UPLOAD');

  const bucketKey = `school/${result.auth.uid}/${crypto.randomUUID()}-${name}`;
  try {
    const uploadStream = req.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        controller.enqueue(chunk);
      },
    }));
    await bucket.put(bucketKey, uploadStream, {
      httpMetadata: {
        contentType,
        contentDisposition: `inline; filename="${name}"`,
        cacheControl: 'public, max-age=31536000, immutable',
      },
      customMetadata: {
        uploadedByUid: result.auth.uid,
        uploadedByEmail: result.auth.email || '',
        originalName: name,
      },
    });
    const attachment = {
      id: bucketKey.split('/').pop() || crypto.randomUUID(),
      label: name,
      url: mediaUrl(bucketKey),
      storageKey: bucketKey,
      contentType,
      kind: spec.kind,
      size: sizeHeader,
    };
    await logSecurityAudit({
      actorUid: result.auth.uid,
      actorRole: result.auth.role,
      action: 'managed_media_uploaded',
      targetResource: bucketKey,
      result: 'success',
      context: { contentType, size: sizeHeader },
      ip,
    });
    return NextResponse.json({ attachment }, { status: 201, headers: NO_STORE });
  } catch {
    return jsonError('Upload failed. Check the R2 binding, bucket availability and file size, then retry.', 503, 'MEDIA_UPLOAD_FAILED');
  }
}

export async function DELETE(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many media changes. Please wait and retry.', 429);
  const result = await authorize(req, 'content.edit');
  if (!result.ok) return result.response;
  const payload = await req.json().catch(() => null) as { storageKey?: unknown } | null;
  const key = safeKey(payload?.storageKey, result.auth.uid);
  if (!key) return jsonError('Invalid media asset reference.', 400, 'INVALID_MEDIA_KEY');
  const bucket = getMediaBucket();
  if (!bucket) return jsonError('Media storage is not configured.', 503, 'MEDIA_BUCKET_UNAVAILABLE');

  const db = getAnalyticsDb();
  if (db) {
    try {
      const referenced = await db.prepare(
        'SELECT id, title FROM managed_site_content WHERE attachments_json LIKE ?1 LIMIT 1'
      ).bind(`%${key}%`).first<{ id: string; title: string }>();
      if (referenced) return jsonError(`This file is attached to “${referenced.title}”. Remove it from that content and save before deleting the file.`, 409, 'MEDIA_IN_USE');
    } catch {
      return jsonError('Could not verify whether this file is still in use. The file was not deleted.', 503, 'MEDIA_REFERENCE_CHECK_FAILED');
    }
  }

  try {
    await bucket.delete(key);
    await logSecurityAudit({
      actorUid: result.auth.uid,
      actorRole: result.auth.role,
      action: 'managed_media_deleted',
      targetResource: key,
      result: 'success',
      ip,
    });
    return NextResponse.json({ success: true }, { headers: NO_STORE });
  } catch {
    return jsonError('The media file could not be deleted from R2.', 503, 'MEDIA_DELETE_FAILED');
  }
}
