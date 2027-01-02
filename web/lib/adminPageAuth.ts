import { cookies } from 'next/headers';
import { verifyFirebaseIdToken, type VerifiedFirebaseToken } from './firebaseServerAuth';
import { PRIMARY_SUPER_ADMIN_UID, requirePermission } from './rbacServer';
import { isAdminPortalRole } from './rbac';

export const ADMIN_SESSION_COOKIE = 'neb_admin_session';

export async function verifyPrimaryAdminToken(
  token: string,
  verifier: (value: string) => Promise<VerifiedFirebaseToken> = verifyFirebaseIdToken
): Promise<boolean> {
  try {
    const verified = await verifier(token);
    return verified.uid === PRIMARY_SUPER_ADMIN_UID && verified.emailVerified;
  } catch {
    return false;
  }
}

/**
 * Validate an Admin Portal session for the immutable owner or an active staff
 * member with the portal-entry permission. The role and permissions are
 * always resolved server-side from the authoritative staff registry.
 */
export async function verifyAdminPortalToken(
  token: string,
  verifier: (value: string) => Promise<VerifiedFirebaseToken> = verifyFirebaseIdToken
): Promise<boolean> {
  try {
    const auth = await requirePermission(
      new Headers({ Authorization: `Bearer ${token}` }),
      'dashboard.view',
      { verifyTokenOverride: verifier }
    );
    return Boolean(auth.authorized && auth.uid && auth.role && isAdminPortalRole(auth.role));
  } catch {
    return false;
  }
}

/**
 * Server-side gate for every protected Admin Portal page.
 *
 * Firebase browser persistence is not readable by the server. When the
 * HttpOnly owner cookie is missing or stale, the page renders only the small
 * client resolver. That resolver verifies the current Firebase identity
 * against the owner-only API and creates a secure server session before
 * this page is rendered again. The admin dashboard is never rendered by
 * this fallback path.
 */
export async function requirePrimaryAdminPage(): Promise<boolean> {
  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return false;
  return verifyPrimaryAdminToken(token);
}

/**
 * Server gate for the shared Admin Portal. The primary owner always passes;
 * delegated staff require an active, verified role with dashboard.view.
 */
export async function requireAdminPortalPage(): Promise<boolean> {
  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return false;
  return verifyAdminPortalToken(token);
}
