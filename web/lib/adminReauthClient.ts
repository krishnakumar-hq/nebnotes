'use client';

import {
  EmailAuthProvider,
  reauthenticateWithCredential,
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

/**
 * Executes the server-bound, single-use, current-password reauthentication flow:
 * 1. Verifies the account has a linked Email/Password credential (never falls back to Google popup).
 * 2. Requests a short-lived challenge bound to the exact operation & payload hash.
 * 3. Reauthenticates with Firebase using the administrator's current password.
 * 4. Exchanges the fresh ID token + challengeId for a single-use X-Admin-Reauth-Proof token.
 */
export async function obtainOperationReauthProof(
  user: User,
  password: string,
  binding: ReauthOperationBinding
): Promise<string> {
  if (!user.email) {
    throw new Error('Administrator account email is missing.');
  }
  if (!userHasPasswordCredential(user)) {
    throw new Error(
      'This account does not have a password credential provisioned. Open Admin Profile to link a password before committing changes.'
    );
  }
  if (!password) {
    throw new Error('Enter your current password to continue.');
  }

  const payloadHash = binding.payloadHash || await computeReauthPayloadHash(binding.payload);
  const resourceId = binding.resourceId || '*';
  const initialToken = await user.getIdToken();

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

  const credential = EmailAuthProvider.credential(user.email, password);
  try {
    await reauthenticateWithCredential(user, credential);
  } catch (error) {
    const code = typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';
    if (code === 'auth/wrong-password' || code === 'auth/invalid-credential' || code === 'auth/too-many-requests') {
      // Report only a failed attempt identifier. The password/credential stays
      // inside Firebase Authentication and is never sent to the application.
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
