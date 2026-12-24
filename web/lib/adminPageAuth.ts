import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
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

export async function requirePrimaryAdminPage(): Promise<void> {
  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) {
    redirect('/admin/login?reason=owner-session-required');
  }
  let verified: VerifiedFirebaseToken;
  try {
    verified = await verifyFirebaseIdToken(token);
  } catch {
    redirect('/admin/login?reason=owner-session-required');
  }

  if (verified.uid === PRIMARY_SUPER_ADMIN_UID && verified.emailVerified) {
    return;
  }

  redirect('/admin/forbidden');
}
