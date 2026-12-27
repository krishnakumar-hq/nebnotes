import { NextRequest, NextResponse } from 'next/server';
import { verifyFirebaseIdToken, verifyActiveStudentAccount } from '../../../lib/firebaseServerAuth';
import { getMediaStorage } from '../../../lib/mediaBucket';
import { MediaStorageError } from '../../../lib/d1MediaStorage';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 12);
const MAX_PROFILE_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_PROFILE_IMAGE_REQUEST_BYTES = MAX_PROFILE_IMAGE_BYTES + 64 * 1024;
const MAX_DELETE_BODY_BYTES = 8 * 1024;
const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const MEDIA_TYPES = {
  'image/jpeg': { extension: 'jpg', matches: (b: Uint8Array) => b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  'image/png': { extension: 'png', matches: (b: Uint8Array) => b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a },
  'image/webp': { extension: 'webp', matches: (b: Uint8Array) => b.length >= 12 && String.fromCharCode(b[0], b[1], b[2], b[3]) === 'RIFF' && String.fromCharCode(b[8], b[9], b[10], b[11]) === 'WEBP' },
} as const;

type SupportedImageType = keyof typeof MEDIA_TYPES;
type LimitedBodyResult = { body: ArrayBuffer } | { tooLarge: true };

function jsonError(message: string, status: number, code: string) {
  return NextResponse.json({ error: message, code }, { status, headers: NO_STORE });
}

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (origin) return origin === req.nextUrl.origin;
  return req.headers.get('sec-fetch-site') === 'same-origin';
}

/** Enforces a byte limit while reading; Content-Length alone is not trusted. */
export async function readLimitedBody(req: Request, maxBytes: number): Promise<LimitedBodyResult> {
  const declaredLength = Number(req.headers.get('content-length'));
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) return { tooLarge: true };

  if (!req.body) return { body: new ArrayBuffer(0) };
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => undefined);
      return { tooLarge: true };
    }
    chunks.push(value);
  }

  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { body: combined.buffer as ArrayBuffer };
}

async function authenticate(req: NextRequest) {
  if (!sameOrigin(req)) {
    return { ok: false as const, response: jsonError('Cross-origin profile image request rejected.', 403, 'ORIGIN_REJECTED') };
  }

  const authorization = req.headers.get('authorization') || '';
  const match = authorization.match(/^Bearer\s+([A-Za-z0-9._-]+)$/);
  if (!match || match[1].length > 8192) {
    return { ok: false as const, response: jsonError('Sign in to manage your profile picture.', 401, 'UNAUTHENTICATED') };
  }

  try {
    const identity = await verifyFirebaseIdToken(match[1]);
    const accountAccess = await verifyActiveStudentAccount(identity.uid, req.headers, req.url);
    if (!accountAccess.authorized) {
      return {
        ok: false as const,
        response: jsonError(
          accountAccess.error || 'Student account access could not be confirmed.',
          accountAccess.status,
          accountAccess.code || 'ACCOUNT_STATUS_UNAVAILABLE'
        ),
      };
    }
    return { ok: true as const, identity };
  } catch {
    return { ok: false as const, response: jsonError('Your sign-in session is invalid or expired. Sign in again.', 401, 'INVALID_TOKEN') };
  }
}

function ownedProfileImageKey(value: unknown, uid: string): value is string {
  return typeof value === 'string' &&
    value.startsWith('profile-media/' + uid + '/') &&
    /^profile-media\/[A-Za-z0-9_-]{10,128}\/[a-f0-9-]{36}-avatar\.(jpg|png|webp)$/i.test(value);
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many profile picture uploads. Please wait and retry.', 429, 'RATE_LIMITED');

  const auth = await authenticate(req);
  if (!auth.ok) return auth.response;

  const bounded = await readLimitedBody(req, MAX_PROFILE_IMAGE_REQUEST_BYTES);
  if ('tooLarge' in bounded) {
    return jsonError('The upload request exceeds the 5 MiB file limit.', 413, 'PROFILE_IMAGE_REQUEST_TOO_LARGE');
  }

  let form: FormData | null = null;
  try {
    const replayHeaders = new Headers(req.headers);
    replayHeaders.delete('content-length');
    const replayableRequest = new Request(req.url, {
      method: 'POST',
      headers: replayHeaders,
      body: bounded.body,
    });
    form = await replayableRequest.formData();
  } catch {
    return jsonError('The profile image upload is malformed.', 400, 'INVALID_MULTIPART_BODY');
  }

  const entries = Array.from(form.entries());
  const file = form.get('file');
  if (entries.length !== 1 || entries[0]?.[0] !== 'file' || !(file instanceof File)) {
    return jsonError('Upload exactly one file in the file field.', 400, 'INVALID_FILE_FIELD');
  }
  if (!file.size || file.size > MAX_PROFILE_IMAGE_BYTES) {
    return jsonError('Profile pictures must be between 1 byte and 5 MiB.', 413, 'PROFILE_IMAGE_SIZE_LIMIT');
  }

  const reportedType = file.type.toLowerCase().trim();
  const contentType = (reportedType === 'image/jpg' ? 'image/jpeg' : reportedType) as SupportedImageType;
  const mediaType = MEDIA_TYPES[contentType];
  if (!mediaType) return jsonError('Use a JPG, PNG, or WebP profile picture.', 415, 'UNSUPPORTED_IMAGE_TYPE');

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes.byteLength !== file.size || !mediaType.matches(bytes)) {
    return jsonError('The selected file does not match its declared image type.', 415, 'IMAGE_CONTENT_MISMATCH');
  }

  const storage = getMediaStorage();
  if (!storage) return jsonError('Free profile image storage is unavailable because the Cloudflare MEDIA_DB binding is missing.', 503, 'MEDIA_DB_UNAVAILABLE');

  const storageKey = 'profile-media/' + auth.identity.uid + '/' + crypto.randomUUID() + '-avatar.' + mediaType.extension;
  try {
    await storage.put(storageKey, bytes, {
      httpMetadata: {
        contentType,
        contentDisposition: 'inline; filename="avatar.' + mediaType.extension + '"',
        cacheControl: 'private, no-store',
      },
      customMetadata: {
        uploadedByUid: auth.identity.uid,
        uploadedByEmail: auth.identity.email || '',
        originalName: 'avatar.' + mediaType.extension,
      },
    });

    const photoURL = new URL(
      '/api/profile-picture/' + auth.identity.uid + '/' + storageKey.split('/').pop(),
      req.nextUrl.origin
    ).toString();

    return NextResponse.json(
      { photoURL, profileImagePath: storageKey, size: bytes.byteLength },
      { status: 201, headers: NO_STORE }
    );
  } catch (error) {
    try { await storage.delete(storageKey); } catch { /* best-effort cleanup */ }
    if (error instanceof MediaStorageError && error.code === 'MEDIA_QUOTA_EXCEEDED') {
      return jsonError('The application-enforced 400 MiB media cap is full. Remove unused media before uploading another image.', 507, 'MEDIA_QUOTA_EXCEEDED');
    }
    return jsonError('The profile image could not be saved to Cloudflare D1. Check the media storage status and retry.', 503, 'PROFILE_IMAGE_SAVE_FAILED');
  }
}

export async function DELETE(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many profile picture changes. Please wait and retry.', 429, 'RATE_LIMITED');

  const auth = await authenticate(req);
  if (!auth.ok) return auth.response;

  const bounded = await readLimitedBody(req, MAX_DELETE_BODY_BYTES);
  if ('tooLarge' in bounded) {
    return jsonError('The profile image deletion request is too large.', 413, 'REQUEST_TOO_LARGE');
  }

  let body: { profileImagePath?: unknown } | null = null;
  try {
    body = JSON.parse(new TextDecoder().decode(bounded.body)) as { profileImagePath?: unknown };
  } catch {
    return jsonError('The profile image deletion request is malformed.', 400, 'INVALID_JSON');
  }

  const storageKey = body?.profileImagePath;
  if (!ownedProfileImageKey(storageKey, auth.identity.uid)) {
    return jsonError('The profile image reference is invalid or does not belong to this account.', 403, 'PROFILE_IMAGE_OWNER_MISMATCH');
  }

  const storage = getMediaStorage();
  if (!storage) return jsonError('Free profile image storage is unavailable because the Cloudflare MEDIA_DB binding is missing.', 503, 'MEDIA_DB_UNAVAILABLE');

  try {
    await storage.delete(storageKey);
    return NextResponse.json({ deleted: true }, { headers: NO_STORE });
  } catch {
    return jsonError('The old profile image could not be removed from Cloudflare D1.', 503, 'PROFILE_IMAGE_DELETE_FAILED');
  }
}
