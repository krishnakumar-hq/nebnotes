import { NextRequest, NextResponse } from 'next/server';
import { verifyFirebaseIdToken } from '../../../../lib/firebaseServerAuth';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { deriveStudentKey } from '../../../../lib/analytics/pseudonym';
import {
  deleteStudentAnalyticsData,
  getStudentDashboardData,
  updateStudentPreferences,
} from '../../../../lib/analytics/service';

export const runtime = 'edge';

const studentLimiter = new BoundedRateLimiter(60_000, 60);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

async function authenticateStudent(req: NextRequest): Promise<
  | { ok: true; studentKey: string }
  | { ok: false; response: NextResponse }
> {
  const authHeader = req.headers.get('authorization') || req.headers.get('Authorization') || '';
  const match = authHeader.match(/^Bearer\s+([A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+)$/);
  if (!match) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Authentication required to access personal learning analytics.' },
        { status: 401, headers: NO_STORE_HEADERS }
      ),
    };
  }

  try {
    const verified = await verifyFirebaseIdToken(match[1]);
    const studentKey = await deriveStudentKey(verified.uid);
    return { ok: true, studentKey };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Invalid authentication session.';
    const isSecretMissing = msg.includes('ANALYTICS_PSEUDONYM_PEPPER');
    return {
      ok: false,
      response: NextResponse.json(
        { error: isSecretMissing ? 'Authenticated analytics is not configured.' : msg },
        { status: isSecretMissing ? 503 : 401, headers: NO_STORE_HEADERS }
      ),
    };
  }
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!studentLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a moment.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await authenticateStudent(req);
  if (!auth.ok) return auth.response;

  const data = await getStudentDashboardData(auth.studentKey);
  if (!data.configured) {
    return NextResponse.json(
      { error: 'Analytics database binding (ANALYTICS_DB) is not available.' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }
  const { studentKey: _omittedStudentKey, ...publicDashboardData } = data;
  void _omittedStudentKey;
  return NextResponse.json(publicDashboardData, { status: 200, headers: NO_STORE_HEADERS });
}

export async function PATCH(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!studentLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many requests.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await authenticateStudent(req);
  if (!auth.ok) return auth.response;

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON body.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const updated = await updateStudentPreferences(auth.studentKey, {
    weeklyGoalMinutes:
      typeof body.weeklyGoalMinutes === 'number' ? body.weeklyGoalMinutes : undefined,
    monthlyGoalMinutes:
      typeof body.monthlyGoalMinutes === 'number' ? body.monthlyGoalMinutes : undefined,
    acceptConsent: body.acceptConsent === true,
    analyticsOptOut:
      typeof body.analyticsOptOut === 'boolean' ? body.analyticsOptOut : undefined,
    leaderboardOptIn:
      typeof body.leaderboardOptIn === 'boolean' ? body.leaderboardOptIn : undefined,
  });

  if (!updated) {
    return NextResponse.json(
      { ok: false, error: 'Analytics database binding (ANALYTICS_DB) is not available.' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json({ ok: updated }, { status: 200, headers: NO_STORE_HEADERS });
}

export async function DELETE(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!studentLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many requests.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await authenticateStudent(req);
  if (!auth.ok) return auth.response;

  const deleted = await deleteStudentAnalyticsData(auth.studentKey);
  if (!deleted) {
    return NextResponse.json(
      { ok: false, error: 'Analytics database binding (ANALYTICS_DB) is not available.' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }
  return NextResponse.json({ ok: deleted }, { status: 200, headers: NO_STORE_HEADERS });
}
