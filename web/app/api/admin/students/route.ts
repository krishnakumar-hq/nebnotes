import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { deleteStudentAnalyticsData } from '../../../../lib/analytics/service';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { sha256Hex } from '../../../../lib/adminReauth';
import {
  findFirebaseUidForStudentKey,
  getFirebaseStudentAccountControl,
  FirebaseStudentUidConflictError,
  needsFirebaseStudentAccountControlWrite,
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
    const pendingOperations = await db.prepare(
      `SELECT idempotency_key,student_key,student_uid,desired_status,firestore_status,d1_status,phase,updated_at
         FROM student_account_control_operations
        WHERE phase IN ('prepared','firestore_written','analytics_written','partial')
        ORDER BY updated_at DESC LIMIT 100`
    ).all<Record<string, unknown>>();
    const uidConflicts = await db.prepare(
      `SELECT id,requested_student_key,conflicting_student_key,document_path_uid,stored_uid,detected_at,resolution_status
         FROM student_account_control_conflicts
        WHERE resolution_status IN ('open','investigating')
        ORDER BY detected_at DESC LIMIT 100`
    ).all<Record<string, unknown>>();

    return NextResponse.json({
      configured: true,
      students,
      pendingAccountOperations: pendingOperations.results ?? [],
      uidConflicts: uidConflicts.results ?? [],
    }, { status: 200, headers: NO_STORE_HEADERS });
  } catch (error) {
    if (isMissingD1Table(error, 'analytics_users')) {
      return NextResponse.json({
        error: 'The student analytics table is missing from ANALYTICS_DB. Verify the existing analytics schema migrations.',
        code: 'STUDENT_ANALYTICS_SCHEMA_UNAVAILABLE',
      }, { status: 503, headers: NO_STORE_HEADERS });
    }
    if (
      isMissingD1Table(error, 'student_account_control_operations') ||
      isMissingD1Table(error, 'student_account_control_conflicts')
    ) {
      return NextResponse.json({
        error: 'Student account-control metadata is missing from ANALYTICS_DB. Apply migrations/0020_student_support_reliability.sql before loading the directory or changing account status.',
        code: 'STUDENT_ACCOUNT_CONTROL_SCHEMA_UNAVAILABLE',
        migrationRequired: '0020_student_support_reliability.sql',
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
  const accountStatusAction = action === 'deactivate' || action === 'reactivate' || action === 'delete_account';
  const operationId = typeof raw.operationId === 'string' ? raw.operationId.trim() : '';
  if (accountStatusAction && !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(operationId)) {
    return NextResponse.json({ error: 'A valid account-operation identifier is required.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  if (!/^stu_[a-f0-9]{28}$/.test(studentKey)) {
    return NextResponse.json({ error: 'Invalid studentKey format.' }, { status: 400, headers: NO_STORE_HEADERS });
  }
  if (deleteAction && raw.confirmDelete !== true) {
    return NextResponse.json({ error: 'Explicit deletion confirmation is required.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  const operationPayload = {
    studentKey,
    action,
    ...(accountStatusAction ? { operationId } : {}),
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

  let existing: { account_status: string; deleted_at: string | null } | null = null;
  try {
    existing = await db
      .prepare('SELECT account_status, deleted_at FROM analytics_users WHERE student_key = ?1 LIMIT 1')
      .bind(studentKey)
      .first<{ account_status: string; deleted_at: string | null }>();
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

  if (accountStatusAction) {
    if (!auth.idToken) {
      return NextResponse.json({ error: 'A verified primary-owner Firebase token is required.', code: 'OWNER_FIREBASE_TOKEN_UNAVAILABLE' }, { status: 503, headers: NO_STORE_HEADERS });
    }
    const desiredStatus = action === 'deactivate' ? 'deactivated' : action === 'reactivate' ? 'active' : 'deleted';
    const d1StatusBefore = existing.deleted_at || existing.account_status === 'deleted' ? 'deleted' : existing.account_status;
    if (d1StatusBefore === 'deleted' && desiredStatus === 'deactivated') {
      return NextResponse.json({ error: 'A deleted account cannot be changed to deactivated. Use an explicit Reactivate action or leave it deleted.', code: 'ACCOUNT_STATUS_TRANSITION_DENIED' }, { status: 409, headers: NO_STORE_HEADERS });
    }

    let firebaseUid: string;
    try {
      const matchedUid = await findFirebaseUidForStudentKey(studentKey, auth.idToken, req.headers, req.url);
      if (!matchedUid) {
        return NextResponse.json({ error: 'The Firebase profile for this student could not be matched. No account state was changed.', code: 'FIREBASE_STUDENT_PROFILE_NOT_FOUND' }, { status: 409, headers: NO_STORE_HEADERS });
      }
      firebaseUid = matchedUid;
    } catch (error) {
      if (error instanceof FirebaseStudentUidConflictError) {
        await db.prepare(
          `INSERT OR IGNORE INTO student_account_control_conflicts(
             id,requested_student_key,conflicting_student_key,document_path_uid,stored_uid,actor_uid,operation_id,detected_at,resolution_status
           ) VALUES(?1,?2,?3,?4,?5,?6,?7,?8,'open')`
        ).bind(
          `uidconflict_${operationId.replace(/-/g, '')}`,
          studentKey,
          error.studentKey || studentKey,
          error.documentPathUid,
          error.storedUid,
          auth.uid,
          operationId,
          new Date().toISOString()
        ).run();
        return NextResponse.json({
          error: 'A stored Firebase UID conflicts with its /users document path. The account was not changed; the conflict was recorded for primary-owner investigation.',
          code: 'FIREBASE_UID_DOCUMENT_PATH_CONFLICT',
        }, { status: 409, headers: NO_STORE_HEADERS });
      }
      const diagnostic = error instanceof Error ? error.message : '';
      if (/ANALYTICS_PSEUDONYM_PEPPER secret is not configured/i.test(diagnostic)) {
        return NextResponse.json({
          error: 'The internal analytics pseudonym secret is not configured. Student identity could not be mapped; no account state was changed.',
          code: 'STUDENT_ACCOUNT_IDENTITY_SECRET_UNAVAILABLE',
        }, { status: 503, headers: NO_STORE_HEADERS });
      }
      return NextResponse.json({
        error: 'The Firebase student identity could not be verified. No account state was changed.',
        code: /could not be reached|HTTP \d{3}/i.test(diagnostic) ? 'FIREBASE_IDENTITY_LOOKUP_FAILED' : 'FIREBASE_IDENTITY_UNAVAILABLE',
      }, { status: 503, headers: NO_STORE_HEADERS });
    }

    let firestoreBefore;
    try {
      firestoreBefore = await getFirebaseStudentAccountControl(firebaseUid, auth.idToken);
    } catch (error) {
      if (error instanceof FirebaseStudentUidConflictError) {
        await db.prepare(
          `INSERT OR IGNORE INTO student_account_control_conflicts(
             id,requested_student_key,conflicting_student_key,document_path_uid,stored_uid,actor_uid,operation_id,detected_at,resolution_status
           ) VALUES(?1,?2,?3,?4,?5,?6,?7,?8,'open')`
        ).bind(
          `uidconflict_${operationId.replace(/-/g, '')}`,studentKey,error.studentKey || studentKey,
          error.documentPathUid,error.storedUid,auth.uid,operationId,new Date().toISOString()
        ).run();
        return NextResponse.json({ error: 'A stored Firebase UID conflicts with its document path. The account was not changed and the conflict was recorded.', code: 'FIREBASE_UID_DOCUMENT_PATH_CONFLICT' }, { status: 409, headers: NO_STORE_HEADERS });
      }
      return NextResponse.json({
        error: 'The target Firestore account state could not be read. No update was attempted.',
        code: 'FIRESTORE_ACCOUNT_STATUS_READ_FAILED',
      }, { status: 503, headers: NO_STORE_HEADERS });
    }

    const priorOperation = await db.prepare(
      `SELECT student_key,student_uid,desired_status,actor_uid,phase,firestore_status,d1_status
         FROM student_account_control_operations WHERE idempotency_key=?1 LIMIT 1`
    ).bind(operationId).first<{
      student_key: string; student_uid: string; desired_status: string; actor_uid: string;
      phase: string; firestore_status: string; d1_status: string;
    }>();
    if (!priorOperation) {
      const pendingOperation = await db.prepare(
        `SELECT idempotency_key,desired_status,phase
           FROM student_account_control_operations
          WHERE student_key=?1 AND phase IN ('prepared','firestore_written','analytics_written','partial')
          ORDER BY updated_at DESC LIMIT 1`
      ).bind(studentKey).first<{ idempotency_key: string; desired_status: string; phase: string }>();
      if (pendingOperation) {
        return NextResponse.json({
          error: 'This student already has an incomplete account-status operation. Resume that exact operation before starting another change.',
          code: 'ACCOUNT_STATUS_OPERATION_PENDING',
          operationId: pendingOperation.idempotency_key,
          desiredStatus: pendingOperation.desired_status,
          phase: pendingOperation.phase,
        }, { status: 409, headers: NO_STORE_HEADERS });
      }
    }
    if (priorOperation && (
      priorOperation.student_key !== studentKey ||
      priorOperation.student_uid !== firebaseUid ||
      priorOperation.desired_status !== desiredStatus ||
      priorOperation.actor_uid !== auth.uid
    )) {
      return NextResponse.json({ error: 'This operation identifier is already bound to a different student or action.', code: 'ACCOUNT_OPERATION_IDEMPOTENCY_CONFLICT' }, { status: 409, headers: NO_STORE_HEADERS });
    }

    const nowIso = new Date().toISOString();
    if (!priorOperation) {
      await db.prepare(
        `INSERT INTO student_account_control_operations(
           idempotency_key,student_key,student_uid,desired_status,actor_uid,
           firestore_status,d1_status,phase,last_error_code,created_at,updated_at
         ) VALUES(?1,?2,?3,?4,?5,?6,?7,'prepared',NULL,?8,?8)`
      ).bind(operationId,studentKey,firebaseUid,desiredStatus,auth.uid,firestoreBefore.status,d1StatusBefore,nowIso).run();
    }

    const recordProgress = async (
      phase: 'prepared' | 'firestore_written' | 'analytics_written' | 'complete' | 'partial' | 'conflict',
      firestoreStatus: string,
      d1Status: string,
      errorCode: string | null = null
    ) => db.prepare(
      `UPDATE student_account_control_operations
          SET phase=?1,firestore_status=?2,d1_status=?3,last_error_code=?4,updated_at=?5
        WHERE idempotency_key=?6`
    ).bind(phase,firestoreStatus,d1Status,errorCode,new Date().toISOString(),operationId).run();

    let firestoreStatus = firestoreBefore.status;
    let d1Status = d1StatusBefore;
    try {
      const syncFirestore = async () => {
        if (needsFirebaseStudentAccountControlWrite(firestoreBefore, desiredStatus)) {
          await setFirebaseStudentAccountStatus(firebaseUid, desiredStatus, auth.idToken!, nowIso);
        }
        const verified = await getFirebaseStudentAccountControl(firebaseUid, auth.idToken!);
        firestoreStatus = verified.status;
        if (firestoreStatus !== desiredStatus || verified.uidBackfillRequired) {
          throw new Error('Firestore account status did not reach the requested state.');
        }
      };
      const syncD1 = async () => {
        if (d1Status !== desiredStatus || (desiredStatus === 'active' && existing.deleted_at !== null) || (desiredStatus === 'deleted' && existing.deleted_at === null)) {
          await db.prepare(
            `UPDATE analytics_users
                SET account_status=?1,
                    deleted_at=CASE WHEN ?1='deleted' THEN COALESCE(deleted_at,?2) ELSE NULL END,
                    leaderboard_opt_in=CASE WHEN ?1='deleted' THEN 0 ELSE leaderboard_opt_in END,
                    updated_at=?2
              WHERE student_key=?3`
          ).bind(desiredStatus,nowIso,studentKey).run();
        }
        const refreshed = await db.prepare(
          'SELECT account_status,deleted_at FROM analytics_users WHERE student_key=?1 LIMIT 1'
        ).bind(studentKey).first<{account_status:string;deleted_at:string|null}>();
        d1Status = refreshed?.deleted_at ? 'deleted' : refreshed?.account_status || 'unknown';
        if (d1Status !== desiredStatus) throw new Error('ANALYTICS_DB account status did not reach the requested state.');
      };

      if (desiredStatus === 'active') {
        // Reactivation: D1 turns active first, but verifyActiveStudentAccount still
        // denies APIs until the Firestore profile also reports active. Firestore
        // rules remain restrictive throughout the D1-first half of this transition.
        await syncD1();
        await recordProgress('analytics_written',firestoreStatus,d1Status);
        await syncFirestore();
        await recordProgress('firestore_written',firestoreStatus,d1Status);
      } else {
        // Deactivation/retirement: Firestore denies direct access first; D1 then
        // denies server APIs. A partial update remains blocked by at least one gate.
        await syncFirestore();
        await recordProgress('firestore_written',firestoreStatus,d1Status);
        await syncD1();
        await recordProgress('analytics_written',firestoreStatus,d1Status);
      }

      const firestoreFinal = await getFirebaseStudentAccountControl(firebaseUid,auth.idToken);
      const d1Final = await db.prepare(
        'SELECT account_status,deleted_at FROM analytics_users WHERE student_key=?1 LIMIT 1'
      ).bind(studentKey).first<{account_status:string;deleted_at:string|null}>();
      firestoreStatus = firestoreFinal.status;
      d1Status = d1Final?.deleted_at ? 'deleted' : d1Final?.account_status || 'unknown';
      if (firestoreStatus !== desiredStatus || firestoreFinal.uidBackfillRequired || d1Status !== desiredStatus) {
        await recordProgress('partial',firestoreStatus,d1Status,'post_write_verification_mismatch');
        return NextResponse.json({
          error: 'The two account stores have not reached the same requested status. The operation is recorded for safe retry.',
          code: 'ACCOUNT_STATUS_PARTIAL',
          operationId,
          firestoreStatus,
          d1Status,
        }, { status: 503, headers: NO_STORE_HEADERS });
      }
      await recordProgress('complete',firestoreStatus,d1Status);
    } catch (error) {
      const diagnostic = error instanceof Error ? error.message : '';
      const httpMatch = diagnostic.match(/HTTP (\d{3})/i);
      const errorCode = httpMatch ? `firestore_http_${httpMatch[1]}` : 'account_control_partial_failure';
      try {
        const [firestoreNow,d1Now] = await Promise.all([
          getFirebaseStudentAccountControl(firebaseUid,auth.idToken!),
          db.prepare('SELECT account_status,deleted_at FROM analytics_users WHERE student_key=?1 LIMIT 1')
            .bind(studentKey).first<{account_status:string;deleted_at:string|null}>(),
        ]);
        firestoreStatus = firestoreNow.status;
        d1Status = d1Now?.deleted_at ? 'deleted' : d1Now?.account_status || 'unknown';
      } catch {
        // Preserve the last verified progress values; never infer that either write failed.
      }
      await recordProgress('partial',firestoreStatus,d1Status,errorCode);
      return NextResponse.json({
        error: 'The account-status operation did not complete in both stores. Its verified progress has been recorded; retry this same operation safely.',
        code: 'ACCOUNT_STATUS_PARTIAL',
        operationId,
        firestoreStatus,
        d1Status,
      }, { status: 503, headers: NO_STORE_HEADERS });
    }

    await logSecurityAudit({
      actorUid: auth.uid, actorRole: auth.role, action: `student_support_${action}`,
      targetResource: `analytics_users/${studentKey}`, result: 'success',
      context: { operationId, status: desiredStatus }, ip,
    });
    await recordAdminActivity({
      sourceTool: 'admin-portal', actorUid: auth.uid, actorLabel: auth.email || auth.uid,
      actionType: 'user_updated', description: `Student account status set to ${desiredStatus}`,
      recordId: studentKey, recordType: 'student_account',
    });
    return NextResponse.json({
      ok: true, studentKey, action, operationId, status: desiredStatus,
      firestoreStatus, d1Status, phase: 'complete',
    }, { status: 200, headers: NO_STORE_HEADERS });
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
    } else if (action === 'delete_analytics') {
      const deleted = await deleteStudentAnalyticsData(studentKey, db);
      if (!deleted) {
        return NextResponse.json({ error: 'Could not delete student analytics records.' }, { status: 500, headers: NO_STORE_HEADERS });
      }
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
