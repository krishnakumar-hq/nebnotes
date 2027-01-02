import { NextRequest, NextResponse } from 'next/server';
import { logSecurityAudit, requirePermission, requireAdminMutation } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { deriveStudentKey } from '../../../../lib/analytics/pseudonym';
import {
  getAdminAnalyticsData,
  getStudentDashboardData,
  logAdminAuditAction,
  runRetentionCleanup,
} from '../../../../lib/analytics/service';


const adminAnalyticsLimiter = new BoundedRateLimiter(60_000, 60);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!adminAnalyticsLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many admin analytics requests.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await requirePermission(req.headers, 'analytics.read', {
    auditAction: 'analytics_admin_read',
    auditTarget: '/api/analytics/admin',
  });
  if (!auth.authorized || !auth.uid) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden' },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const adminKey = await deriveStudentKey(auth.uid, req.headers, req.url);
  const { searchParams } = new URL(req.url);

  const inspectStudentKey = searchParams.get('studentKey')?.trim();
  if (inspectStudentKey) {
    if (!/^stu_[a-f0-9]{28}$/.test(inspectStudentKey)) {
      return NextResponse.json(
        { error: 'Invalid studentKey format.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    const detail = await getStudentDashboardData(inspectStudentKey);
    if (!detail.configured) {
      return NextResponse.json(
        { error: 'Analytics database binding (ANALYTICS_DB) is not available.' },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }
    await logAdminAuditAction(adminKey, 'view_student_detail', inspectStudentKey);
    return NextResponse.json({ studentDetail: detail }, { status: 200, headers: NO_STORE_HEADERS });
  }

  const semRaw = searchParams.get('semester');
  const semNum = semRaw ? Number(semRaw) : undefined;

  const data = await getAdminAnalyticsData({
    educationLevel: searchParams.get('educationLevel') || undefined,
    gradeOrProgramme: searchParams.get('gradeOrProgramme') || undefined,
    semester: semNum && Number.isInteger(semNum) && semNum >= 1 && semNum <= 8 ? semNum : undefined,
    subjectId: searchParams.get('subjectId') || undefined,
    unitId: searchParams.get('unitId') || undefined,
    lessonId: searchParams.get('lessonId') || undefined,
    eventType: searchParams.get('eventType') || undefined,
    dateFrom: searchParams.get('dateFrom') || undefined,
    dateTo: searchParams.get('dateTo') || undefined,
  });

  if (!data.configured) {
    return NextResponse.json(
      { error: 'Analytics database binding (ANALYTICS_DB) is not available.' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(data, { status: 200, headers: NO_STORE_HEADERS });
}

export async function POST(req: NextRequest) {
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!adminAnalyticsLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many admin requests.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await requireAdminMutation(reauthRequest, 'settings.manage', {
    auditAction: 'analytics_retention_cleanup',
    auditTarget: '/api/analytics/admin',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  let body: { action?: string; retentionDays?: number };
  try {
    body = (await req.json()) as { action?: string; retentionDays?: number };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  const adminKey = await deriveStudentKey(auth.uid, req.headers, req.url);
  if (body.action === 'retention_cleanup') {
    const days = typeof body.retentionDays === 'number' ? Math.max(30, Math.min(365, body.retentionDays)) : 90;
    const res = await runRetentionCleanup(adminKey, days);
    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'analytics_retention_cleanup',
      targetResource: 'analytics_db',
      result: 'success',
      context: { retentionDays: days },
      ip,
    });
    return NextResponse.json({ ok: true, ...res }, { status: 200, headers: NO_STORE_HEADERS });
  }

  return NextResponse.json({ error: 'Unsupported admin action.' }, { status: 400, headers: NO_STORE_HEADERS });
}
