import { cookies } from 'next/headers';
import { verifyFirebaseIdToken } from './firebaseServerAuth';
import { hasSupportedReauthIdentity } from './adminReauth';
import { PRIMARY_SUPER_ADMIN_UID } from './rbacServer';

export const PYTHON_STUDIO_SESSION_COOKIE = 'neb_python_studio_session';
export const PYTHON_STUDIO_SESSION_TTL_SECONDS = 30 * 60;

export type PythonStudioSession = {
  uid: string;
  expiresAt: number;
};

/**
 * The ordinary Admin Portal cookie is not enough to open the Studio.
 * This separate 30-minute cookie is issued only after the current password
 * challenge has been completed and consumed by the server.
 */
export async function readPythonStudioSession(): Promise<PythonStudioSession | null> {
  try {
    const token = (await cookies()).get(PYTHON_STUDIO_SESSION_COOKIE)?.value;
    if (!token) return null;

    const verified = await verifyFirebaseIdToken(token);
    const now = Math.floor(Date.now() / 1000);
    const authTime = typeof verified.claims.auth_time === 'number' ? verified.claims.auth_time : 0;
    const expiresAt = typeof verified.claims.exp === 'number' ? verified.claims.exp : 0;

    if (
      verified.uid !== PRIMARY_SUPER_ADMIN_UID ||
      !verified.emailVerified ||
      !hasSupportedReauthIdentity(verified) ||
      !authTime ||
      now - authTime > PYTHON_STUDIO_SESSION_TTL_SECONDS ||
      expiresAt <= now
    ) {
      return null;
    }

    return { uid: verified.uid, expiresAt: Math.min(expiresAt, authTime + PYTHON_STUDIO_SESSION_TTL_SECONDS) };
  } catch {
    return null;
  }
}

export async function requirePythonStudioPageSession(): Promise<boolean> {
  return Boolean(await readPythonStudioSession());
}
