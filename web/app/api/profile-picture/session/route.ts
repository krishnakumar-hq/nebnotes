import { NextRequest, NextResponse } from 'next/server';
import { verifyFirebaseIdToken, verifyActiveStudentAccount } from '../../../../lib/firebaseServerAuth';
import { PROFILE_SESSION_COOKIE, PROFILE_SESSION_COOKIE_PATH } from '../../../../lib/profileImageSession';

const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const MAX_TOKEN_LENGTH = 8192;

export function isSameOriginMutation(req: NextRequest): boolean {
  const fetchSite = req.headers.get('sec-fetch-site')?.trim().toLowerCase();
  // An explicit cross-site/cross-origin signal always wins, even if a caller
  // supplies the custom same-origin header.
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none') return false;

  const origin = req.headers.get('origin');
  if (origin) {
    try {
      const parsedOrigin = new URL(origin);
      const forwardedHost = req.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
      const requestHost = forwardedHost || req.headers.get('host') || req.nextUrl.host;
      const forwardedProtocol = req.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
      const requestProtocol = forwardedProtocol
        ? forwardedProtocol.replace(/:$/, '') + ':'
        : req.nextUrl.protocol;
      return parsedOrigin.host.toLowerCase() === requestHost.toLowerCase() &&
        parsedOrigin.protocol === requestProtocol;
    } catch {
      return false;
    }
  }

  if (fetchSite === 'same-origin') return true;

  // Cloudflare's local Workers test proxy can omit Origin and Fetch Metadata.
  // This non-simple header is only sent by our same-origin fetch; cross-origin
  // browser requests require a CORS preflight, and this endpoint grants no CORS.
  return req.headers.get('x-neb-profile-session') === '1';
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
    const accountAccess = await verifyActiveStudentAccount(identity.uid, req.headers, req.url);
    if (!accountAccess.authorized) {
      return error(
        accountAccess.error || 'Student account access could not be confirmed.',
        accountAccess.status,
        accountAccess.code || 'ACCOUNT_STATUS_UNAVAILABLE'
      );
    }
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
