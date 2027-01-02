import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { deleteStudentAnalyticsData } from '../../../../lib/analytics/service';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { sha256Hex } from '../../../../lib/adminReauth';
import {
  findFirebaseUidForStudentKey,
  setFirebaseStudentAccountStatus,
} from '../../../../lib/firebaseAccountControls';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';


const studentsLimiter = new BoundedRateLimiter(60_000, 40);

function isMissingD1Table(error: unknown, table: string): boolean {
  const message = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return message.includes('no such table: ' + table.toLowerCase()) ||
    message.includes('no such table: main.' + table.toLowerCase());
}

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
    return NextResponse.json({
      error: 'Student database is unavailable. Verify the ANALYTICS_DB binding for this deployment.',
      code: 'ANALYTICS_DB_UNAVAILABLE',
    }, { status: 503, headers: NO_STORE_HEADERS });
  }

  const { searchParams } = new URL(req.url);
  const query = (searchParams.get('q') || '').trim().slice(0, 120);
  const level = (searchParams.get('level') || '').trim();
  try {
    let sql = `SELECT student_key, education_level, grade_or_programme, semester, stream,
                      current_streak, longest_streak, total_active_days, last_study_date,
                      weekly_goal_minutes, monthly_goal_minutes, leaderboard_opt_in,
                      analytics_opt_out,
                      CASE WHEN deleted_at IS NOT NULL AND account_status = 'active'
                           THEN 'deleted' ELSE account_status END AS account_status,
                      deleted_at, created_at, updated_at
               FROM analytics_users WHERE 1=1`;
    const binds: unknown[] = [];
    if (query) {
      sql += ` AND (student_key LIKE ?${binds.length + 1} OR grade_or_programme LIKE ?${binds.length + 1})`;
      binds.push(`%${query}%`);
    }
    if (level && ['school', 'bachelors'].includes(level)) {
      sql += ` AND education_level = ?${binds.length + 1}`;
      binds.push(level);
    }
    sql += ' ORDER BY updated_at DESC LIMIT 100';
    const stmt = db.prepare(sql);
    const result = await (binds.length ? stmt.bind(...binds) : stmt).all<Record<string, unknown>>();
    const students = result.results ?? [];

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'students_directory_read',
      targetResource: 'analytics_users',
      result: 'success',
      context: { count: students.length },
      ip,
    });
    return NextResponse.json({ configured: true, students }, { status: 200, headers: NO_STORE_HEADERS });
  } catch (error) {
    if (isMissingD1Table(error, 'analytics_users')) {
      return NextResponse.json({
        error: 'The student analytics table is missing from ANALYTICS_DB. Verify the existing analytics schema migrations.',
        code: 'STUDENT_ANALYTICS_SCHEMA_UNAVAILABLE',
      }, { status: 503, headers: NO_STORE_HEADERS });
    }
    console.error('[admin/students] Directory read failed.', {
      reason: error instanceof Error ? error.message.slice(0, 160) : 'unknown',
    });
    return NextResponse.json({
      error: 'The student directory could not be loaded from ANALYTICS_DB. No account status was changed.',
      code: 'STUDENT_DIRECTORY_UNAVAILABLE',
    }, { status: 503, headers: NO_STORE_HEADERS });
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!studentsLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  const raw = body as Record<string, unknown>;
  const studentKey = typeof raw.studentKey === 'string' ? raw.studentKey.trim() : '';
  const action = typeof raw.action === 'string' ? raw.action.trim() : '';
  const deleteAction = action === 'delete_analytics' || action === 'delete_account';

  if (!/^stu_[a-f0-9]{28}$/.test(studentKey)) {
    return NextResponse.json({ error: 'Invalid studentKey format.' }, { status: 400, headers: NO_STORE_HEADERS });
  }
  if (deleteAction && raw.confirmDelete !== true) {
    return NextResponse.json({ error: 'Explicit deletion confirmation is required.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  const operationPayload = {
    studentKey,
    action,
    ...(deleteAction ? { confirmDelete: true } : {}),
  };
  const payloadHash = await sha256Hex(JSON.stringify(operationPayload));
  const auth = await requirePermission(req.headers, 'students.support', {
    primaryOwnerOnly: true,
    requireReauthProof: true,
    reauthBinding: {
      action: 'student_support_action',
      resourceType: 'student_account',
      resourceId: studentKey,
      payloadHash,
    },
    auditAction: 'student_support_action',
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
    return NextResponse.json({
      error: 'Student database is unavailable. Verify the ANALYTICS_DB binding for this deployment.',
      code: 'ANALYTICS_DB_UNAVAILABLE',
    }, { status: 503, headers: NO_STORE_HEADERS });
  }

  try {
    const existing = await db
      .prepare('SELECT account_status FROM analytics_users WHERE student_key = ?1 LIMIT 1')
      .bind(studentKey)
      .first<{ account_status: string }>();
    if (!existing) {
      return NextResponse.json({ error: 'Student record was not found.' }, { status: 404, headers: NO_STORE_HEADERS });
    }
  } catch (error) {
    if (isMissingD1Table(error, 'analytics_users')) {
      return NextResponse.json({
        error: 'Student account records are not available in ANALYTICS_DB. Verify the existing analytics schema migrations.',
        code: 'STUDENT_ANALYTICS_SCHEMA_UNAVAILABLE',
      }, { status: 503, headers: NO_STORE_HEADERS });
    }
    return NextResponse.json({
      error: 'Student account status could not be verified. No account state was changed.',
      code: 'STUDENT_ACCOUNT_STATUS_UNVERIFIED',
    }, { status: 503, headers: NO_STORE_HEADERS });
  }

  const requiresFirebaseControl = action === 'deactivate' || action === 'reactivate' || action === 'delete_account';
  let firebaseUid: string | null = null;
  if (requiresFirebaseControl) {
    if (!auth.idToken) {
      return NextResponse.json({ error: 'Verified owner token is unavailable for Firebase account control.' }, { status: 503, headers: NO_STORE_HEADERS });
    }
    try {
      firebaseUid = await findFirebaseUidForStudentKey(studentKey, auth.idToken, req.headers, req.url);
    } catch {
      return NextResponse.json({ error: 'The Firebase student identity could not be verified. No account state was changed.' }, { status: 503, headers: NO_STORE_HEADERS });
    }
    if (!firebaseUid) {
      return NextResponse.json({ error: 'The Firebase profile for this student could not be matched. No account state was changed.' }, { status: 409, headers: NO_STORE_HEADERS });
    }
  }

  const nowIso = new Date().toISOString();
  try {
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
      if (!firebaseUid || !auth.idToken) throw new Error('Firebase identity could not be confirmed.');
      // Apply the restrictive Firebase rule first. If the D1 write then fails,
      // direct Firebase reads remain blocked and API reads also fail closed.
      await setFirebaseStudentAccountStatus(firebaseUid, 'deactivated', auth.idToken, nowIso);
      await db
        .prepare(`UPDATE analytics_users SET account_status = 'deactivated', updated_at = ?1 WHERE student_key = ?2`)
        .bind(nowIso, studentKey)
        .run();
    } else if (action === 'reactivate') {
      if (!firebaseUid || !auth.idToken) throw new Error('Firebase identity could not be confirmed.');
      // Keep Firestore restrictive until the D1 status is active. The central
      // API gate checks both stores, so a partial update never grants access.
      await db
        .prepare(`UPDATE analytics_users SET account_status = 'active', deleted_at = NULL, updated_at = ?1 WHERE student_key = ?2`)
        .bind(nowIso, studentKey)
        .run();
      await setFirebaseStudentAccountStatus(firebaseUid, 'active', auth.idToken, nowIso);
    } else if (action === 'delete_analytics') {
      const deleted = await deleteStudentAnalyticsData(studentKey, db);
      if (!deleted) {
        return NextResponse.json({ error: 'Could not delete student analytics records.' }, { status: 500, headers: NO_STORE_HEADERS });
      }
    } else if (action === 'delete_account') {
      if (!firebaseUid || !auth.idToken) throw new Error('Firebase identity could not be confirmed.');
      await setFirebaseStudentAccountStatus(firebaseUid, 'deleted', auth.idToken, nowIso);
      await db
        .prepare(`UPDATE analytics_users SET account_status = 'deleted', deleted_at = ?1, leaderboard_opt_in = 0, updated_at = ?1 WHERE student_key = ?2`)
        .bind(nowIso, studentKey)
        .run();
    } else {
      return NextResponse.json({ error: 'Unsupported support action.' }, { status: 400, headers: NO_STORE_HEADERS });
    }
  } catch (error) {
    if (isMissingD1Table(error, 'analytics_users')) {
      return NextResponse.json({
        error: 'Student account records are not available in ANALYTICS_DB. Verify the existing analytics schema migrations.',
        code: 'STUDENT_ANALYTICS_SCHEMA_UNAVAILABLE',
      }, { status: 503, headers: NO_STORE_HEADERS });
    }
    console.error('[admin/students] Account action failed before confirmation.', {
      action,
      message: error instanceof Error ? error.message.slice(0, 300) : 'Unknown error',
    });
    return NextResponse.json({
      error: 'Student support action failed. The account state was not confirmed.',
      code: 'STUDENT_SUPPORT_ACTION_FAILED',
    }, { status: 503, headers: NO_STORE_HEADERS });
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
