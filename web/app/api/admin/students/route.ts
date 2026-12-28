import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { deleteStudentAnalyticsData } from '../../../../lib/analytics/service';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { sha256Hex } from '../../../../lib/adminReauth';
import {
  findFirebaseUidForStudentKey,
  listFirebaseStudentAccounts,
  setFirebaseStudentAccountStatus,
  needsFirebaseStudentAccountControlWrite,
} from '../../../../lib/firebaseAccountControls';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';


const studentsLimiter = new BoundedRateLimiter(60_000, 40);
const STUDENT_DIRECTORY_MIGRATION = '0017_admin_reauth_and_governance.sql';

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
  const query = (searchParams.get('q') || '').trim();
  const level = (searchParams.get('level') || '').trim();

  let reconciliationStage = 'analytics_users_read';
  let confirmedFirebaseStatusWrites = 0;
  let confirmedAnalyticsStatusWrites = 0;

  try {
    reconciliationStage = 'analytics_users_read';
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

    sql += ` ORDER BY updated_at DESC LIMIT 100`;

    const stmt = db.prepare(sql);
    const res = await (binds.length > 0 ? stmt.bind(...binds) : stmt).all<Record<string, unknown>>();
    const students = res.results ?? [];
    // Reconcile legacy profiles once per deployment. New profile creation
    // writes accountStatus='active'; every Admin account mutation updates both
    // D1 and Firestore. The marker avoids a full Firestore scan on each search.
    reconciliationStage = 'platform_settings_read';
    const reconciliationMarker = await db.prepare(
      "SELECT setting_key FROM platform_settings WHERE setting_key = 'student_account_controls_initialized_v2' LIMIT 1"
    ).first<{ setting_key: string }>();

    if (!reconciliationMarker) {
      if (!auth.idToken) throw new Error('Primary-owner Firebase token is unavailable.');
      reconciliationStage = 'analytics_account_controls_read';
      const accountRows = await db.prepare(
        `SELECT student_key, account_status, deleted_at
         FROM analytics_users
         ORDER BY updated_at DESC
         LIMIT 10000`
      ).all<Record<string, unknown>>();
      if ((accountRows.results ?? []).length >= 10000) {
        throw new Error('Student account reconciliation exceeded its safe bounded batch size.');
      }

      const d1ByStudentKey = new Map<string, { status: string; deletedAt: string | null }>();
      for (const row of accountRows.results ?? []) {
        const studentKey = String(row.student_key || '');
        const status = String(row.account_status || '');
        const deletedAt = typeof row.deleted_at === 'string' ? row.deleted_at : null;
        if (!studentKey || !['active', 'deactivated', 'suspended', 'deleted'].includes(status)) {
          throw new Error('Student directory contains an invalid account-control record.');
        }
        d1ByStudentKey.set(studentKey, { status: deletedAt ? 'deleted' : status, deletedAt });
      }

      reconciliationStage = 'firestore_directory_read';
      const firebaseAccounts = await listFirebaseStudentAccounts(auth.idToken, req.headers, req.url);
      const rank: Record<'active' | 'deactivated' | 'suspended' | 'deleted', number> = {
        active: 0,
        deactivated: 1,
        suspended: 2,
        deleted: 3,
      };
      let reconciledAccountControls = 0;
      const firebaseEntries = Array.from(firebaseAccounts.entries());
      for (let index = 0; index < firebaseEntries.length; index += 1) {
        const [studentKey, firebaseAccount] = firebaseEntries[index];
        const d1Account = d1ByStudentKey.get(studentKey);
        const d1Status = (d1Account?.status || 'active') as keyof typeof rank;
        const firebaseStatus = firebaseAccount.status;
        const effectiveStatus = firebaseStatus !== 'uninitialized' && rank[firebaseStatus] > rank[d1Status]
          ? firebaseStatus
          : d1Status;
        const now = new Date().toISOString();

        if (needsFirebaseStudentAccountControlWrite(firebaseAccount, effectiveStatus)) {
          reconciliationStage = 'firestore_account_status_write';
          await setFirebaseStudentAccountStatus(firebaseAccount.uid, effectiveStatus, auth.idToken, now);
          confirmedFirebaseStatusWrites += 1;
          reconciledAccountControls += 1;
        }

        if (d1Account && d1Account.status !== effectiveStatus) {
          reconciliationStage = 'analytics_account_status_write';
          const deletedAt = effectiveStatus === 'deleted'
            ? d1Account.deletedAt || now
            : null;
          await db.prepare(
            `UPDATE analytics_users
             SET account_status = ?1, deleted_at = ?2, updated_at = ?3
             WHERE student_key = ?4`
          ).bind(effectiveStatus, deletedAt, now, studentKey).run();
          confirmedAnalyticsStatusWrites += 1;
          reconciledAccountControls += 1;
        }
      }

      // A D1 record without a Firestore profile remains blocked: strict
      // Firebase rules deny reads if the account-control profile is absent.
      reconciliationStage = 'platform_settings_marker_write';
      const initializedAt = new Date().toISOString();
      await db.prepare(
        `INSERT INTO platform_settings(
           setting_key, category, value_json, updated_by_uid, updated_by_email, updated_at
         ) VALUES('student_account_controls_initialized_v2', 'security', ?1, ?2, ?3, ?4)
         ON CONFLICT(setting_key) DO UPDATE SET
           value_json=excluded.value_json,
           updated_by_uid=excluded.updated_by_uid,
           updated_by_email=excluded.updated_by_email,
           updated_at=excluded.updated_at`
      ).bind(
        JSON.stringify({ initializedAt, profilesScanned: firebaseAccounts.size, reconciledAccountControls }),
        auth.uid,
        auth.email || null,
        initializedAt
      ).run();

      if (reconciledAccountControls > 0) {
        await logSecurityAudit({
          actorUid: auth.uid,
          actorRole: auth.role,
          action: 'students_account_controls_reconciled',
          targetResource: 'firebase_student_profiles',
          result: 'success',
          context: { reconciledCount: reconciledAccountControls, profilesScanned: firebaseAccounts.size },
          ip,
        });
      }
    }

    reconciliationStage = 'directory_audit_write';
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
      { configured: true, students },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    const reconciliationSummary = 'Stopped at ' + reconciliationStage + '. Confirmed account-status writes before failure: Firestore ' + confirmedFirebaseStatusWrites + ', ANALYTICS_DB ' + confirmedAnalyticsStatusWrites + '. Firestore and D1 updates are not transactional; verify both stores before retrying. No automatic reactivation was performed.';
    if (isMissingD1Table(error, 'platform_settings')) {
      return NextResponse.json({
        error: 'Student directory setup is incomplete. Apply D1 migration ' + STUDENT_DIRECTORY_MIGRATION + ' to the ANALYTICS_DB database.',
        code: 'STUDENT_DIRECTORY_MIGRATION_REQUIRED',
        migrationRequired: true,
        requiredMigration: STUDENT_DIRECTORY_MIGRATION,
      }, { status: 503, headers: NO_STORE_HEADERS });
    }
    if (isMissingD1Table(error, 'analytics_users')) {
      return NextResponse.json({
        error: 'The student analytics table is missing from ANALYTICS_DB. Verify the existing analytics schema migrations.',
        code: 'STUDENT_ANALYTICS_SCHEMA_UNAVAILABLE',
      }, { status: 503, headers: NO_STORE_HEADERS });
    }
    const diagnostic = error instanceof Error ? error.message : String(error);
    const normalized = diagnostic.toLowerCase();
    if (normalized.includes('no such column: account_status')) {
      return NextResponse.json({
        error: 'ANALYTICS_DB contains analytics_users but is missing the account_status column. Verify the applied account-control migrations for the database bound to this Worker. ' + reconciliationSummary,
        code: 'STUDENT_ACCOUNT_CONTROL_SCHEMA_UNAVAILABLE',
        reconciliationStage,
        confirmedFirebaseStatusWrites,
        confirmedAnalyticsStatusWrites,
      }, { status: 503, headers: NO_STORE_HEADERS });
    }
    console.error('[admin/students] Directory read or account reconciliation failed.', {
      message: diagnostic.slice(0, 300),
    });

    if (normalized.includes('analytics_pseudonym_pepper')) {
      return NextResponse.json({
        error: 'The student privacy-key secret is not configured for this Pages request. Configure ANALYTICS_PSEUDONYM_PEPPER (at least 16 characters) on the Pages gateway and application Worker, then retry. ' + reconciliationSummary,
        code: 'STUDENT_DIRECTORY_SECRET_UNAVAILABLE',
        reconciliationStage,
        confirmedFirebaseStatusWrites,
        confirmedAnalyticsStatusWrites,
      }, { status: 503, headers: NO_STORE_HEADERS });
    }

    const firebaseHttpMatch = diagnostic.match(/Firebase student (directory request|account status request|access control update) failed with HTTP (\d{3})/i);
    if (firebaseHttpMatch) {
      const operation = firebaseHttpMatch[1].toLowerCase();
      const status = Number(firebaseHttpMatch[2]);
      const statusWriteDenied = status === 403 && reconciliationStage === 'firestore_account_status_write';
      const reason = statusWriteDenied
        ? 'Firestore allowed the primary-owner /users directory listing but denied an individual account-status update (HTTP 403). Deploy the updated firestore.rules to nebnotes-nepal. The rule can backfill only a missing uid; it intentionally refuses to overwrite a stored uid that differs from the /users/{uid} document path.'
        : status === 401 || status === 403
          ? 'Firestore denied the primary-owner directory request. Verify the immutable primary Super Admin UID, verified email claim, and Firestore list permissions.'
          : status === 404 && operation === 'directory request'
            ? 'The Firestore project or default database could not be found. Verify NEXT_PUBLIC_FIREBASE_PROJECT_ID and the default Firestore database.'
            : status === 404
              ? 'Firestore could not find the student profile being updated. Check whether the profile still exists before retrying.'
              : status === 429
                ? 'Firestore rate-limited the account reconciliation request. Wait for the limit window to reset before retrying.'
                : 'Firestore returned HTTP ' + status + ' during ' + operation + '. Check Firestore availability and permissions before retrying.';
      return NextResponse.json({
        error: reason + ' ' + reconciliationSummary,
        code: statusWriteDenied ? 'FIRESTORE_ACCOUNT_STATUS_WRITE_DENIED' : 'FIREBASE_RECONCILIATION_UNAVAILABLE',
        reconciliationStage,
        confirmedFirebaseStatusWrites,
        confirmedAnalyticsStatusWrites,
      }, { status: 503, headers: NO_STORE_HEADERS });
    }

    const firebaseNetworkFailure = /Firebase student (?:directory|account status request|access control update)(?: request)? (?:could not be reached|could not reach Firestore)/i.test(diagnostic);
    return NextResponse.json({
      error: firebaseNetworkFailure
        ? 'The application Worker could not reach Firestore during student account reconciliation. Check Firestore connectivity and retry only after reviewing the confirmed writes. ' + reconciliationSummary
        : 'Student directory reconciliation failed. Check the ANALYTICS_DB binding and schema (analytics_users and platform_settings), the Pages/Worker ANALYTICS_PSEUDONYM_PEPPER secret, and primary-owner Firestore access. ' + reconciliationSummary,
      code: firebaseNetworkFailure ? 'FIREBASE_RECONCILIATION_UNAVAILABLE' : 'STUDENT_DIRECTORY_UNAVAILABLE',
      reconciliationStage,
      confirmedFirebaseStatusWrites,
      confirmedAnalyticsStatusWrites,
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
