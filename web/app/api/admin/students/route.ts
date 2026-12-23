import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { deleteStudentAnalyticsData } from '../../../../lib/analytics/service';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';


const studentsLimiter = new BoundedRateLimiter(60_000, 40);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!studentsLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'students.read', {
    primaryOwnerOnly: true,
    auditAction: 'students_directory_read',
    auditTarget: '/api/admin/students',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json({ configured: false, students: [] }, { status: 200, headers: NO_STORE_HEADERS });
  }

  const { searchParams } = new URL(req.url);
  const query = (searchParams.get('q') || '').trim();
  const level = (searchParams.get('level') || '').trim();

  try {
    let sql = `SELECT student_key, education_level, grade_or_programme, semester, stream,
                      current_streak, longest_streak, total_active_days, last_study_date,
                      weekly_goal_minutes, monthly_goal_minutes, leaderboard_opt_in,
                      analytics_opt_out, created_at, updated_at
               FROM analytics_users WHERE deleted_at IS NULL`;
    const binds: unknown[] = [];

    if (query) {
      sql += ` AND (student_key LIKE ?${binds.length + 1} OR grade_or_programme LIKE ?${binds.length + 1})`;
      binds.push(`%${query}%`);
    }
    if (level && ['school', 'bachelors'].includes(level)) {
      sql += ` AND education_level = ?${binds.length + 1}`;
      binds.push(level);
    }

    sql += ` ORDER BY updated_at DESC LIMIT 100`;

    const stmt = db.prepare(sql);
    const res = await (binds.length > 0 ? stmt.bind(...binds) : stmt).all<Record<string, unknown>>();

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'students_directory_read',
      targetResource: 'analytics_users',
      result: 'success',
      context: { count: (res.results ?? []).length },
      ip,
    });

    return NextResponse.json(
      { configured: true, students: res.results ?? [] },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json({ configured: true, students: [] }, { status: 200, headers: NO_STORE_HEADERS });
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!studentsLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'students.support', {
    primaryOwnerOnly: true,
    requireReauth: true,
    auditAction: 'student_support_action',
    auditTarget: '/api/admin/students',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  const raw = body as Record<string, unknown>;
  const studentKey = typeof raw.studentKey === 'string' ? raw.studentKey.trim() : '';
  const action = typeof raw.action === 'string' ? raw.action.trim() : '';

  if (!/^stu_[a-f0-9]{28}$/.test(studentKey)) {
    return NextResponse.json({ error: 'Invalid studentKey format.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503, headers: NO_STORE_HEADERS });
  }

  const nowIso = new Date().toISOString();
  if (action === 'reset_goals') {
    await db
      .prepare(`UPDATE analytics_users SET weekly_goal_minutes = 150, monthly_goal_minutes = 600, updated_at = ?1 WHERE student_key = ?2`)
      .bind(nowIso, studentKey)
      .run();
  } else if (action === 'disable_leaderboard') {
    await db
      .prepare(`UPDATE analytics_users SET leaderboard_opt_in = 0, updated_at = ?1 WHERE student_key = ?2`)
      .bind(nowIso, studentKey)
      .run();
  } else if (action === 'deactivate') {
    try {
      await db
        .prepare(`UPDATE analytics_users SET account_status = 'deactivated', updated_at = ?1 WHERE student_key = ?2`)
        .bind(nowIso, studentKey)
        .run();
    } catch {
      await db
        .prepare(`UPDATE analytics_users SET analytics_opt_out = 1, updated_at = ?1 WHERE student_key = ?2`)
        .bind(nowIso, studentKey)
        .run();
    }
  } else if (action === 'reactivate') {
    try {
      await db
        .prepare(`UPDATE analytics_users SET account_status = 'active', deleted_at = NULL, updated_at = ?1 WHERE student_key = ?2`)
        .bind(nowIso, studentKey)
        .run();
    } catch {
      await db
        .prepare(`UPDATE analytics_users SET analytics_opt_out = 0, deleted_at = NULL, updated_at = ?1 WHERE student_key = ?2`)
        .bind(nowIso, studentKey)
        .run();
    }
  } else if (action === 'delete_analytics') {
    if (raw.confirmDelete !== true) {
      return NextResponse.json({ error: 'Explicit deletion confirmation is required.' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    const deleted = await deleteStudentAnalyticsData(studentKey, db);
    if (!deleted) {
      return NextResponse.json({ error: 'Could not delete student analytics records.' }, { status: 500, headers: NO_STORE_HEADERS });
    }
  } else if (action === 'delete_account') {
    if (raw.confirmDelete !== true) {
      return NextResponse.json({ error: 'Explicit deletion confirmation is required.' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    try {
      await db
        .prepare(`UPDATE analytics_users SET account_status = 'deleted', deleted_at = ?1, leaderboard_opt_in = 0, updated_at = ?1 WHERE student_key = ?2`)
        .bind(nowIso, studentKey)
        .run();
    } catch {
      await db
        .prepare(`UPDATE analytics_users SET deleted_at = ?1, leaderboard_opt_in = 0, updated_at = ?1 WHERE student_key = ?2`)
        .bind(nowIso, studentKey)
        .run();
    }
  } else {
    return NextResponse.json({ error: 'Unsupported support action.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  await logSecurityAudit({
    actorUid: auth.uid,
    actorRole: auth.role,
    action: `student_support_${action}`,
    targetResource: `analytics_users/${studentKey}`,
    result: 'success',
    ip,
  });

  await recordAdminActivity({
    sourceTool: 'admin-portal',
    actorUid: auth.uid,
    actorLabel: auth.email || auth.uid,
    actionType: 'user_updated',
    description: `Student support action "${action}" on ${studentKey}`,
    recordId: studentKey,
    recordType: 'student_account',
  });

  return NextResponse.json({ ok: true, studentKey, action }, { status: 200, headers: NO_STORE_HEADERS });
}
