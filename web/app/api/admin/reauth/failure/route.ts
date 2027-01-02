import { NextRequest, NextResponse } from 'next/server';
import { logSecurityAudit, requirePermission } from '../../../../../lib/rbacServer';
import { getClientIp } from '../../../../../lib/securityUtils';
import { checkSharedRateLimit } from '../../../../../lib/sharedRateLimit';

const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const FAILURE_WINDOW_MS = 15 * 60_000;

/**
 * Records only the fact that Firebase rejected a password reauthentication.
 * The password and Firebase credential are never sent to this endpoint.
 * The caller must still hold the authenticated primary-admin session.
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
  if (!body || Object.keys(body).some((key) => key !== 'action') || !action || action.length > 80) {
    return NextResponse.json({ error: 'Invalid reauthentication failure report.' }, { status: 400, headers: HEADERS });
  }

  try {
    const [account, network] = await Promise.all([
      checkSharedRateLimit({
        scope: 'admin-reauth-failure-uid',
        identity: auth.uid,
        limit: 5,
        windowMs: FAILURE_WINDOW_MS,
      }),
      checkSharedRateLimit({
        scope: 'admin-reauth-failure-ip',
        identity: ip,
        limit: 20,
        windowMs: FAILURE_WINDOW_MS,
      }),
    ]);
    const limited = !account.allowed || !network.allowed;
    const retryAfter = Math.max(account.retryAfterSeconds, network.retryAfterSeconds);

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'admin_password_reauthentication_failed',
      targetResource: action,
      result: 'denied',
      context: { accountAttemptCount: Math.min(6, account.limit - (account.allowed ? 1 : 0)), rateLimited: limited },
      ip,
    });

    if (limited) {
      return NextResponse.json(
        { recorded: true, error: 'Too many failed password confirmations. Wait before trying again.', code: 'RATE_LIMITED' },
        { status: 429, headers: { ...HEADERS, 'Retry-After': String(retryAfter) } }
      );
    }

    return NextResponse.json({ recorded: true }, { headers: HEADERS });
  } catch {
    return NextResponse.json(
      { error: 'Authentication failure could not be recorded securely.', code: 'RATE_LIMIT_UNAVAILABLE' },
      { status: 503, headers: HEADERS }
    );
  }
}
