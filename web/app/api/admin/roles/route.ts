import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { isValidStaffRole } from '../../../../lib/rbac';
import {
  logSecurityAudit,
  PRIMARY_SUPER_ADMIN_EMAIL,
  PRIMARY_SUPER_ADMIN_UID,
  requirePermission,
  type StaffRoleRecord,
} from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { recordAdminActivity } from '../../../../lib/adminActivity';

export const runtime = 'edge';

const rolesLimiter = new BoundedRateLimiter(60_000, 30);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function makeId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!rolesLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'admins.read', {
    primaryOwnerOnly: true,
    auditAction: 'staff_roles_read',
    auditTarget: '/api/admin/roles',
  });
  if (!auth.authorized || !auth.uid) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json(
      {
        configured: false,
        migrationRequired: true,
        staff: [
          {
            uid: PRIMARY_SUPER_ADMIN_UID,
            email: PRIMARY_SUPER_ADMIN_EMAIL,
            display_name: 'Primary Super Administrator',
            role: 'SUPER_ADMIN',
            status: 'active',
            assigned_by_uid: 'system',
            assigned_at: '2026-01-01T00:00:00.000Z',
            updated_at: new Date().toISOString(),
            last_verified_at: null,
            notes: 'Protected primary Super Admin',
            isPrimarySuperAdmin: true,
          },
        ],
        history: [],
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const staffRes = await db
      .prepare(
        `SELECT uid, email, display_name, role, status, assigned_by_uid, assigned_at, updated_at, last_verified_at, notes
         FROM staff_roles ORDER BY updated_at DESC LIMIT 200`
      )
      .all<StaffRoleRecord>();

    const historyRes = await db
      .prepare(
        `SELECT id, target_uid, target_email, previous_role, new_role, action, actor_uid, actor_role, reason, created_at
         FROM staff_role_history ORDER BY created_at DESC LIMIT 100`
      )
      .all<Record<string, unknown>>();

    const staff = (staffRes.results ?? []).map((row) => ({
      ...row,
      isPrimarySuperAdmin: row.uid === PRIMARY_SUPER_ADMIN_UID,
    }));

    if (!staff.some((s) => s.uid === PRIMARY_SUPER_ADMIN_UID)) {
      staff.unshift({
        uid: PRIMARY_SUPER_ADMIN_UID,
        email: PRIMARY_SUPER_ADMIN_EMAIL,
        display_name: 'Primary Super Administrator',
        role: 'SUPER_ADMIN',
        status: 'active',
        assigned_by_uid: 'system',
        assigned_at: '2026-01-01T00:00:00.000Z',
        updated_at: new Date().toISOString(),
        last_verified_at: null,
        notes: 'Protected primary Super Admin',
        isPrimarySuperAdmin: true,
      });
    }

    return NextResponse.json(
      {
        configured: true,
        migrationRequired: false,
        staff,
        history: historyRes.results ?? [],
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      {
        configured: true,
        migrationRequired: true,
        staff: [
          {
            uid: PRIMARY_SUPER_ADMIN_UID,
            email: PRIMARY_SUPER_ADMIN_EMAIL,
            display_name: 'Primary Super Administrator',
            role: 'SUPER_ADMIN',
            status: 'active',
            assigned_by_uid: 'system',
            assigned_at: '2026-01-01T00:00:00.000Z',
            updated_at: new Date().toISOString(),
            last_verified_at: null,
            notes: 'Protected primary Super Admin',
            isPrimarySuperAdmin: true,
          },
        ],
        history: [],
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!rolesLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'admins.manage', {
    primaryOwnerOnly: true,
    requireReauth: true,
    auditAction: 'staff_role_assign',
    auditTarget: '/api/admin/roles',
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
  const targetUid = typeof raw.uid === 'string' ? raw.uid.trim() : '';
  const targetEmail = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '';
  const displayName = typeof raw.displayName === 'string' ? raw.displayName.trim().slice(0, 100) : null;
  const newRole = raw.role;
  const reason = typeof raw.reason === 'string' ? raw.reason.trim().slice(0, 240) : null;

  if (!targetUid || !/^[a-zA-Z0-9_-]{6,128}$/.test(targetUid)) {
    return NextResponse.json({ error: 'Valid Firebase UID is required.' }, { status: 400, headers: NO_STORE_HEADERS });
  }
  if (!targetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail)) {
    return NextResponse.json({ error: 'Valid staff email address is required.' }, { status: 400, headers: NO_STORE_HEADERS });
  }
  if (!isValidStaffRole(newRole)) {
    return NextResponse.json({ error: 'Invalid staff role.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  if (targetUid === PRIMARY_SUPER_ADMIN_UID && newRole !== 'SUPER_ADMIN') {
    return NextResponse.json(
      { error: 'The primary Super Administrator cannot be downgraded.' },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  if (newRole === 'SUPER_ADMIN' && auth.uid !== PRIMARY_SUPER_ADMIN_UID) {
    return NextResponse.json(
      { error: 'Only the designated primary Super Administrator may assign SUPER_ADMIN.' },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json(
      { error: 'Database binding (ANALYTICS_DB) is not available.' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  const nowIso = new Date().toISOString();
  try {
    const existing = await db
      .prepare(`SELECT role, status FROM staff_roles WHERE uid = ?1`)
      .bind(targetUid)
      .first<{ role: string; status: string }>();

    const action = existing
      ? existing.status !== 'active'
        ? 'reactivated'
        : 'updated'
      : 'assigned';

    await db
      .prepare(
        `INSERT INTO staff_roles (uid, email, display_name, role, status, assigned_by_uid, assigned_at, updated_at, notes)
         VALUES (?1, ?2, ?3, ?4, 'active', ?5, ?6, ?6, ?7)
         ON CONFLICT(uid) DO UPDATE SET
           email = excluded.email,
           display_name = COALESCE(excluded.display_name, staff_roles.display_name),
           role = excluded.role,
           status = 'active',
           assigned_by_uid = excluded.assigned_by_uid,
           updated_at = excluded.updated_at,
           notes = COALESCE(excluded.notes, staff_roles.notes)`
      )
      .bind(targetUid, targetEmail, displayName, newRole, auth.uid, nowIso, reason)
      .run();

    await db
      .prepare(
        `INSERT INTO staff_role_history (id, target_uid, target_email, previous_role, new_role, action, actor_uid, actor_role, reason, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`
      )
      .bind(
        makeId('rh'),
        targetUid,
        targetEmail,
        existing?.role ?? null,
        newRole,
        action,
        auth.uid,
        auth.role,
        reason,
        nowIso
      )
      .run();

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: `staff_role_${action}`,
      targetResource: `staff_roles/${targetUid}`,
      result: 'success',
      context: { newRole, previousRole: existing?.role ?? null },
      ip,
    });
    await recordAdminActivity({
      sourceTool: 'admin-portal',
      actorUid: auth.uid,
      actorLabel: auth.email || auth.uid,
      actionType: `staff_role_${action}`,
      description: `Role ${action} for ${targetUid}: ${newRole}`,
      recordId: targetUid,
      recordType: 'staff_role',
    });

    return NextResponse.json({ ok: true, uid: targetUid, role: newRole, action }, { status: 200, headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json(
      { error: 'Failed to update staff role. Ensure D1 migration 0004 has been applied.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!rolesLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'admins.manage', {
    primaryOwnerOnly: true,
    requireReauth: true,
    auditAction: 'staff_role_revoke',
    auditTarget: '/api/admin/roles',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const { searchParams } = new URL(req.url);
  const targetUid = (searchParams.get('uid') || '').trim();
  const reason = (searchParams.get('reason') || 'Revoked by Super Administrator').trim().slice(0, 240);

  if (!targetUid || !/^[a-zA-Z0-9_-]{6,128}$/.test(targetUid)) {
    return NextResponse.json({ error: 'Valid target uid is required.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  if (targetUid === PRIMARY_SUPER_ADMIN_UID) {
    return NextResponse.json(
      { error: 'The primary Super Administrator cannot be revoked.' },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  if (targetUid === auth.uid) {
    return NextResponse.json(
      { error: 'You cannot revoke your own active administrator session.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json(
      { error: 'Database binding (ANALYTICS_DB) is not available.' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  const nowIso = new Date().toISOString();
  try {
    const existing = await db
      .prepare(`SELECT email, role FROM staff_roles WHERE uid = ?1`)
      .bind(targetUid)
      .first<{ email: string; role: string }>();

    if (!existing) {
      return NextResponse.json({ error: 'Staff record not found.' }, { status: 404, headers: NO_STORE_HEADERS });
    }

    await db
      .prepare(`UPDATE staff_roles SET status = 'revoked', updated_at = ?1 WHERE uid = ?2`)
      .bind(nowIso, targetUid)
      .run();

    await db
      .prepare(
        `INSERT INTO staff_role_history (id, target_uid, target_email, previous_role, new_role, action, actor_uid, actor_role, reason, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, 'revoked', ?6, ?7, ?8, ?9)`
      )
      .bind(
        makeId('rh'),
        targetUid,
        existing.email,
        existing.role,
        existing.role,
        auth.uid,
        auth.role,
        reason,
        nowIso
      )
      .run();

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'staff_role_revoked',
      targetResource: `staff_roles/${targetUid}`,
      result: 'success',
      context: { revokedRole: existing.role },
      ip,
    });
    await recordAdminActivity({
      sourceTool: 'admin-portal',
      actorUid: auth.uid,
      actorLabel: auth.email || auth.uid,
      actionType: 'staff_role_revoked',
      description: `Revoked staff role (${existing.role}) for ${targetUid}`,
      recordId: targetUid,
      recordType: 'staff_role',
    });

    return NextResponse.json({ ok: true, uid: targetUid, status: 'revoked' }, { status: 200, headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json({ error: 'Failed to revoke staff role.' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
