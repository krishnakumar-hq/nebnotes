import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { isAdminPortalRole } from '../../../../lib/rbac';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';


const adminVerifyLimiter = new BoundedRateLimiter(60_000, 30);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

async function handleVerify(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!adminVerifyLimiter.check(ip)) {
    return NextResponse.json(
      { authorized: false, error: 'Too many verification requests. Please wait a moment.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  // This endpoint verifies the caller's current identity and updates only
  // last_verified_at security telemetry for that same UID. It is not an Admin
  // Portal content/account/settings mutation and runs during page bootstrap.
  const auth = await requirePermission(req.headers, 'dashboard.view', {
    auditAction: 'admin_verify',
    auditTarget: '/api/admin/verify',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json(
      { authorized: false, code: auth.code, diagnosticCode: auth.diagnosticCode, error: auth.error || 'Unauthorized' },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  if (!isAdminPortalRole(auth.role)) {
    return NextResponse.json(
      { authorized: false, code: 'FORBIDDEN', error: 'This account does not have an Admin Portal role.' },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const db = getAnalyticsDb();
  if (db) {
    try {
      await db
        .prepare(`UPDATE staff_roles SET last_verified_at = ?1,
          email = CASE WHEN ?3 = 1 AND ?4 IS NOT NULL THEN ?4 ELSE email END
          WHERE uid = ?2`)
        .bind(new Date().toISOString(), auth.uid, auth.emailVerified ? 1 : 0, auth.email || null)
        .run();
    } catch {
      // Ignore if migration 0004 is pending
    }
  }

  await logSecurityAudit({
    actorUid: auth.uid,
    actorRole: auth.role,
    action: 'admin_verify',
    targetResource: '/api/admin/verify',
    result: 'success',
    ip,
  });

  return NextResponse.json(
    {
      authorized: true,
      uid: auth.uid,
      email: auth.email,
      role: auth.role,
      permissions: auth.permissions ?? [],
      isPrimarySuperAdmin: Boolean(auth.isPrimarySuperAdmin),
      authTime: auth.authTime ?? 0,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function GET(req: NextRequest) {
  return handleVerify(req);
}

export async function POST(req: NextRequest) {
  return handleVerify(req);
}
