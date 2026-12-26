import { NextRequest, NextResponse } from 'next/server';
import { verifyFirebaseIdToken } from '../../../../lib/firebaseServerAuth';
import { PROFILE_SESSION_COOKIE, PROFILE_SESSION_COOKIE_PATH } from '../../../../lib/profileImageSession';

const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const MAX_TOKEN_LENGTH = 8192;

function isSameOriginMutation(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (origin) return origin === req.nextUrl.origin;
  // Non-browser clients without Origin are rejected unless Fetch Metadata proves same-origin.
  return req.headers.get('sec-fetch-site') === 'same-origin';
}

function error(message: string, status: number, code: string) {
  return NextResponse.json({ error: message, code }, { status, headers: NO_STORE });
}

/**
 * Establishes an HttpOnly session used only by the browser's <img> request.
 * The Firebase ID token is never placed in a URL or exposed to client JavaScript.
 */
export async function POST(req: NextRequest) {
  if (!isSameOriginMutation(req)) {
    return error('Cross-origin profile session request rejected.', 403, 'ORIGIN_REJECTED');
  }

  const match = (req.headers.get('authorization') || '').match(/^Bearer\s+([A-Za-z0-9._-]+)$/);
  if (!match || match[1].length > MAX_TOKEN_LENGTH) {
    return error('A valid sign-in session is required.', 401, 'UNAUTHENTICATED');
  }

  try {
    const identity = await verifyFirebaseIdToken(match[1]);
    const expiresAt = typeof identity.claims.exp === 'number' ? identity.claims.exp : 0;
    const maxAge = Math.min(3600, expiresAt - Math.floor(Date.now() / 1000));
    if (maxAge < 1) {
      return error('The sign-in session has expired. Sign in again.', 401, 'SESSION_EXPIRED');
    }

    const response = NextResponse.json({ success: true }, { status: 200, headers: NO_STORE });
    response.cookies.set(PROFILE_SESSION_COOKIE, match[1], {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      path: PROFILE_SESSION_COOKIE_PATH,
      maxAge,
    });
    return response;
  } catch {
    return error('The sign-in session could not be verified.', 401, 'INVALID_TOKEN');
  }
}

/** Clears the browser-only image session after Firebase sign-out. */
export async function DELETE(req: NextRequest) {
  if (!isSameOriginMutation(req)) {
    return error('Cross-origin profile session request rejected.', 403, 'ORIGIN_REJECTED');
  }

  const response = NextResponse.json({ success: true }, { status: 200, headers: NO_STORE });
  response.cookies.set(PROFILE_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: PROFILE_SESSION_COOKIE_PATH,
    maxAge: 0,
  });
  return response;
}
