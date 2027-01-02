'use client';

import {
  EmailAuthProvider,
  GoogleAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  type User,
} from 'firebase/auth';

export interface ReauthOperationBinding {
  action: string;
  resourceType: string;
  resourceId?: string;
  payload?: unknown;
  payloadHash?: string;
}

export async function computeReauthPayloadHash(payload: unknown): Promise<string> {
  if (payload === undefined || payload === null) return '*';
  try {
    const serialized = typeof payload === 'string' ? payload : JSON.stringify(payload);
    const bytes = new TextEncoder().encode(serialized);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return '*';
  }
}

export function userHasPasswordCredential(user: User | null | undefined): boolean {
  if (!user) return false;
  return user.providerData.some((p) => p.providerId === 'password');
}

export function userHasGoogleCredential(user: User | null | undefined): boolean {
  if (!user) return false;
  return user.providerData.some((p) => p.providerId === 'google.com');
}

/**
 * Executes the server-bound, single-use, current-password reauthentication flow:
 * 1. Requests a short-lived challenge bound to the exact operation & payload hash.
 * 2. Reauthenticates with Firebase using the linked Email/Password credential
 *    or the native Google popup for a Google-only account.
 * 4. Exchanges the fresh ID token + challengeId for a single-use X-Admin-Reauth-Proof token.
 */
export async function obtainOperationReauthProof(
  user: User,
  password: string,
  binding: ReauthOperationBinding
): Promise<string> {
  const hasPassword = userHasPasswordCredential(user);
  const hasGoogle = userHasGoogleCredential(user);
  if (!hasPassword && !hasGoogle) {
    throw new Error('This account has no supported reauthentication provider. Link an Email/Password or Google sign-in method first.');
  }
  if (hasPassword && (!user.email || !password)) {
    throw new Error('Enter your current password to continue.');
  }

  // Start Firebase's Google popup synchronously in the original click event,
  // before any await can consume browser user activation. Fetch the old session
  // token at the same time so the server can compare the new auth_time against
  // the pre-reauthentication baseline.
  const initialTokenPromise = user.getIdToken();
  const googleReauthPromise = hasPassword
    ? null
    : reauthenticateWithPopup(user, new GoogleAuthProvider());

  const payloadHash = binding.payloadHash || await computeReauthPayloadHash(binding.payload);
  const resourceId = binding.resourceId || '*';
  const initialToken = await initialTokenPromise;

  const challengeRes = await fetch('/api/admin/reauth/challenge', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${initialToken}`,
    },
    body: JSON.stringify({
      action: binding.action,
      resourceType: binding.resourceType,
      resourceId,
      payloadHash,
    }),
    cache: 'no-store',
  });

  const challengeData = (await challengeRes.json().catch(() => null)) as {
    challengeId?: string;
    error?: string;
  } | null;

  if (!challengeRes.ok || !challengeData?.challengeId) {
    throw new Error(challengeData?.error || 'Could not start security verification.');
  }

  try {
    if (hasPassword) {
      const credential = EmailAuthProvider.credential(user.email!, password);
      await reauthenticateWithCredential(user, credential);
    } else if (googleReauthPromise) {
      // The popup was launched above before any asynchronous work, preserving
      // browser user activation while the challenge request was in flight.
      await googleReauthPromise;
    }
  } catch (error) {
    const code = typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';
    if (['auth/wrong-password', 'auth/invalid-credential', 'auth/too-many-requests', 'auth/user-mismatch'].includes(code)) {
      // Report only a failed attempt identifier. No password, OAuth credential
      // or provider token is sent to the application.
      const sessionToken = await user.getIdToken().catch(() => '');
      if (sessionToken) {
        await fetch('/api/admin/reauth/failure', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + sessionToken,
          },
          body: JSON.stringify({ action: binding.action }),
          cache: 'no-store',
        }).catch(() => undefined);
      }
    }
    throw error;
  }
  const freshToken = await user.getIdToken(true);

  const verifyRes = await fetch('/api/admin/reauth/verify', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${freshToken}`,
    },
    body: JSON.stringify({
      challengeId: challengeData.challengeId,
      action: binding.action,
      resourceType: binding.resourceType,
      resourceId,
      payloadHash,
    }),
    cache: 'no-store',
  });

  const verifyData = (await verifyRes.json().catch(() => null)) as {
    proofToken?: string;
    error?: string;
  } | null;

  if (!verifyRes.ok || !verifyData?.proofToken) {
    throw new Error(verifyData?.error || 'Current-password verification could not be confirmed.');
  }

  return verifyData.proofToken;
}
