import { NextRequest, NextResponse } from 'next/server';
import { logSecurityAudit, requirePermission } from '../../../../../lib/rbacServer';
import { getClientIp } from '../../../../../lib/securityUtils';
import { checkSharedRateLimit } from '../../../../../lib/sharedRateLimit';

const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const REPORT_WINDOW_MS = 60_000;

/**
 * Records client-reported provider failure telemetry only.
 *
 * Firebase performs password/Google provider reauthentication on the client,
 * so this endpoint cannot independently verify that a credential attempt
 * failed. Reports are deliberately NOT used as lockout evidence. A stolen
 * authenticated session or same-origin script must not be able to lock the
 * administrator out by fabricating failure reports.
 */
export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  const auth = await requirePermission(req.headers, 'dashboard.view', {
    primaryOwnerOnly: true,
    auditAction: 'admin_reauth_failure_report',
    auditTarget: '/api/admin/reauth/failure',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: HEADERS });
  }

  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  const action = typeof body?.action === 'string' ? body.action.trim() : '';
  if (!body || Array.isArray(body) || Object.keys(body).some((key) => key !== 'action') || !action || action.length > 80) {
    return NextResponse.json({ error: 'Invalid reauthentication failure report.' }, { status: 400, headers: HEADERS });
  }

  try {
    const [actorLimit, networkLimit] = await Promise.all([
      checkSharedRateLimit({
        scope: 'admin-reauth-failure-report-uid',
        identity: auth.uid,
        limit: 30,
        windowMs: REPORT_WINDOW_MS,
      }),
      checkSharedRateLimit({
        scope: 'admin-reauth-failure-report-ip',
        identity: ip,
        limit: 60,
        windowMs: REPORT_WINDOW_MS,
      }),
    ]);
    if (!actorLimit.allowed || !networkLimit.allowed) {
      const retryAfter = Math.max(actorLimit.retryAfterSeconds, networkLimit.retryAfterSeconds);
      return NextResponse.json(
        { error: 'Too many failure telemetry reports. Please retry later.', code: 'RATE_LIMITED', lockoutEnforced: false },
        { status: 429, headers: { ...HEADERS, 'Retry-After': String(retryAfter) } }
      );
    }

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'admin_password_reauthentication_failure_reported',
      targetResource: action,
      result: 'denied',
      context: { clientReported: true, lockoutEnforced: false },
      ip,
    });

    return NextResponse.json({ recorded: true, lockoutEnforced: false }, { headers: HEADERS });
  } catch {
    return NextResponse.json(
      { error: 'Authentication failure telemetry could not be recorded.', code: 'RATE_LIMIT_UNAVAILABLE', lockoutEnforced: false },
      { status: 503, headers: HEADERS }
    );
  }
}
