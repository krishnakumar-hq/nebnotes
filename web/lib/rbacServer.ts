import { readEnvVar } from './edgeEnv';
import { createSecureId } from './secureIds';
import { getAnalyticsDb } from './analytics/d1Client';
import type { D1DatabaseLike } from './analytics/types';
import {
  verifyFirebaseIdToken,
  FirebaseSessionStatusUnavailableError,
  classifyFirebaseTokenFailure,
  type FirebaseTokenDiagnosticCode,
  type VerifiedFirebaseToken,
} from './firebaseServerAuth';
import {
  getPermissionsForRole,
  isValidStaffRole,
  type Permission,
  type StaffRole,
} from './rbac';
import {
  consumeReauthProof,
  type ReauthProofDiagnosticCode,
} from './adminReauth';
import { createAdminMutationBinding } from './adminMutationBinding';

const DEFAULT_PROJECT_ID = 'nebnotes-nepal';
export const REAUTH_MAX_AGE_SECONDS = 900; // 15 minutes

/**
 * Primary Super Administrator identity (server-only).
 * Must never be downgraded, revoked, or locked out during role migrations.
 */
export const PRIMARY_SUPER_ADMIN_UID = 'EOEsG9lRroa5NjqAnGLSOU8VWi93';
export const PRIMARY_SUPER_ADMIN_EMAIL = 'thisiskrishnashah@gmail.com';

export interface StaffAuthResult {
  authorized: boolean;
  status: 200 | 401 | 403 | 503;
  diagnosticCode?: FirebaseTokenDiagnosticCode | 'AUTH_STATUS_UNAVAILABLE' | 'REAUTH_STORAGE_UNAVAILABLE' | ReauthProofDiagnosticCode;
  code?:
    | 'UNAUTHENTICATED'
    | 'INVALID_TOKEN'
    | 'AUTH_STATUS_UNAVAILABLE'
    | 'EMAIL_NOT_VERIFIED'
    | 'FORBIDDEN'
    | 'PRIMARY_OWNER_REQUIRED'
    | 'ROLE_REVOKED'
    | 'REAUTH_REQUIRED'
    | 'REAUTH_BINDING_REQUIRED';
  uid?: string;
  email?: string;
  emailVerified?: boolean;
  role?: StaffRole;
  permissions?: Permission[];
  isPrimarySuperAdmin?: boolean;
  authTime?: number;
  idToken?: string;
  error?: string;
}

export interface StaffRoleRecord {
  uid: string;
  email: string;
  display_name: string | null;
  role: StaffRole;
  status: 'active' | 'suspended' | 'revoked';
  assigned_by_uid: string | null;
  assigned_at: string;
  updated_at: string;
  last_verified_at: string | null;
  notes: string | null;
}

const SENSITIVE_KEY_PATTERN = /(token|password|secret|key|authorization|cookie|credential)/i;

function sanitizeAuditContext(ctx?: Record<string, unknown>): string | null {
  if (!ctx) return null;
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(ctx)) {
    if (SENSITIVE_KEY_PATTERN.test(k)) continue;
    if (typeof v === 'string') {
      clean[k] = v.slice(0, 240);
    } else if (typeof v === 'number' || typeof v === 'boolean' || v === null) {
      clean[k] = v;
    }
  }
  try {
    return JSON.stringify(clean).slice(0, 1000);
  } catch {
    return null;
  }
}

async function hashIp(ip: string): Promise<string | null> {
  if (!ip || ip === 'unknown') return null;
  try {
    const bytes = new TextEncoder().encode(ip);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest))
      .slice(0, 8)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  } catch {
    return null;
  }
}

export async function logSecurityAudit(params: {
  actorUid: string;
  actorRole: string;
  action: string;
  targetResource: string;
  result: 'success' | 'denied' | 'error';
  context?: Record<string, unknown>;
  ip?: string;
  dbOverride?: D1DatabaseLike | null;
}): Promise<void> {
  const db = params.dbOverride !== undefined ? params.dbOverride : getAnalyticsDb();
  if (!db) return;

  try {
    const id = createSecureId('aud');
    const ipHash = params.ip ? await hashIp(params.ip) : null;
    const contextJson = sanitizeAuditContext(params.context);
    const createdAt = new Date().toISOString();

    await db
      .prepare(
        `INSERT INTO security_audit_logs (
          id, actor_uid, actor_role, action, target_resource, result, context_json, ip_hash, created_at
        ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)`
      )
      .bind(
        id,
        params.actorUid.slice(0, 128),
        params.actorRole.slice(0, 64),
        params.action.slice(0, 120),
        params.targetResource.slice(0, 200),
        params.result,
        contextJson,
        ipHash,
        createdAt
      )
      .run();
  } catch {
    // Audit logging must be resilient if migration 0004 is pending
  }
}

async function fetchAuthoritativeFirestoreRole(
  uid: string,
  idToken: string,
  projectId: string,
  fetchImpl: typeof fetch = fetch
): Promise<string | null> {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents/users/${encodeURIComponent(uid)}`;

  const res = await fetchImpl(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) return null;
  const doc = (await res.json()) as {
    fields?: { role?: { stringValue?: string } };
  };
  return doc?.fields?.role?.stringValue || null;
}

async function lookupD1StaffRole(
  db: D1DatabaseLike | null,
  uid: string
): Promise<{ found: boolean; record?: StaffRoleRecord; tableMissing?: boolean; unavailable?: boolean }> {
  if (!db) return { found: false, tableMissing: true };
  try {
    // Firebase UID is the only stable identity key. Never recover an admin
    // role by email: a deleted/recreated Firebase account may reuse an address.
    const byUid = await db
      .prepare(
        `SELECT uid, email, display_name, role, status, assigned_by_uid, assigned_at, updated_at, last_verified_at, notes
         FROM staff_roles WHERE uid = ?1 LIMIT 1`
      )
      .bind(uid)
      .first<StaffRoleRecord>();

    if (byUid) return { found: true, record: byUid };
    return { found: false };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/no such table:\s*staff_roles/i.test(message)) return { found: false, tableMissing: true };
    return { found: false, unavailable: true };
  }
}

function parseCsvEnv(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function isPrimarySuperAdminIdentity(uid: string, email?: string): boolean {
  // Firebase UID is the immutable owner identity. Email can change only after
  // Firebase verification; tying this privilege to the old email would lock
  // the owner out after a legitimate verified address change.
  void email;
  return uid === PRIMARY_SUPER_ADMIN_UID;
}

/**
 * Resolves the authoritative StaffRole for an already-verified Firebase user.
 * Never trusts client-supplied role fields.
 */
export async function resolveStaffRole(
  verified: VerifiedFirebaseToken,
  idToken: string,
  options?: {
    projectId?: string;
    adminUidsEnv?: string;
    adminEmailsEnv?: string;
    developerUidsEnv?: string;
    developerEmailsEnv?: string;
    dbOverride?: D1DatabaseLike | null;
    fetchImpl?: typeof fetch;
    skipFirestoreFallback?: boolean;
  }
): Promise<{
  role: StaffRole | null;
  revoked?: boolean;
  isPrimarySuperAdmin: boolean;
}> {
  const projectId =
    options?.projectId ||
    readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') ||
    DEFAULT_PROJECT_ID;
  const fetchImpl = options?.fetchImpl ?? fetch;
  const db = options?.dbOverride !== undefined ? options.dbOverride : getAnalyticsDb();

  // 1. Primary Super Admin protection (cannot be revoked or downgraded)
  if (isPrimarySuperAdminIdentity(verified.uid, verified.email)) {
    return { role: 'SUPER_ADMIN', isPrimarySuperAdmin: true };
  }

  // 2. Trusted server-controlled D1 staff_roles registry
  const d1Lookup = await lookupD1StaffRole(db, verified.uid);
  if (d1Lookup.found && d1Lookup.record) {
    if (d1Lookup.record.status !== 'active') {
      return { role: null, revoked: true, isPrimarySuperAdmin: false };
    }
    if (isValidStaffRole(d1Lookup.record.role)) {
      return { role: d1Lookup.record.role, isPrimarySuperAdmin: false };
    }
  }

  // A separately configured Developer allowlist remains a distinct trusted
  // server-side grant; it is not inherited from a Firebase admin claim.
  const devUids = parseCsvEnv(options?.developerUidsEnv ?? readEnvVar('DEVELOPER_UIDS'));
  if (devUids.includes(verified.uid)) {
    return { role: 'DEVELOPER', isPrimarySuperAdmin: false };
  }
  const devEmails = parseCsvEnv(options?.developerEmailsEnv ?? readEnvVar('DEVELOPER_EMAILS')).map(
    (e) => e.toLowerCase()
  );
  if (verified.email && devEmails.includes(verified.email.toLowerCase())) {
    return { role: 'DEVELOPER', isPrimarySuperAdmin: false };
  }

  // Non-owner staff authorization fails closed when the authoritative D1
  // registry is unavailable, unmigrated, or has no UID record. Never revive a
  // deleted/revoked role from stale Firebase claims or legacy email allowlists.
  if (!db || d1Lookup.tableMissing || d1Lookup.unavailable || !d1Lookup.found) {
    return { role: null, isPrimarySuperAdmin: false };
  }

  // D1 is the authoritative source for all non-owner staff roles. The dedicated
  // Developer allowlist above is the only intentionally separate server grant.
  return { role: null, isPrimarySuperAdmin: false };
}


/**
 * Resolve an optional per-staff permission profile. Profiles can only narrow the
 * immutable permissions of the assigned role; they can never add capabilities.
 * Missing migration 0019 means no custom profiles exist yet, so the role baseline
 * remains authoritative during the additive rollout. Any other storage error fails
 * closed at the permission boundary.
 */
export async function resolveEffectiveStaffPermissions(
  uid: string,
  role: StaffRole | null,
  dbOverride?: D1DatabaseLike | null
): Promise<Permission[]> {
  if (!role) return [];
  const baseline = getPermissionsForRole(role);
  if (uid === PRIMARY_SUPER_ADMIN_UID || role === 'SUPER_ADMIN' || !baseline.length) return baseline;
  const db = dbOverride !== undefined ? dbOverride : getAnalyticsDb();
  if (!db) throw new Error('The custom staff permission policy is unavailable.');

  let profile: { role: string; permissions_json: string } | null;
  try {
    profile = await db.prepare(
      'SELECT role, permissions_json FROM staff_permission_profiles WHERE uid = ?1'
    ).bind(uid).first<{ role: string; permissions_json: string }>();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/no such table:\s*staff_permission_profiles/i.test(message)) return baseline;
    throw new Error('The custom staff permission policy could not be verified.');
  }
  if (!profile) return baseline;
  // A role change invalidates the old overlay. Fall back to the new role's
  // immutable baseline rather than applying stale permissions or locking out
  // an account before the primary owner can review the new assignment.
  if (profile.role !== role) return baseline;
  if (typeof profile.permissions_json !== 'string' || profile.permissions_json.length > 8_000) {
    return [];
  }

  try {
    const selected: unknown = JSON.parse(profile.permissions_json);
    if (!Array.isArray(selected) || selected.length > baseline.length) return [];
    const allowed = new Set(baseline);
    const unique = new Set<string>();
    for (const item of selected) {
      if (typeof item !== 'string' || !allowed.has(item as Permission) || unique.has(item)) return [];
      unique.add(item);
    }
    return Array.from(unique) as Permission[];
  } catch {
    return [];
  }
}

/**
 * Central server-side RBAC authorization guard.
 * Independently validates the Firebase RS256 ID token, email verification,
 * authoritative role, exact required permission, and optional reauthentication freshness.
 */
export async function requirePermission(
  headers: Headers,
  permission: Permission,
  options?: {
    projectId?: string;
    adminUidsEnv?: string;
    adminEmailsEnv?: string;
    developerUidsEnv?: string;
    developerEmailsEnv?: string;
    dbOverride?: D1DatabaseLike | null;
    fetchImpl?: typeof fetch;
    verifyTokenOverride?: (token: string) => Promise<VerifiedFirebaseToken>;
    skipFirestoreFallback?: boolean;
    requireReauth?: boolean;
    requireReauthProof?: boolean;
    reauthBinding?: {
      action: string;
      resourceType?: string;
      resourceId?: string;
      payloadHash?: string;
    };
    /**
     * Explicit, route-scoped compatibility bindings for clients that were
     * already open during a deployment. Each fallback still requires a fresh,
     * UID-bound, single-use password proof. Keep this list narrow and temporary.
     */
    reauthBindingFallbacks?: Array<{
      action: string;
      resourceType?: string;
      resourceId?: string;
      payloadHash?: string;
    }>;
    /** Restrict Admin Portal endpoints to the immutable primary owner UID. */
    primaryOwnerOnly?: boolean;
    nowSeconds?: number;
    auditAction?: string;
    auditTarget?: string;
  }
): Promise<StaffAuthResult> {
  const authHeader = headers.get('authorization') || headers.get('Authorization') || '';
  const match = authHeader.match(/^Bearer\s+([A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+)$/);
  if (!match) {
    return {
      authorized: false,
      status: 401,
      code: 'UNAUTHENTICATED',
      error: 'Authentication required. Please sign in with an authorized account.',
    };
  }

  const idToken = match[1];
  const projectId =
    options?.projectId ||
    readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') ||
    DEFAULT_PROJECT_ID;
  const fetchImpl = options?.fetchImpl ?? fetch;

  let verified: VerifiedFirebaseToken;
  try {
    verified = options?.verifyTokenOverride
      ? await options.verifyTokenOverride(idToken)
      : await verifyFirebaseIdToken(idToken, {
          projectId,
          fetchImpl,
          nowSeconds: options?.nowSeconds,
        });
  } catch (err: unknown) {
    if (err instanceof FirebaseSessionStatusUnavailableError) {
      return {
        authorized: false,
        status: 503,
        code: 'AUTH_STATUS_UNAVAILABLE',
        diagnosticCode: 'AUTH_STATUS_UNAVAILABLE',
        error: 'Authentication validation is temporarily unavailable. Please retry.',
      };
    }
    return {
      authorized: false,
      status: 401,
      code: 'INVALID_TOKEN',
      diagnosticCode: classifyFirebaseTokenFailure(err),
      error: 'Your authentication session is invalid, expired, or revoked. Please sign in again.',
    };
  }

  if (!verified.emailVerified) {
    return {
      authorized: false,
      status: 403,
      code: 'EMAIL_NOT_VERIFIED',
      uid: verified.uid,
      email: verified.email,
      error: 'Verified email address is required for staff access.',
    };
  }

  if (options?.primaryOwnerOnly && !isPrimarySuperAdminIdentity(verified.uid)) {
    await logSecurityAudit({
      actorUid: verified.uid,
      actorRole: 'DENIED',
      action: options.auditAction || `owner_only_permission_check:${permission}`,
      targetResource: options.auditTarget || permission,
      result: 'denied',
      context: { reason: 'primary_owner_required' },
      dbOverride: options.dbOverride,
    });
    return {
      authorized: false,
      status: 403,
      code: 'PRIMARY_OWNER_REQUIRED',
      uid: verified.uid,
      email: verified.email,
      error: 'Only the primary administrator can access the Admin Portal.',
    };
  }

  const resolved = await resolveStaffRole(verified, idToken, options);
  if (resolved.revoked) {
    await logSecurityAudit({
      actorUid: verified.uid,
      actorRole: 'REVOKED',
      action: options?.auditAction || `permission_check:${permission}`,
      targetResource: options?.auditTarget || permission,
      result: 'denied',
      context: { reason: 'role_revoked' },
      dbOverride: options?.dbOverride,
    });
    return {
      authorized: false,
      status: 403,
      code: 'ROLE_REVOKED',
      uid: verified.uid,
      email: verified.email,
      error: 'Access revoked: This staff account is no longer active.',
    };
  }

  let effectivePermissions: Permission[] = [];
  try {
    effectivePermissions = await resolveEffectiveStaffPermissions(
      verified.uid,
      resolved.role,
      options?.dbOverride
    );
  } catch {
    return {
      authorized: false,
      status: 503,
      code: 'AUTH_STATUS_UNAVAILABLE',
      diagnosticCode: 'AUTH_STATUS_UNAVAILABLE',
      uid: verified.uid,
      email: verified.email,
      role: resolved.role ?? undefined,
      error: 'Permission policy verification is temporarily unavailable. Please retry.',
    };
  }

  if (!resolved.role || !effectivePermissions.includes(permission)) {
    await logSecurityAudit({
      actorUid: verified.uid,
      actorRole: resolved.role || 'STUDENT',
      action: options?.auditAction || `permission_check:${permission}`,
      targetResource: options?.auditTarget || permission,
      result: 'denied',
      context: { requiredPermission: permission },
      dbOverride: options?.dbOverride,
    });
    return {
      authorized: false,
      status: 403,
      code: 'FORBIDDEN',
      uid: verified.uid,
      email: verified.email,
      role: resolved.role ?? undefined,
      error: `Forbidden: Missing required permission (${permission}).`,
    };
  }

  const authTime =
    typeof verified.claims.auth_time === 'number' ? verified.claims.auth_time : 0;
  const nowSec = options?.nowSeconds ?? Math.floor(Date.now() / 1000);
  const reauthProof = (headers.get('x-admin-reauth-proof') || '').trim();

  if (options?.requireReauth || options?.requireReauthProof) {
    const binding = options?.reauthBinding;
    if (
      !binding?.action?.trim() ||
      !binding.resourceType?.trim() ||
      typeof binding.resourceId !== 'string' ||
      !binding.resourceId.trim() ||
      !binding.payloadHash?.trim() ||
      binding.payloadHash.trim() === '*'
    ) {
      return {
        authorized: false,
        status: 503,
        code: 'REAUTH_BINDING_REQUIRED',
        diagnosticCode: 'REAUTH_STORAGE_UNAVAILABLE',
        uid: verified.uid,
        email: verified.email,
        role: resolved.role,
        permissions: effectivePermissions,
        isPrimarySuperAdmin: resolved.isPrimarySuperAdmin,
        authTime,
        idToken,
        error: 'This sensitive operation has no exact server-side resource and payload binding. The change was blocked.',
      };
    }
    if (reauthProof) {
      const proofDb = options?.dbOverride !== undefined ? options.dbOverride : getAnalyticsDb();
      if (!proofDb) {
        return {
          authorized: false,
          status: 503,
          code: 'AUTH_STATUS_UNAVAILABLE',
          diagnosticCode: 'REAUTH_STORAGE_UNAVAILABLE',
          uid: verified.uid,
          email: verified.email,
          role: resolved.role,
          permissions: effectivePermissions,
          isPrimarySuperAdmin: resolved.isPrimarySuperAdmin,
          authTime,
          idToken,
          error: 'Security verification storage is unavailable. Check the ANALYTICS_DB binding and confirm migration 0017_admin_reauth_and_governance.sql is applied before retrying.',
        };
      }
      const primaryBinding = {
        action: options?.reauthBinding?.action || options?.auditAction || permission,
        resourceType: options?.reauthBinding?.resourceType,
        resourceId: options?.reauthBinding?.resourceId,
        payloadHash: options?.reauthBinding?.payloadHash,
      };
      const acceptedBindings = [
        primaryBinding,
        ...(options?.reauthBindingFallbacks ?? []).slice(0, 8),
      ];
      let proofAccepted = false;
      let proofFailure: { code: ReauthProofDiagnosticCode; error: string } = {
        code: 'REAUTH_PROOF_INVALID',
        error: 'Invalid verification proof.',
      };
      try {
        for (const binding of acceptedBindings) {
          const proofCheck = await consumeReauthProof({
            db: proofDb,
            uid: verified.uid,
            proofToken: reauthProof,
            action: binding.action,
            resourceType: binding.resourceType,
            resourceId: binding.resourceId,
            payloadHash: binding.payloadHash,
            nowSeconds: nowSec,
          });
          if (proofCheck.ok) {
            proofAccepted = true;
            break;
          }
          proofFailure = proofCheck;
        }
      } catch {
        // Never allow a mutation when the one-use proof store is unavailable.
        // Surface the missing 0017 schema/binding instead of returning a 500.
        return {
          authorized: false,
          status: 503,
          code: 'AUTH_STATUS_UNAVAILABLE',
          diagnosticCode: 'REAUTH_STORAGE_UNAVAILABLE',
          uid: verified.uid,
          email: verified.email,
          role: resolved.role,
          permissions: effectivePermissions,
          isPrimarySuperAdmin: resolved.isPrimarySuperAdmin,
          authTime,
          idToken,
          error: 'Security verification storage is unavailable. Check the ANALYTICS_DB binding and confirm migration 0017_admin_reauth_and_governance.sql is applied before retrying.',
        };
      }
      if (!proofAccepted) {
        await logSecurityAudit({
          actorUid: verified.uid,
          actorRole: resolved.role,
          action: options?.auditAction || `reauth_proof_rejected:${permission}`,
          targetResource: options?.auditTarget || permission,
          result: 'denied',
          context: { code: proofFailure.code },
          dbOverride: options?.dbOverride,
        });
        return {
          authorized: false,
          status: 403,
          code: 'REAUTH_REQUIRED',
          diagnosticCode: proofFailure.code,
          uid: verified.uid,
          email: verified.email,
          role: resolved.role,
          permissions: effectivePermissions,
          isPrimarySuperAdmin: resolved.isPrimarySuperAdmin,
          authTime,
          idToken,
          error: proofFailure.error,
        };
      }
    } else {
      // Every route that opts into reauthentication requires a fresh,
      // server-verified, single-use Firebase password proof. A recent sign-in,
      // getIdToken(true), or a client-only modal is not sufficient evidence.
      return {
        authorized: false,
        status: 403,
        code: 'REAUTH_REQUIRED',
        uid: verified.uid,
        email: verified.email,
        role: resolved.role,
        permissions: effectivePermissions,
        isPrimarySuperAdmin: resolved.isPrimarySuperAdmin,
        authTime,
        idToken,
        error: 'Fresh provider reauthentication is required before committing this change.',
      };
    }
  }

  return {
    authorized: true,
    status: 200,
    uid: verified.uid,
    email: verified.email,
    emailVerified: verified.emailVerified,
    role: resolved.role,
    permissions: effectivePermissions,
    isPrimarySuperAdmin: resolved.isPrimarySuperAdmin,
    authTime,
    idToken,
  };
}

/**
 * Server-side guard for every Admin Portal mutation.
 *
 * The binding is derived from the actual incoming Request, not from client
 * supplied intent headers. This ensures the one-use password proof is tied to
 * the exact method, endpoint, query parameters, resource reference and bytes
 * that the server is about to process.
 */
export async function requireAdminMutation(
  request: Request,
  permission: Permission,
  options?: Parameters<typeof requirePermission>[2]
): Promise<StaffAuthResult> {
  // Bearer authentication is the primary API credential, but reject explicit
  // cross-origin browser writes as defense in depth. Missing Origin is allowed
  // for trusted non-browser service/test clients that still need a valid token
  // and single-use password proof.
  const requestUrl = new URL(request.url);
  const origin = request.headers.get('origin');
  const fetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase();
  let invalidOrigin = false;
  if (origin) {
    try {
      invalidOrigin = new URL(origin).origin !== requestUrl.origin;
    } catch {
      invalidOrigin = true;
    }
  }
  if (invalidOrigin || fetchSite === 'cross-site') {
    return {
      authorized: false,
      status: 403,
      code: 'FORBIDDEN',
      error: 'Cross-origin administrative changes are not permitted.',
    };
  }

  const reauthBinding = await createAdminMutationBinding(request);
  return requirePermission(request.headers, permission, {
    ...options,
    requireReauth: true,
    requireReauthProof: true,
    reauthBinding,
    reauthBindingFallbacks: [],
  });
}
