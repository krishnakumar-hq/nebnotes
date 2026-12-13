import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_SESSION_COOKIE } from '../../../../lib/adminPageAuth';
import { verifyFirebaseIdToken } from '../../../../lib/firebaseServerAuth';
import { PRIMARY_SUPER_ADMIN_UID } from '../../../../lib/rbacServer';

export const runtime = 'edge';

const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

function sameOriginRequest(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  return !origin || origin === new URL(req.url).origin;
}

export async function POST(req: NextRequest) {
  if (!sameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin session request rejected.' }, { status: 403, headers: NO_STORE });
  }
  const match = (req.headers.get('authorization') || '').match(/^Bearer\s+([A-Za-z0-9._-]+)$/);
  if (!match) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401, headers: NO_STORE });
  }

  try {
    const verified = await verifyFirebaseIdToken(match[1]);
    if (verified.uid !== PRIMARY_SUPER_ADMIN_UID || !verified.emailVerified) {
      return NextResponse.json({ error: 'Only the verified primary administrator can create this session.' }, { status: 403, headers: NO_STORE });
    }

    const expiresAt = typeof verified.claims.exp === 'number' ? verified.claims.exp : 0;
    const maxAge = Math.min(3600, expiresAt - Math.floor(Date.now() / 1000));
    if (maxAge < 1) {
      return NextResponse.json({ error: 'The Firebase session has expired.' }, { status: 401, headers: NO_STORE });
    }

    const response = NextResponse.json({ success: true }, { status: 200, headers: NO_STORE });
    response.cookies.set(ADMIN_SESSION_COOKIE, match[1], {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      path: '/admin',
      maxAge,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'The Firebase session could not be verified.' }, { status: 401, headers: NO_STORE });
  }
}

export async function DELETE(req: NextRequest) {
  if (!sameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin session request rejected.' }, { status: 403, headers: NO_STORE });
  }
  const response = NextResponse.json({ success: true }, { status: 200, headers: NO_STORE });
  response.cookies.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: '/admin',
    maxAge: 0,
  });
  return response;
}
