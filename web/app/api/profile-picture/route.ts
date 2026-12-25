import { NextRequest, NextResponse } from 'next/server';
import { verifyFirebaseIdToken } from '../../../lib/firebaseServerAuth';
import { getMediaStorage } from '../../../lib/mediaBucket';
import { MediaStorageError } from '../../../lib/d1MediaStorage';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 12);
const MAX_PROFILE_IMAGE_BYTES = 5 * 1024 * 1024;
const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const MEDIA_TYPES = {
  'image/jpeg': { extension: 'jpg', matches: (b: Uint8Array) => b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  'image/png': { extension: 'png', matches: (b: Uint8Array) => b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a },
  'image/webp': { extension: 'webp', matches: (b: Uint8Array) => b.length >= 12 && String.fromCharCode(b[0], b[1], b[2], b[3]) === 'RIFF' && String.fromCharCode(b[8], b[9], b[10], b[11]) === 'WEBP' },
} as const;

type SupportedImageType = keyof typeof MEDIA_TYPES;

function jsonError(message: string, status: number, code: string) {
  return NextResponse.json({ error: message, code }, { status, headers: NO_STORE });
}

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  return !origin || origin === req.nextUrl.origin;
}

async function authenticate(req: NextRequest) {
  if (!sameOrigin(req)) {
    return { ok: false as const, response: jsonError('Cross-origin profile image request rejected.', 403, 'ORIGIN_REJECTED') };
  }

  const authorization = req.headers.get('authorization') || '';
  const match = authorization.match(/^Bearer\s+([A-Za-z0-9._-]+)$/);
  if (!match) {
    return { ok: false as const, response: jsonError('Sign in to manage your profile picture.', 401, 'UNAUTHENTICATED') };
  }

  try {
    const identity = await verifyFirebaseIdToken(match[1]);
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

  const form = await req.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) return jsonError('Choose a profile image to upload.', 400, 'MISSING_FILE');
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
        cacheControl: 'private, max-age=900, must-revalidate',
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

  const body = await req.json().catch(() => null) as { profileImagePath?: unknown } | null;
  const storageKey = body?.profileImagePath;
  if (!ownedProfileImageKey(storageKey, auth.identity.uid)) {
    return jsonError('The profile image reference is invalid or does not belong to this account.', 400, 'INVALID_PROFILE_IMAGE_KEY');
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
