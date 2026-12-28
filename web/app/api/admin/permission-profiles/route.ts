import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { createSecureId } from '../../../../lib/secureIds';
import { getPermissionsForRole, isValidStaffRole, type Permission, type StaffRole } from '../../../../lib/rbac';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 20);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const UID_PATTERN = /^[A-Za-z0-9_-]{6,128}$/;
const ACTION = 'staff_permission_profile_update';
const RESOURCE_TYPE = 'staff_permission_profile';
const PERMISSION_PROFILE_MIGRATION = '0019_p2_academic_workflows.sql';

function isMissingD1Table(error: unknown, table: string): boolean {
  const message = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return message.includes('no such table: ' + table.toLowerCase()) ||
    message.includes('no such table: main.' + table.toLowerCase());
}

function permissionRegistryUnavailable(migrationRequired = false) {
  return migrationRequired
    ? jsonError(
        'The custom permission registry is not present in ANALYTICS_DB. Apply D1 migration ' + PERMISSION_PROFILE_MIGRATION + ' to the database used by this deployment.',
        503,
        'PERMISSION_PROFILE_MIGRATION_REQUIRED'
      )
    : jsonError(
        'The staff permission registry could not be read. Verify the ANALYTICS_DB binding and staff role registry.',
        503,
        'PERMISSION_PROFILE_STORAGE_UNAVAILABLE'
      );
}

function jsonError(error: string, status: number, code?: string) {
  return NextResponse.json({ error, ...(code ? { code } : {}) }, { status, headers: HEADERS });
}

async function hashPayload(value: { uid: string; role: StaffRole; permissions: Permission[] }): Promise<string> {
  const serialized = JSON.stringify(value);
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(serialized));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many permission-profile requests.', 429);
  const auth = await requirePermission(req.headers, 'admins.read', {
    primaryOwnerOnly: true,
    auditAction: 'staff_permission_profiles_read',
    auditTarget: '/api/admin/permission-profiles',
  });
  if (!auth.authorized) return jsonError(auth.error || 'Forbidden', auth.status, auth.code);
  const db = getAnalyticsDb();
  if (!db) return jsonError('The staff permission registry is unavailable.', 503, 'ANALYTICS_DB_UNAVAILABLE');

  try {
    const [staffResult, profileResult] = await Promise.all([
      db.prepare(
        "SELECT uid, email, role, status FROM staff_roles WHERE status = 'active' ORDER BY email ASC LIMIT 200"
      ).all<{ uid: string; email: string; role: string; status: string }>(),
      db.prepare(
        'SELECT uid, role, permissions_json, updated_at FROM staff_permission_profiles ORDER BY updated_at DESC LIMIT 200'
      ).all<{ uid: string; role: string; permissions_json: string; updated_at: string }>(),
    ]);
    const profiles = (profileResult.results ?? []).map((row) => {
      let permissions: Permission[] = [];
      try {
        const parsed: unknown = JSON.parse(row.permissions_json);
        const allowed = isValidStaffRole(row.role) && row.role !== 'SUPER_ADMIN'
          ? new Set(getPermissionsForRole(row.role))
          : new Set<Permission>();
        if (Array.isArray(parsed)) {
          const seen = new Set<string>();
          permissions = parsed.filter((item): item is Permission =>
            typeof item === 'string' && allowed.has(item as Permission) && !seen.has(item)
              ? (seen.add(item), true)
              : false
          );
        }
      } catch {
        permissions = [];
      }
      return { uid: row.uid, role: row.role, permissions, updatedAt: row.updated_at };
    });
    return NextResponse.json({
      staff: (staffResult.results ?? []).filter((row) => isValidStaffRole(row.role) && row.role !== 'SUPER_ADMIN'),
      profiles,
    }, { headers: HEADERS });
  } catch (error) {
    if (isMissingD1Table(error, 'staff_permission_profiles')) {
      return permissionRegistryUnavailable(true);
    }
    if (isMissingD1Table(error, 'staff_roles')) {
      return jsonError(
        'The base staff role registry is missing from ANALYTICS_DB. Apply existing migration 0004_rbac_and_audit_logs.sql to the database bound to this deployment.',
        503,
        'STAFF_ROLE_REGISTRY_MIGRATION_REQUIRED'
      );
    }
    return permissionRegistryUnavailable(false);
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many permission-profile updates. Please wait and retry.', 429);
  const raw = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!raw || Array.isArray(raw)) return jsonError('A valid permission-profile payload is required.', 400);

  const uid = typeof raw.uid === 'string' ? raw.uid.trim() : '';
  const role = raw.role;
  if (!UID_PATTERN.test(uid)) return jsonError('A valid staff UID is required.', 400);
  if (!isValidStaffRole(role) || role === 'SUPER_ADMIN') {
    return jsonError('Custom permission profiles are available only for non-owner, non-Super-Admin staff roles.', 400);
  }
  if (!Array.isArray(raw.permissions) || raw.permissions.length > getPermissionsForRole(role).length) {
    return jsonError('Permissions must be an array within the assigned role capability limit.', 400);
  }

  const baseline = getPermissionsForRole(role);
  const allowed = new Set(baseline);
  const normalized = raw.permissions.map((item) => typeof item === 'string' ? item : '').sort();
  const unique = new Set(normalized);
  if (unique.size !== normalized.length || normalized.some((item) => !allowed.has(item as Permission))) {
    return jsonError('A custom profile may only retain permissions already granted by its assigned role.', 400, 'PERMISSION_ESCALATION_BLOCKED');
  }
  const permissions = normalized as Permission[];
  const bindingPayload = { uid, role, permissions };
  const payloadHash = await hashPayload(bindingPayload);

  const auth = await requirePermission(req.headers, 'admins.manage', {
    primaryOwnerOnly: true,
    requireReauthProof: true,
    reauthBinding: {
      action: ACTION,
      resourceType: RESOURCE_TYPE,
      resourceId: uid,
      payloadHash,
    },
    auditAction: ACTION,
    auditTarget: '/api/admin/permission-profiles',
  });
  if (!auth.authorized || !auth.uid || !auth.role) return jsonError(auth.error || 'Forbidden', auth.status, auth.code);
  if (uid === auth.uid) return jsonError('The active primary administrator cannot be restricted by this endpoint.', 403);

  const db = getAnalyticsDb();
  if (!db) return jsonError('The staff permission registry is unavailable.', 503, 'ANALYTICS_DB_UNAVAILABLE');
  const now = new Date().toISOString();
  const baselineMatches = permissions.length === baseline.length && permissions.every((value, index) => value === [...baseline].sort()[index]);
  try {
    const target = await db.prepare('SELECT role, status FROM staff_roles WHERE uid = ?1')
      .bind(uid).first<{ role: string; status: string }>();
    if (!target) return jsonError('The selected staff account does not exist in the authoritative staff registry.', 404);
    if (target.status !== 'active') return jsonError('Re-activate the staff account before changing its permission profile.', 409);
    if (target.role !== role) return jsonError('The staff role changed. Refresh the directory and rebuild the permission profile.', 409, 'STAFF_ROLE_CHANGED');

    const historyId = createSecureId('pph');
    const statements = [
      baselineMatches
        ? db.prepare('DELETE FROM staff_permission_profiles WHERE uid = ?1').bind(uid)
        : db.prepare(
            `INSERT INTO staff_permission_profiles (uid, role, permissions_json, updated_by_uid, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5)
             ON CONFLICT(uid) DO UPDATE SET role = excluded.role, permissions_json = excluded.permissions_json,
               updated_by_uid = excluded.updated_by_uid, updated_at = excluded.updated_at`
          ).bind(uid, role, JSON.stringify(permissions), auth.uid, now),
      db.prepare(
        `INSERT INTO staff_permission_profile_history
          (id, target_uid, target_role, permissions_json, actor_uid, actor_role, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`
      ).bind(historyId, uid, role, JSON.stringify(permissions), auth.uid, auth.role, now),
    ];
    const batch = await db.batch(statements);
    if (batch.some((result) => result.success === false)) throw new Error('Permission profile transaction failed.');

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: ACTION,
      targetResource: `staff_permission_profiles/${uid}`,
      result: 'success',
      context: { targetRole: role, permissionCount: permissions.length, resetToRoleDefaults: baselineMatches },
      ip,
    });
    await recordAdminActivity({
      sourceTool: 'admin-portal',
      actorUid: auth.uid,
      actorLabel: auth.email || auth.uid,
      actionType: ACTION,
      description: baselineMatches
        ? `Restored default role permissions for ${uid}.`
        : `Updated least-privilege permissions for ${uid} (${permissions.length} permissions).`,
      recordId: uid,
      recordType: 'staff_permission_profile',
    });

    return NextResponse.json({
      ok: true,
      uid,
      role,
      permissions,
      customized: !baselineMatches,
      updatedAt: now,
    }, { headers: HEADERS });
  } catch (error) {
    if (isMissingD1Table(error, 'staff_permission_profiles') || isMissingD1Table(error, 'staff_permission_profile_history')) {
      return permissionRegistryUnavailable(true);
    }
    return jsonError('The permission profile was not saved. Verify the ANALYTICS_DB schema and retry.', 503, 'PERMISSION_PROFILE_SAVE_FAILED');
  }
}
