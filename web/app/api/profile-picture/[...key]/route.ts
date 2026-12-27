import { NextRequest, NextResponse } from 'next/server';
import { verifyFirebaseIdToken, verifyActiveStudentAccount, type VerifiedFirebaseToken } from '../../../../lib/firebaseServerAuth';
import { getMediaStorage } from '../../../../lib/mediaBucket';
import { PROFILE_SESSION_COOKIE } from '../../../../lib/profileImageSession';

const NO_STORE = {
  'Cache-Control': 'private, no-store, no-cache, must-revalidate',
  'Vary': 'Cookie',
  'X-Content-Type-Options': 'nosniff',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Content-Disposition': 'inline; filename="profile-picture"',
};

function jsonError(message: string, status: number, code: string) {
  return NextResponse.json(
    { error: message, code },
    { status, headers: { 'Cache-Control': 'no-store', 'Vary': 'Cookie', 'X-Content-Type-Options': 'nosniff' } }
  );
}

function readOwnedImageKey(req: NextRequest): { key: string; uid: string } | null {
  const prefix = '/api/profile-picture/';
  if (!req.nextUrl.pathname.startsWith(prefix)) return null;
  try {
    const parts = req.nextUrl.pathname.slice(prefix.length).split('/').map((part) => decodeURIComponent(part));
    if (parts.length !== 2) return null;
    const [uid, filename] = parts;
    if (!/^[A-Za-z0-9_-]{10,128}$/.test(uid)) return null;
    if (!/^[a-f0-9-]{36}-avatar\.(jpg|png|webp)$/i.test(filename)) return null;
    return { uid, key: 'profile-media/' + uid + '/' + filename };
  } catch {
    return null;
  }
}

/**
 * Profile images are private. The browser receives a short-lived HttpOnly
 * cookie from /api/profile-picture/session; the URL itself is never a bearer secret.
 */
export async function authorizeProfileImageOwner(
  req: NextRequest,
  requestedUid: string,
  verifier: (token: string) => Promise<VerifiedFirebaseToken> = verifyFirebaseIdToken
): Promise<{ ok: true } | { ok: false; response: NextResponse }> {
  const token = req.cookies.get(PROFILE_SESSION_COOKIE)?.value;
  if (!token || token.length > 8192) {
    return {
      ok: false,
      response: jsonError('Sign in to view this profile picture.', 401, 'PROFILE_SESSION_REQUIRED'),
    };
  }

  try {
    const identity = await verifier(token);
    if (identity.uid !== requestedUid) {
      return {
        ok: false,
        response: jsonError('You are not allowed to view another account’s profile picture.', 403, 'PROFILE_IMAGE_OWNER_MISMATCH'),
      };
    }
    const accountAccess = await verifyActiveStudentAccount(identity.uid, req.headers, req.url);
    if (!accountAccess.authorized) {
      return {
        ok: false,
        response: jsonError(
          accountAccess.error || 'Student account access could not be confirmed.',
          accountAccess.status,
          accountAccess.code || 'ACCOUNT_STATUS_UNAVAILABLE'
        ),
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      response: jsonError('The profile image session is invalid or expired. Sign in again.', 401, 'INVALID_PROFILE_SESSION'),
    };
  }
}

async function handle(req: NextRequest, headOnly = false) {
  const image = readOwnedImageKey(req);
  if (!image) return jsonError('Profile picture not found.', 404, 'PROFILE_IMAGE_NOT_FOUND');

  // Enforce identity-to-resource ownership before reading any D1 metadata or bytes.
  const key = image.key;
  const authorization = await authorizeProfileImageOwner(req, image.uid);
  if (!authorization.ok) return authorization.response;

  const storage = getMediaStorage();
  if (!storage) return jsonError('Profile image storage is unavailable.', 503, 'MEDIA_DB_UNAVAILABLE');

  try {
    const metadata = await storage.head(key);
    if (!metadata) return jsonError('Profile picture not found.', 404, 'PROFILE_IMAGE_NOT_FOUND');
    const contentType = metadata.httpMetadata?.contentType || '';
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(contentType) || metadata.size < 1 || metadata.size > 5 * 1024 * 1024) {
      return jsonError('Profile image metadata is invalid.', 415, 'INVALID_PROFILE_IMAGE_METADATA');
    }

    const headers = new Headers(NO_STORE);
    headers.set('Content-Type', contentType);
    headers.set('Content-Length', String(metadata.size));
    if (metadata.etag) headers.set('ETag', '"' + metadata.etag + '"');
    if (headOnly) return new Response(null, { status: 200, headers });

    const object = await storage.get(key);
    if (!object) return jsonError('Profile picture not found.', 404, 'PROFILE_IMAGE_NOT_FOUND');
    return new Response(object.body, { status: 200, headers });
  } catch {
    return jsonError('Profile image delivery is temporarily unavailable.', 503, 'PROFILE_IMAGE_DELIVERY_FAILED');
  }
}

export async function GET(req: NextRequest) { return handle(req, false); }
export async function HEAD(req: NextRequest) { return handle(req, true); }
