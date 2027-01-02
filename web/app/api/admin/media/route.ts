import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { getClientIp, BoundedRateLimiter } from '../../../../lib/securityUtils';
import { logSecurityAudit, requirePermission, requireAdminMutation } from '../../../../lib/rbacServer';
import {
  D1_MEDIA_CHUNK_BYTES,
  D1_MEDIA_MAX_FILE_BYTES,
  MediaStorageError,
} from '../../../../lib/d1MediaStorage';
import { getMediaStorage } from '../../../../lib/mediaBucket';
import { inferManagedAttachmentKind, managedMediaUrl } from '../../../../lib/managedContentAttachments';


const limiter = new BoundedRateLimiter(60_000, 60);
const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const MAX_ADMIN_PREVIEW_BYTES = D1_MEDIA_MAX_FILE_BYTES;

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
  'audio/webm': { extension: /\.(weba|webm)$/i, kind: 'audio' },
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

function safeOwnedKey(value: string, uid: string): boolean {
  return value.startsWith('school/' + uid + '/') &&
    /^school\/[A-Za-z0-9_-]{10,128}\/[a-f0-9-]{36}-[A-Za-z0-9._-]{1,120}$/i.test(value);
}

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  return !origin || origin === req.nextUrl.origin;
}

async function authorize(req: NextRequest, permission: 'content.read' | 'content.create' | 'content.edit', mutation = false) {
  if (!sameOrigin(req)) {
    return { ok: false as const, response: jsonError('Cross-origin media request rejected.', 403, 'ORIGIN_REJECTED') };
  }
  const auth = mutation
    ? await requireAdminMutation(req, permission, { primaryOwnerOnly: true, auditAction: 'managed_media_' + permission.replace('.', '_'), auditTarget: '/api/admin/media' })
    : await requirePermission(req.headers, permission, {
    primaryOwnerOnly: true,
    auditAction: 'managed_media_' + permission.replace('.', '_'),
    auditTarget: '/api/admin/media',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { error: auth.error || 'Forbidden', code: auth.code },
        { status: auth.status, headers: NO_STORE }
      ),
    };
  }
  return { ok: true as const, auth };
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many media requests. Please wait and retry.', 429);
  const result = await authorize(req, 'content.read');
  if (!result.ok) return result.response;
  const actorUid = result.auth.uid;
  const actorRole = result.auth.role;
  if (!actorUid || !actorRole) return jsonError('Verified owner identity is unavailable.', 401);

  const storage = getMediaStorage();
  if (!storage) {
    return jsonError('Media database is not configured. Bind MEDIA_DB to the D1 media database.', 503, 'MEDIA_DB_UNAVAILABLE');
  }

  try {
    const requestedFile = new URL(req.url).searchParams.get('file');
    if (requestedFile) {
      if (!safeOwnedKey(requestedFile, actorUid)) {
        return jsonError('Media file not found.', 404, 'MEDIA_NOT_FOUND');
      }
      const object = await storage.get(requestedFile);
      if (!object) return jsonError('Media file not found.', 404, 'MEDIA_NOT_FOUND');
      if (object.size > MAX_ADMIN_PREVIEW_BYTES) {
        return jsonError('This file exceeds the maximum D1 media preview size.', 413, 'MEDIA_PREVIEW_LIMIT');
      }
      const contentType = object.httpMetadata?.contentType || 'application/octet-stream';
      const safeInline = /^(image\/(jpeg|png|webp|gif)|video\/(mp4|webm|quicktime)|audio\/(mpeg|mp4|ogg|wav|webm)|application\/pdf)$/.test(contentType);
      const filename = requestedFile.split('/').pop()?.replace(/^[a-f0-9-]{36}-/i, '') || 'media-file';
      const headers = new Headers(NO_STORE);
      headers.set('Content-Type', contentType);
      headers.set('Content-Length', String(object.size));
      headers.set('X-Content-Type-Options', 'nosniff');
      headers.set('Content-Disposition', safeInline ? 'inline; filename="' + filename + '"' : 'attachment; filename="' + filename + '"');
      return new Response(object.body, { status: 200, headers });
    }

    const prefix = 'school/' + actorUid + '/';
    const [listing, quota] = await Promise.all([
      storage.list({ prefix, limit: 500 }),
      storage.getQuotaSummary(),
    ]);
    const assets = listing.objects.map((object) => {
      const name = object.key.slice(prefix.length).replace(/^[a-f0-9-]{36}-/i, '');
      const contentType = object.httpMetadata?.contentType || '';
      return {
        id: object.key.split('/').pop() || object.key,
        label: name || 'Uploaded file',
        url: managedMediaUrl(object.key),
        storageKey: object.key,
        size: object.size,
        uploadedAt: object.uploaded?.toISOString() || null,
        contentType,
        kind: inferManagedAttachmentKind(contentType, name),
      };
    });
    return NextResponse.json(
      {
        assets,
        truncated: listing.truncated,
        quota,
        maxFileBytes: D1_MEDIA_MAX_FILE_BYTES,
        chunkSizeBytes: D1_MEDIA_CHUNK_BYTES,
      },
      { headers: NO_STORE }
    );
  } catch {
    return jsonError('The media library could not be read from Cloudflare D1.', 503, 'MEDIA_LIST_FAILED');
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many uploads. Please wait and retry.', 429);
  const action = (req.headers.get('x-media-action') || '').trim().toLowerCase();
  // "init" creates the server-owned, short-lived upload session and is the
  // single logical authorization point for a multi-part upload. Every chunk,
  // finalize and abort request remains bound to that session's creator UID,
  // random session ID, expiry, size limit and chunk hashes in D1.
  const needsFreshPassword = action === 'init' || !['chunk', 'finalize', 'abort'].includes(action);
  const result = await authorize(req, 'content.create', needsFreshPassword);
  if (!result.ok) return result.response;
  const actorUid = result.auth.uid;
  const actorRole = result.auth.role;
  if (!actorUid || !actorRole) return jsonError('Verified owner identity is unavailable.', 401);

  const storage = getMediaStorage();
  if (!storage) {
    return jsonError('Media database is not configured. Bind MEDIA_DB to the D1 media database.', 503, 'MEDIA_DB_UNAVAILABLE');
  }

  if (action === 'init') {
    const body = (await req.json().catch(() => null)) as {
      filename?: unknown;
      fileName?: unknown;
      contentType?: unknown;
      size?: unknown;
    } | null;
    const rawName = typeof body?.filename === 'string'
      ? body.filename
      : typeof body?.fileName === 'string' ? body.fileName : null;
    const name = safeFileName(rawName);
    const declaredContentType = typeof body?.contentType === 'string'
      ? body.contentType.split(';')[0].trim().toLowerCase()
      : '';
    const inferredContentType = Object.entries(FILE_TYPES)
      .find(([, entry]) => entry.extension.test(name || ''))?.[0] || '';
    const declaredTypeMatchesExtension = Boolean(FILE_TYPES[declaredContentType]?.extension.test(name || ''));
    const contentType = declaredTypeMatchesExtension ? declaredContentType : inferredContentType || declaredContentType;
    const size = typeof body?.size === 'number' ? body.size : Number(body?.size || 0);
    const spec = FILE_TYPES[contentType];

    if (!name || !spec || !spec.extension.test(name)) {
      return jsonError('Unsupported file. Use a matching image, PDF, video, audio, or office-document extension.', 415, 'UNSUPPORTED_MEDIA_TYPE');
    }
    if (!Number.isSafeInteger(size) || size < 1 || size > D1_MEDIA_MAX_FILE_BYTES) {
      return jsonError('Files must be between 1 byte and 20 MiB.', 413, 'MEDIA_SIZE_LIMIT');
    }

    const storageKey = 'school/' + actorUid + '/' + crypto.randomUUID() + '-' + name;
    const extMatch = name.match(/\.([A-Za-z0-9]+)$/);
    try {
      const session = await storage.createUploadSession({
        key: storageKey,
        originalFilename: rawName?.slice(0, 140) || name,
        safeFilename: name,
        contentType,
        fileExtension: extMatch ? extMatch[1].toLowerCase() : '',
        totalSize: size,
        creatorUid: actorUid,
        creatorEmail: result.auth.email || undefined,
      });
      return NextResponse.json(session, { status: 201, headers: NO_STORE });
    } catch (err) {
      if (err instanceof MediaStorageError) return jsonError(err.message, err.status, err.code);
      return jsonError('Unable to initialize D1 upload session.', 503, 'MEDIA_INIT_FAILED');
    }
  }

  if (action === 'chunk') {
    const sessionId = (req.headers.get('x-upload-session-id') || '').trim();
    const chunkIndex = Number(req.headers.get('x-chunk-index') ?? -1);
    const expectedSha256 = (req.headers.get('x-chunk-sha256') || '').trim() || undefined;
    if (!sessionId) return jsonError('Missing upload session ID.', 400, 'MISSING_SESSION_ID');
    const buffer = await req.arrayBuffer().catch(() => null);
    if (!buffer || buffer.byteLength < 1) return jsonError('Chunk payload is empty.', 400, 'EMPTY_CHUNK');

    try {
      const chunkResult = await storage.uploadChunk({
        sessionId,
        creatorUid: actorUid,
        chunkIndex,
        bytes: new Uint8Array(buffer),
        expectedSha256,
      });
      return NextResponse.json(chunkResult, { status: 200, headers: NO_STORE });
    } catch (err) {
      if (err instanceof MediaStorageError) return jsonError(err.message, err.status, err.code);
      return jsonError('Chunk upload failed.', 503, 'CHUNK_UPLOAD_FAILED');
    }
  }

  if (action === 'finalize') {
    const body = (await req.json().catch(() => null)) as {
      sessionId?: unknown;
      contentType?: unknown;
      label?: unknown;
      sha256?: unknown;
    } | null;
    const sessionId = typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';
    if (!sessionId) return jsonError('Missing upload session ID.', 400, 'MISSING_SESSION_ID');

    try {
      const finalized = await storage.finalizeUpload({
        sessionId,
        creatorUid: actorUid,
        expectedSha256: typeof body?.sha256 === 'string' ? body.sha256.trim() : undefined,
      });
      const meta = await storage.head(finalized.key);
      const contentType = meta?.httpMetadata?.contentType || 'application/octet-stream';
      const label = meta?.customMetadata?.originalName || finalized.key.split('/').pop() || 'Uploaded file';
      const attachment = {
        id: finalized.key.split('/').pop() || sessionId,
        label,
        url: managedMediaUrl(finalized.key),
        storageKey: finalized.key,
        contentType,
        kind: inferManagedAttachmentKind(contentType, label),
        size: finalized.size,
      };
      await logSecurityAudit({
        actorUid,
        actorRole,
        action: 'managed_media_uploaded',
        targetResource: finalized.key,
        result: 'success',
        context: { contentType, size: finalized.size, storage: 'd1_blob' },
        ip,
      });
      return NextResponse.json({ attachment, quota: finalized.quota }, { status: 201, headers: NO_STORE });
    } catch (err) {
      if (err instanceof MediaStorageError) return jsonError(err.message, err.status, err.code);
      return jsonError('Unable to finalize upload.', 503, 'MEDIA_FINALIZE_FAILED');
    }
  }

  if (action === 'abort') {
    const body = (await req.json().catch(() => null)) as { sessionId?: unknown } | null;
    const sessionId = typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';
    if (sessionId) {
      await storage.abortUpload(sessionId, actorUid).catch(() => undefined);
    }
    return NextResponse.json({ aborted: true }, { status: 200, headers: NO_STORE });
  }

  // Single-request binary upload path (streamed into <= 1.5 MB D1 BLOB chunks)
  const name = safeFileName(req.headers.get('x-file-name'));
  const declaredContentType = (req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  const inferredContentType = Object.entries(FILE_TYPES)
    .find(([, entry]) => entry.extension.test(name || ''))?.[0] || '';
  const declaredTypeMatchesExtension = Boolean(FILE_TYPES[declaredContentType]?.extension.test(name || ''));
  const contentType = declaredTypeMatchesExtension ? declaredContentType : inferredContentType || declaredContentType;
  const sizeHeader = Number(req.headers.get('x-file-size') || req.headers.get('content-length') || 0);
  const spec = FILE_TYPES[contentType];
  if (!name || !spec || !spec.extension.test(name)) {
    return jsonError('Unsupported file. Use a matching image, PDF, video, audio, or office-document extension.', 415, 'UNSUPPORTED_MEDIA_TYPE');
  }
  if (!Number.isSafeInteger(sizeHeader) || sizeHeader < 1 || sizeHeader > D1_MEDIA_MAX_FILE_BYTES) {
    return jsonError('Files must be between 1 byte and 20 MiB.', 413, 'MEDIA_SIZE_LIMIT');
  }
  if (!req.body) return jsonError('The upload body is empty.', 400, 'EMPTY_UPLOAD');

  const bucketKey = 'school/' + actorUid + '/' + crypto.randomUUID() + '-' + name;
  let receivedBytes = 0;
  try {
    const checkedStream = req.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        receivedBytes += chunk.byteLength;
        if (receivedBytes > D1_MEDIA_MAX_FILE_BYTES || receivedBytes > sizeHeader) {
          throw new MediaStorageError('Upload exceeded its declared size.', 413, 'MEDIA_SIZE_LIMIT');
        }
        controller.enqueue(chunk);
      },
      flush() {
        if (receivedBytes !== sizeHeader) {
          throw new MediaStorageError('Upload size did not match its declared size.', 400, 'MEDIA_SIZE_MISMATCH');
        }
      },
    }));

    await storage.put(bucketKey, checkedStream, {
      httpMetadata: {
        contentType,
        contentDisposition: 'inline; filename="' + name + '"',
        cacheControl: 'public, max-age=31536000, immutable',
      },
      customMetadata: {
        uploadedByUid: actorUid,
        uploadedByEmail: result.auth.email || '',
        originalName: name,
      },
    });
    const quota = await storage.getQuotaSummary();
    const attachment = {
      id: bucketKey.split('/').pop() || crypto.randomUUID(),
      label: name,
      url: managedMediaUrl(bucketKey),
      storageKey: bucketKey,
      contentType,
      kind: spec.kind,
      size: receivedBytes,
    };
    await logSecurityAudit({
      actorUid,
      actorRole,
      action: 'managed_media_uploaded',
      targetResource: bucketKey,
      result: 'success',
      context: { contentType, size: receivedBytes, storage: 'd1_blob' },
      ip,
    });
    return NextResponse.json({ attachment, quota }, { status: 201, headers: NO_STORE });
  } catch (err) {
    try { await storage.delete(bucketKey); } catch { /* best-effort cleanup */ }
    if (err instanceof MediaStorageError) return jsonError(err.message, err.status, err.code);
    return jsonError('Upload failed or the actual file size did not match the declared size. No file was accepted.', 503, 'MEDIA_UPLOAD_FAILED');
  }
}

export async function DELETE(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many media changes. Please wait and retry.', 429);
  const result = await authorize(req, 'content.edit', true);
  if (!result.ok) return result.response;
  const actorUid = result.auth.uid;
  const actorRole = result.auth.role;
  if (!actorUid || !actorRole) return jsonError('Verified owner identity is unavailable.', 401);
  const payload = await req.json().catch(() => null) as { storageKey?: unknown } | null;
  const key = typeof payload?.storageKey === 'string' ? payload.storageKey : '';
  if (!safeOwnedKey(key, actorUid)) {
    return jsonError('Invalid media asset reference.', 400, 'INVALID_MEDIA_KEY');
  }
  const storage = getMediaStorage();
  if (!storage) {
    return jsonError('Media database is not configured.', 503, 'MEDIA_DB_UNAVAILABLE');
  }

  const db = getAnalyticsDb();
  if (!db) return jsonError('Content storage is unavailable. The file was not deleted.', 503, 'D1_UNAVAILABLE');
  try {
    const referencedSite = await db.prepare(
      "SELECT id, title, status FROM managed_site_content WHERE EXISTS (" +
      "SELECT 1 FROM json_each(COALESCE(attachments_json,'[]')) AS attachment " +
      "WHERE json_extract(attachment.value,'$.storageKey') = ?1) LIMIT 1"
    ).bind(key).first<{ id: string; title: string; status: string }>();
    if (referencedSite) {
      return jsonError('This file is still attached to "' + referencedSite.title + '" (' + referencedSite.status + '). Remove it from that content and save before deleting the file.', 409, 'MEDIA_IN_USE');
    }

    try {
      const referencedBachelor = await db.prepare(
        "SELECT id, title, status FROM managed_bachelor_content WHERE EXISTS (" +
        "SELECT 1 FROM json_each(COALESCE(attachments_json,'[]')) AS attachment " +
        "WHERE json_extract(attachment.value,'$.storageKey') = ?1) LIMIT 1"
      ).bind(key).first<{ id: string; title: string; status: string }>();
      if (referencedBachelor) {
        return jsonError('This file is still attached to CSIT resource "' + referencedBachelor.title + '" (' + referencedBachelor.status + '). Remove it before deleting the file.', 409, 'MEDIA_IN_USE');
      }
    } catch {
      // Optional if bachelor table is not yet present in minimal test DBs
    }

    await storage.delete(key);
    const quota = await storage.getQuotaSummary();
    await logSecurityAudit({
      actorUid,
      actorRole,
      action: 'managed_media_deleted',
      targetResource: key,
      result: 'success',
      ip,
    });
    return NextResponse.json({ success: true, quota }, { headers: NO_STORE });
  } catch {
    return jsonError('The media file could not be safely deleted. Check D1 bindings.', 503, 'MEDIA_DELETE_FAILED');
  }
}
