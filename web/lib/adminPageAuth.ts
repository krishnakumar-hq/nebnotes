import { cookies } from 'next/headers';
import { verifyFirebaseIdToken, type VerifiedFirebaseToken } from './firebaseServerAuth';
import { PRIMARY_SUPER_ADMIN_UID } from './rbacServer';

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
