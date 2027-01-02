import { NextRequest, NextResponse } from 'next/server';
import { PRIMARY_SUPER_ADMIN_UID, requirePermission } from '../../../../../lib/rbacServer';
import { verifyFirebaseIdToken } from '../../../../../lib/firebaseServerAuth';
import { hasSupportedReauthIdentity, sha256Hex } from '../../../../../lib/adminReauth';
import {
  PYTHON_STUDIO_SESSION_COOKIE,
  PYTHON_STUDIO_SESSION_TTL_SECONDS,
  readPythonStudioSession,
} from '../../../../../lib/pythonStudioSession';

const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

function sameOriginRequest(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  return !origin || origin === new URL(req.url).origin;
}

export async function GET() {
  const session = await readPythonStudioSession();
  return NextResponse.json(
    { unlocked: Boolean(session), expiresAt: session?.expiresAt ?? null },
    { headers: NO_STORE }
  );
}

export async function POST(req: NextRequest) {
  if (!sameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin Studio unlock rejected.' }, { status: 403, headers: NO_STORE });
  }

  const payloadHash = await sha256Hex(JSON.stringify({ action: 'unlock', resource: 'workspace' }));
  const auth = await requirePermission(req.headers, 'dashboard.view', {
    primaryOwnerOnly: true,
    requireReauthProof: true,
    reauthBinding: {
      action: 'python_studio_unlock',
      resourceType: 'python_studio',
      resourceId: 'workspace',
      payloadHash,
    },
    auditAction: 'python_studio_unlock',
    auditTarget: '/admin/python-studio/api/session',
  });

  if (!auth.authorized || !auth.idToken || !auth.uid) {
    return NextResponse.json(
      { error: auth.error || 'Fresh provider reauthentication is required.', code: auth.code },
      { status: auth.status || 403, headers: NO_STORE }
    );
  }

  try {
    const verified = await verifyFirebaseIdToken(auth.idToken);
    const now = Math.floor(Date.now() / 1000);
    const authTime = typeof verified.claims.auth_time === 'number' ? verified.claims.auth_time : 0;
    const tokenExpiry = typeof verified.claims.exp === 'number' ? verified.claims.exp : 0;
    const maxAge = Math.min(PYTHON_STUDIO_SESSION_TTL_SECONDS, tokenExpiry - now);

    if (
      verified.uid !== PRIMARY_SUPER_ADMIN_UID ||
      !verified.emailVerified ||
      !hasSupportedReauthIdentity(verified) ||
      !authTime ||
      now - authTime > 60 ||
      maxAge < 1
    ) {
      return NextResponse.json(
        { error: 'A fresh linked-provider confirmation for the primary administrator is required.' },
        { status: 403, headers: NO_STORE }
      );
    }

    const response = NextResponse.json(
      { unlocked: true, expiresAt: Math.min(tokenExpiry, authTime + PYTHON_STUDIO_SESSION_TTL_SECONDS) },
      { headers: NO_STORE }
    );
    response.cookies.set(PYTHON_STUDIO_SESSION_COOKIE, auth.idToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      path: '/admin',
      maxAge,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: 'The Studio session could not be verified.' },
      { status: 401, headers: NO_STORE }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!sameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin Studio lock request rejected.' }, { status: 403, headers: NO_STORE });
  }
  const response = NextResponse.json({ locked: true }, { headers: NO_STORE });
  response.cookies.set(PYTHON_STUDIO_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: '/admin',
    maxAge: 0,
  });
  return response;
}
