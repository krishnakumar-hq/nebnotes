import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_SESSION_COOKIE } from '../../../../lib/adminPageAuth';
import { requirePermission } from '../../../../lib/rbacServer';
import { isAdminPortalRole } from '../../../../lib/rbac';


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
    const auth = await requirePermission(req.headers, 'dashboard.view', {
      auditAction: 'admin_session_issue',
      auditTarget: '/api/admin/session',
    });
    if (!auth.authorized || !auth.uid || !auth.role || !isAdminPortalRole(auth.role)) {
      return NextResponse.json(
        { error: auth.error || 'This account does not have an active Admin Portal role.' },
        { status: auth.status === 200 ? 403 : auth.status, headers: NO_STORE }
      );
    }

    const expiresAt = typeof auth.authTime === 'number'
      ? undefined
      : undefined;
    void expiresAt;
    const tokenParts = match[1].split('.');
    const claims = JSON.parse(Buffer.from(tokenParts[1], 'base64url').toString('utf8')) as { exp?: number };
    const maxAge = Math.min(3600, (typeof claims.exp === 'number' ? claims.exp : 0) - Math.floor(Date.now() / 1000));
    if (maxAge < 1) {
      return NextResponse.json({ error: 'The Firebase session has expired.' }, { status: 401, headers: NO_STORE });
    }

    const response = NextResponse.json({ success: true, role: auth.role }, { status: 200, headers: NO_STORE });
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
