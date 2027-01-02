import type { D1DatabaseLike } from './analytics/types';
import type { VerifiedFirebaseToken } from './firebaseServerAuth';

export const REAUTH_CHALLENGE_TTL_SECONDS = 120;
export const REAUTH_PROOF_TTL_SECONDS = 120;
export const REAUTH_FRESH_AUTH_MAX_AGE_SECONDS = 60;

export interface ReauthChallengeRecord {
  id: string;
  uid: string;
  action: string;
  resource_type: string;
  resource_id: string;
  payload_hash: string;
  baseline_auth_time: number;
  issued_at_sec: number;
  challenge_expires_at: number;
  used_at: number | null;
  proof_token_hash: string | null;
  proof_expires_at: number | null;
  consumed_at: number | null;
  created_at: string;
}

export async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

function randomId(prefix: string): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${prefix}_${hex}`;
}

export function normalizeReauthBinding(params: {
  action: string;
  resourceType: string;
  resourceId?: string;
  payloadHash?: string;
}) {
  return {
    action: params.action.trim().slice(0, 80),
    resourceType: params.resourceType.trim().slice(0, 60),
    resourceId: (params.resourceId || '*').trim().slice(0, 140) || '*',
    payloadHash: (params.payloadHash || '*').trim().slice(0, 128) || '*',
  };
}

export function hasEmailPasswordIdentity(verified: VerifiedFirebaseToken): boolean {
  const fb = verified.claims.firebase as
    | { sign_in_provider?: unknown; identities?: Record<string, unknown> }
    | undefined;
  if (!fb || typeof fb !== 'object') return false;
  if (fb.sign_in_provider === 'password') return true;
  const identities = fb.identities;
  return Boolean(identities && typeof identities === 'object' &&
    Array.isArray(identities.email) && identities.email.length > 0);
}

/** Only accept provider identities the Admin UI can reauthenticate natively. */
export function hasSupportedReauthIdentity(verified: VerifiedFirebaseToken): boolean {
  const fb = verified.claims.firebase as
    | { sign_in_provider?: unknown; identities?: Record<string, unknown> }
    | undefined;
  if (!fb || typeof fb !== 'object') return false;
  // A linked Email/Password credential remains valid when Google was the last primary sign-in provider.
  if (hasEmailPasswordIdentity(verified)) return true;
  if (fb.sign_in_provider === 'google.com') {
    const identities = fb.identities;
    return Boolean(identities && typeof identities === 'object' &&
      Array.isArray(identities['google.com']) && (identities['google.com'] as unknown[]).length > 0);
  }
  return false;
}

export async function createReauthChallenge(params: {
  db: D1DatabaseLike;
  uid: string;
  action: string;
  resourceType: string;
  resourceId?: string;
  payloadHash?: string;
  baselineAuthTime?: number;
  nowSeconds?: number;
}): Promise<{ challengeId: string; expiresAt: number }> {
  const nowSec = params.nowSeconds ?? Math.floor(Date.now() / 1000);
  const expiresAt = nowSec + REAUTH_CHALLENGE_TTL_SECONDS;
  const challengeId = randomId('rch');
  const binding = normalizeReauthBinding(params);

  // Best-effort cleanup of stale expired challenges
  try {
    await params.db
      .prepare('DELETE FROM admin_reauth_challenges WHERE challenge_expires_at < ?1 AND (proof_expires_at IS NULL OR proof_expires_at < ?1)')
      .bind(nowSec - 300)
      .run();
  } catch {
    // Ignore cleanup errors
  }

  await params.db
    .prepare(
      `INSERT INTO admin_reauth_challenges (
        id, uid, action, resource_type, resource_id, payload_hash,
        baseline_auth_time, issued_at_sec, challenge_expires_at, created_at
      ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`
    )
    .bind(
      challengeId,
      params.uid,
      binding.action,
      binding.resourceType,
      binding.resourceId,
      binding.payloadHash,
      Math.max(0, Math.floor(params.baselineAuthTime ?? 0)),
      nowSec,
      expiresAt,
      new Date(nowSec * 1000).toISOString()
    )
    .run();

  return { challengeId, expiresAt };
}

export async function exchangeReauthChallengeForProof(params: {
  db: D1DatabaseLike;
  verified: VerifiedFirebaseToken;
  challengeId: string;
  action: string;
  resourceType: string;
  resourceId?: string;
  payloadHash?: string;
  nowSeconds?: number;
}): Promise<
  | { ok: true; proofToken: string; expiresAt: number }
  | { ok: false; status: 400 | 403; code: string; error: string }
> {
  const nowSec = params.nowSeconds ?? Math.floor(Date.now() / 1000);
  const binding = normalizeReauthBinding(params);

  const row = await params.db
    .prepare('SELECT * FROM admin_reauth_challenges WHERE id = ?1 LIMIT 1')
    .bind(params.challengeId)
    .first<ReauthChallengeRecord>();

  if (!row) {
    return { ok: false, status: 403, code: 'REAUTH_CHALLENGE_INVALID', error: 'Verification challenge not found.' };
  }
  if (row.uid !== params.verified.uid) {
    return { ok: false, status: 403, code: 'REAUTH_CHALLENGE_UID_MISMATCH', error: 'Verification challenge does not match the current administrator.' };
  }
  if (row.used_at !== null) {
    return { ok: false, status: 403, code: 'REAUTH_CHALLENGE_REPLAYED', error: 'Verification challenge has already been used.' };
  }
  if (row.challenge_expires_at < nowSec) {
    return { ok: false, status: 403, code: 'REAUTH_CHALLENGE_EXPIRED', error: 'Verification challenge expired. Please confirm your password again.' };
  }
  if (
    row.action !== binding.action ||
    row.resource_type !== binding.resourceType ||
    row.resource_id !== binding.resourceId ||
    row.payload_hash !== binding.payloadHash
  ) {
    return { ok: false, status: 403, code: 'REAUTH_OPERATION_MISMATCH', error: 'Operation changed after verification started. Please re-verify for this action.' };
  }

  const authTime = typeof params.verified.claims.auth_time === 'number' ? params.verified.claims.auth_time : 0;
  if (!authTime || nowSec - authTime > REAUTH_FRESH_AUTH_MAX_AGE_SECONDS) {
    return {
      ok: false,
      status: 403,
      code: 'REAUTH_STALE_AUTH_TIME',
      error: 'Current-password verification was not fresh enough. Please enter your password again.',
    };
  }
  // Ensure reauthentication occurred for this challenge (5s clock-skew allowance)
  if (authTime < row.issued_at_sec - 5 || (row.baseline_auth_time > 0 && authTime < row.baseline_auth_time)) {
    return {
      ok: false,
      status: 403,
      code: 'REAUTH_NOT_FRESH_FOR_CHALLENGE',
      error: 'Session authentication predates this verification request. Please enter your current password.',
    };
  }

  if (!hasSupportedReauthIdentity(params.verified)) {
    return {
      ok: false,
      status: 403,
      code: 'REAUTH_PROVIDER_REQUIRED',
      error: 'A fresh reauthentication with a supported linked sign-in provider is required.',
    };
  }

  const proofToken = randomId('rpf');
  const proofHash = await sha256Hex(proofToken);
  const proofExpiresAt = nowSec + REAUTH_PROOF_TTL_SECONDS;

  const updated = await params.db
    .prepare(
      `UPDATE admin_reauth_challenges
       SET used_at = ?1, proof_token_hash = ?2, proof_expires_at = ?3
       WHERE id = ?4 AND used_at IS NULL`
    )
    .bind(nowSec, proofHash, proofExpiresAt, row.id)
    .run();

  // D1 must positively confirm the conditional write. An absent changes
  // count is not proof of single-use consumption, so fail closed.
  if (!updated.meta || typeof updated.meta.changes !== 'number' || updated.meta.changes !== 1) {
    return { ok: false, status: 403, code: 'REAUTH_CHALLENGE_REPLAYED', error: 'Verification challenge was already consumed or could not be atomically claimed.' };
  }

  return { ok: true, proofToken, expiresAt: proofExpiresAt };
}

export type ReauthProofDiagnosticCode =
  | 'REAUTH_PROOF_INVALID'
  | 'REAUTH_PROOF_UID_MISMATCH'
  | 'REAUTH_PROOF_REPLAYED'
  | 'REAUTH_PROOF_EXPIRED'
  | 'REAUTH_PROOF_ACTION_MISMATCH'
  | 'REAUTH_PROOF_RESOURCE_MISMATCH'
  | 'REAUTH_PROOF_INTENT_MISMATCH';

export async function consumeReauthProof(params: {
  db: D1DatabaseLike;
  uid: string;
  proofToken: string;
  action: string;
  resourceType?: string;
  resourceId?: string;
  payloadHash?: string;
  nowSeconds?: number;
}): Promise<{ ok: true; challengeId: string } | { ok: false; code: ReauthProofDiagnosticCode; error: string }> {
  const token = params.proofToken.trim();
  if (!token || !token.startsWith('rpf_') || token.length < 20 || token.length > 128) {
    return { ok: false, code: 'REAUTH_PROOF_INVALID', error: 'Invalid verification proof format.' };
  }

  const nowSec = params.nowSeconds ?? Math.floor(Date.now() / 1000);
  const proofHash = await sha256Hex(token);

  const row = await params.db
    .prepare('SELECT * FROM admin_reauth_challenges WHERE proof_token_hash = ?1 LIMIT 1')
    .bind(proofHash)
    .first<ReauthChallengeRecord>();

  if (!row) {
    return { ok: false, code: 'REAUTH_PROOF_INVALID', error: 'Verification proof not recognized.' };
  }
  if (row.uid !== params.uid) {
    return { ok: false, code: 'REAUTH_PROOF_UID_MISMATCH', error: 'Verification proof belongs to a different administrator.' };
  }
  if (row.consumed_at !== null) {
    return { ok: false, code: 'REAUTH_PROOF_REPLAYED', error: 'Verification proof has already been used.' };
  }
  if (!row.proof_expires_at || row.proof_expires_at < nowSec) {
    return { ok: false, code: 'REAUTH_PROOF_EXPIRED', error: 'Verification proof expired. Please confirm your password again.' };
  }
  if (row.action !== params.action.trim().slice(0, 80)) {
    return { ok: false, code: 'REAUTH_PROOF_ACTION_MISMATCH', error: 'Verification proof is not valid for this operation.' };
  }
  if (params.resourceType && row.resource_type !== params.resourceType.trim().slice(0, 60)) {
    return { ok: false, code: 'REAUTH_PROOF_RESOURCE_MISMATCH', error: 'Verification proof is not valid for this resource type.' };
  }
  if (params.resourceId !== undefined && row.resource_id !== params.resourceId.trim().slice(0, 140)) {
    return { ok: false, code: 'REAUTH_PROOF_RESOURCE_MISMATCH', error: 'Verification proof is not valid for this resource.' };
  }
  if (params.payloadHash !== undefined && row.payload_hash !== params.payloadHash.trim().slice(0, 128)) {
    return { ok: false, code: 'REAUTH_PROOF_INTENT_MISMATCH', error: 'Verification proof does not match the intended mutation payload.' };
  }

  const updated = await params.db
    .prepare('UPDATE admin_reauth_challenges SET consumed_at = ?1 WHERE id = ?2 AND consumed_at IS NULL')
    .bind(nowSec, row.id)
    .run();

  // Require explicit confirmation that exactly one conditional row update
  // succeeded. Never treat a missing D1 changes count as a successful consume.
  if (!updated.meta || typeof updated.meta.changes !== 'number' || updated.meta.changes !== 1) {
    return { ok: false, code: 'REAUTH_PROOF_REPLAYED', error: 'Verification proof was already consumed or could not be atomically consumed.' };
  }

  return { ok: true, challengeId: row.id };
}
