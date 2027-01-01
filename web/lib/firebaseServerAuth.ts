import { readEnvVar } from './edgeEnv';
import { getAnalyticsDb } from './analytics/d1Client';
import { deriveStudentKey } from './analytics/pseudonym';
import { PROFILE_SESSION_COOKIE } from './profileImageSession';
import { getFirebaseStudentAccountStatus } from './firebaseAccountControls';
import { requirePermission } from './rbacServer';
import type { Permission, StaffRole } from './rbac';

const FIREBASE_JWK_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const DEFAULT_PROJECT_ID = 'nebnotes-nepal';
const FIREBASE_ACCOUNT_LOOKUP_URL = 'https://identitytoolkit.googleapis.com/v1/accounts:lookup';

// NEXT_PUBLIC_FIREBASE_API_KEY is a public Firebase web configuration value.
// Next.js inlines this direct reference from next.config.js at build time.
// Keep it as a fallback because Worker request context may not be available
// during every server-rendering path; revocation checks must still run.
const BUILD_TIME_FIREBASE_API_KEY =
  typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim() || '' : '';

export function resolveFirebaseApiKey(options?: {
  apiKey?: string;
  runtimeApiKey?: string;
  buildTimeApiKey?: string;
}): string | undefined {
  const candidates = [
    options?.apiKey,
    options?.runtimeApiKey,
    options?.buildTimeApiKey ?? BUILD_TIME_FIREBASE_API_KEY,
  ];
  return candidates.find((value): value is string => typeof value === 'string' && value.trim().length > 0)?.trim();
}

interface FirebaseAccountLookupUser {
  localId?: string;
  validSince?: string | number;
  disabled?: boolean;
}

export class FirebaseSessionStatusUnavailableError extends Error {
  constructor() {
    super('Firebase session status is unavailable.');
    this.name = 'FirebaseSessionStatusUnavailableError';
  }
}

export type FirebaseTokenDiagnosticCode =
  | 'PROJECT_CONFIGURATION_MISMATCH'
  | 'TOKEN_EXPIRED'
  | 'FIREBASE_ACCOUNT_NOT_FOUND'
  | 'FIREBASE_ACCOUNT_UID_MISMATCH'
  | 'FIREBASE_ACCOUNT_DISABLED'
  | 'FIREBASE_ACCOUNT_STATUS_UNKNOWN'
  | 'FIREBASE_REVOCATION_TIMESTAMP_MISSING'
  | 'FIREBASE_REVOCATION_TIMESTAMP_INVALID'
  | 'TOKEN_REVOKED_BEFORE_LAST_SIGN_IN'
  | 'TOKEN_REVOKED_OR_DISABLED'
  | 'SIGNING_KEY_VALIDATION_FAILED'
  | 'TOKEN_CLAIMS_INVALID'
  | 'TOKEN_VALIDATION_FAILED';

export function classifyFirebaseTokenFailure(error: unknown): FirebaseTokenDiagnosticCode {
  const message = error instanceof Error ? error.message.toLowerCase() : '';
  if (message.includes('audience mismatch') || message.includes('issuer mismatch')) {
    return 'PROJECT_CONFIGURATION_MISMATCH';
  }
  if (message.includes('expired')) return 'TOKEN_EXPIRED';
  if (message.includes('exactly one firebase account')) return 'FIREBASE_ACCOUNT_NOT_FOUND';
  if (message.includes('account uid does not match')) return 'FIREBASE_ACCOUNT_UID_MISMATCH';
  if (message.includes('account is disabled')) return 'FIREBASE_ACCOUNT_DISABLED';
  if (message.includes('disabled status is malformed')) return 'FIREBASE_ACCOUNT_STATUS_UNKNOWN';
  if (message.includes('revocation boundary is missing')) return 'FIREBASE_REVOCATION_TIMESTAMP_MISSING';
  if (message.includes('revocation boundary is invalid')) return 'FIREBASE_REVOCATION_TIMESTAMP_INVALID';
  if (message.includes('predates the firebase revocation boundary')) return 'TOKEN_REVOKED_BEFORE_LAST_SIGN_IN';
  if (message.includes('revoked') || message.includes('disabled')) {
    return 'TOKEN_REVOKED_OR_DISABLED';
  }
  if (
    message.includes('signing key') ||
    message.includes('signature') ||
    message.includes('public keys') ||
    message.includes('jwk')
  ) {
    return 'SIGNING_KEY_VALIDATION_FAILED';
  }
  if (message.includes('timestamp') || message.includes('subject is missing')) {
    return 'TOKEN_CLAIMS_INVALID';
  }
  return 'TOKEN_VALIDATION_FAILED';
}

async function verifyFirebaseSessionNotRevoked(
  idToken: string,
  uid: string,
  authTimeSeconds: number,
  options?: { apiKey?: string; fetchImpl?: typeof fetch }
): Promise<void> {
  const apiKey = resolveFirebaseApiKey({
    apiKey: options?.apiKey,
    runtimeApiKey: readEnvVar('NEXT_PUBLIC_FIREBASE_API_KEY'),
  });
  if (!apiKey) throw new FirebaseSessionStatusUnavailableError();

  let response: Response;
  try {
    response = await (options?.fetchImpl ?? fetch)(
      FIREBASE_ACCOUNT_LOOKUP_URL + '?key=' + encodeURIComponent(apiKey),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
  } catch {
    throw new FirebaseSessionStatusUnavailableError();
  }
  if (!response.ok) throw new FirebaseSessionStatusUnavailableError();

  let users: FirebaseAccountLookupUser[] | undefined;
  try {
    const data = await response.json() as { users?: FirebaseAccountLookupUser[] };
    users = data.users;
  } catch {
    throw new FirebaseSessionStatusUnavailableError();
  }
  const account = Array.isArray(users) && users.length === 1 ? users[0] : undefined;
  if (!account) {
    throw new Error('Firebase lookup did not return exactly one Firebase account; session is invalid or revoked.');
  }
  if (account.localId !== uid) {
    throw new Error('Firebase account UID does not match the token subject; session is invalid or revoked.');
  }
  if (account.disabled === true) {
    throw new Error('Firebase account is disabled; its session is revoked.');
  }
  // Match Firebase Admin SDK UserRecord semantics: an omitted disabled field
  // means the account is enabled. Reject malformed explicit values, not absence.
  if (account.disabled !== undefined && account.disabled !== false) {
    throw new Error('Firebase account disabled status is malformed; session cannot be confirmed as unrevoked.');
  }

  const validSinceRaw = account.validSince;
  // Firebase Admin SDK treats a missing tokensValidAfterTime as no recorded
  // revocation boundary. Only compare auth_time when Firebase supplies one.
  if (validSinceRaw === undefined) return;
  if (validSinceRaw === null || validSinceRaw === '') {
    throw new Error('Firebase account revocation boundary is missing; session cannot be confirmed as unrevoked.');
  }
  const validSinceIsNumericString = typeof validSinceRaw === 'string' &&
    Array.from(validSinceRaw).every((character) => character >= '0' && character <= '9');
  const validSince = validSinceIsNumericString
    ? Number(validSinceRaw)
    : typeof validSinceRaw === 'number' ? validSinceRaw : Number.NaN;
  if (!Number.isSafeInteger(validSince) || validSince < 0) {
    throw new Error('Firebase account revocation boundary is invalid; session cannot be confirmed as unrevoked.');
  }
  if (authTimeSeconds < validSince) {
    throw new Error('Firebase token predates the Firebase revocation boundary; session has been revoked.');
  }
}

interface CachedJwks {
  keys: JsonWebKeyWithKid[];
  expiresAt: number;
}

interface JsonWebKeyWithKid extends JsonWebKey {
  kid?: string;
}

export interface VerifiedFirebaseToken {
  uid: string;
  email?: string;
  emailVerified: boolean;
  adminClaim: boolean;
  roleClaim?: string;
  claims: Record<string, unknown>;
}

export interface AdminAuthResult {
  authorized: boolean;
  status: 200 | 401 | 403 | 503;
  uid?: string;
  email?: string;
  emailVerified?: boolean;
  role?: StaffRole;
  permissions?: Permission[];
  isPrimarySuperAdmin?: boolean;
  error?: string;
  idToken?: string;
}

export interface StudentAuthResult {
  authorized: boolean;
  status: 200 | 401 | 403 | 503;
  uid?: string;
  email?: string;
  emailVerified: boolean;
  code?: 'UNAUTHENTICATED' | 'EMAIL_NOT_VERIFIED' | 'INVALID_TOKEN' | 'AUTH_STATUS_UNAVAILABLE' | 'STUDENT_ACCOUNT_SUSPENDED' | 'ACCOUNT_STATUS_UNAVAILABLE';
  error?: string;
  idToken?: string;
}

let cachedJwks: CachedJwks | null = null;

function base64UrlToUint8Array(b64Url: string): Uint8Array {
  const padded = b64Url.replace(/-/g, '+').replace(/_/g, '/') +
    '='.repeat((4 - (b64Url.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function decodeBase64UrlJson<T>(segment: string): T {
  const bytes = base64UrlToUint8Array(segment);
  const text = new TextDecoder().decode(bytes);
  return JSON.parse(text) as T;
}

async function fetchFirebasePublicJwks(
  fetchImpl: typeof fetch = fetch,
  forceRefresh = false
): Promise<JsonWebKeyWithKid[]> {
  const now = Date.now();
  if (!forceRefresh && cachedJwks && cachedJwks.expiresAt > now) {
    return cachedJwks.keys;
  }

  let res: Response;
  try {
    res = await fetchImpl(FIREBASE_JWK_URL, { method: 'GET' });
  } catch {
    // A Google key-service/network failure means token validity cannot be
    // determined. It must never be misreported as a revoked student session.
    throw new FirebaseSessionStatusUnavailableError();
  }
  if (!res.ok) {
    throw new FirebaseSessionStatusUnavailableError();
  }

  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = maxAgeMatch ? Math.max(60, Math.min(86400, Number(maxAgeMatch[1]))) : 3600;

  let data: { keys?: JsonWebKeyWithKid[] };
  try {
    data = await res.json() as { keys?: JsonWebKeyWithKid[] };
  } catch {
    throw new FirebaseSessionStatusUnavailableError();
  }
  if (!data || !Array.isArray(data.keys) || data.keys.length === 0) {
    throw new FirebaseSessionStatusUnavailableError();
  }

  cachedJwks = {
    keys: data.keys,
    expiresAt: now + maxAgeSec * 1000,
  };
  return data.keys;
}

/**
 * Cryptographically verifies a Firebase Auth ID Token (RS256) using Web Crypto API
 * in Edge/Node runtimes without bundling heavy firebase-admin dependencies.
 */
export async function verifyFirebaseIdToken(
  idToken: string,
  options?: {
    projectId?: string;
    nowSeconds?: number;
    fetchImpl?: typeof fetch;
    jwksOverride?: JsonWebKeyWithKid[];
    apiKey?: string;
    /** Set false only for isolated cryptographic unit tests with synthetic Firebase users. */
    checkRevoked?: boolean;
  }
): Promise<VerifiedFirebaseToken> {
  if (!idToken || typeof idToken !== 'string') {
    throw new Error('Missing authentication token.');
  }

  const parts = idToken.trim().split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed authentication token.');
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  let header: { alg?: string; kid?: string };
  let payload: Record<string, unknown>;

  try {
    header = decodeBase64UrlJson<{ alg?: string; kid?: string }>(headerB64);
    payload = decodeBase64UrlJson<Record<string, unknown>>(payloadB64);
  } catch {
    throw new Error('Invalid authentication token encoding.');
  }

  if (header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid) {
    throw new Error('Unsupported or missing token signing key.');
  }

  const projectId =
    options?.projectId ||
    readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') ||
    DEFAULT_PROJECT_ID;
  const nowSec = options?.nowSeconds ?? Math.floor(Date.now() / 1000);

  const exp = typeof payload.exp === 'number' ? payload.exp : 0;
  const iat = typeof payload.iat === 'number' ? payload.iat : 0;
  const authTime = typeof payload.auth_time === 'number' ? payload.auth_time : 0;
  const aud = typeof payload.aud === 'string' ? payload.aud : '';
  const iss = typeof payload.iss === 'string' ? payload.iss : '';
  const sub = typeof payload.sub === 'string' ? payload.sub : '';

  if (!Number.isSafeInteger(exp) || !Number.isSafeInteger(iat) || !Number.isSafeInteger(authTime) || iat <= 0 || authTime <= 0) {
    throw new Error('Authentication token timestamps are invalid.');
  }
  if (exp <= nowSec) {
    throw new Error('Authentication session has expired. Please sign in again.');
  }
  if (iat > nowSec + 300 || authTime > nowSec + 300) {
    throw new Error('Authentication token timestamp is invalid.');
  }
  if (aud !== projectId) {
    throw new Error('Authentication token audience mismatch.');
  }
  if (iss !== `https://securetoken.google.com/${projectId}`) {
    throw new Error('Authentication token issuer mismatch.');
  }
  if (!sub || sub.length > 128) {
    throw new Error('Authentication token subject is missing.');
  }

  const fetchImpl = options?.fetchImpl ?? fetch;
  let keys = options?.jwksOverride ?? (await fetchFirebasePublicJwks(fetchImpl));
  let matchingKey = keys.find((k) => k.kid === header.kid);
  if (!matchingKey && !options?.jwksOverride) {
    keys = await fetchFirebasePublicJwks(fetchImpl, true);
    matchingKey = keys.find((k) => k.kid === header.kid);
  }

  if (!matchingKey) {
    throw new Error('Authentication token signing key not recognized.');
  }

  const cryptoKey = await crypto.subtle.importKey(
    'jwk',
    matchingKey,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );

  const signedBytes = new TextEncoder().encode(`${headerB64}.${payloadB64}`);
  const signatureBytes = base64UrlToUint8Array(signatureB64);

  const validSig = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    cryptoKey,
    signatureBytes.buffer as ArrayBuffer,
    signedBytes.buffer as ArrayBuffer
  );

  if (!validSig) {
    throw new Error('Authentication token signature verification failed.');
  }

  if (options?.checkRevoked !== false) {
    await verifyFirebaseSessionNotRevoked(idToken, sub, authTime, {
      apiKey: options?.apiKey,
      fetchImpl,
    });
  }

  return {
    uid: sub,
    email: typeof payload.email === 'string' ? payload.email : undefined,
    emailVerified: payload.email_verified === true,
    adminClaim: payload.admin === true,
    roleClaim: typeof payload.role === 'string' ? payload.role : undefined,
    claims: payload,
  };
}

/**
 * Extracts and verifies an administrator session from a Request's Authorization Bearer header.
 * Delegates to `requirePermission(headers, 'dashboard.view')` so Developers and revoked staff
 * are excluded and all legacy admin fallbacks remain backward-compatible.
 */
export async function verifyAdminRequest(
  headers: Headers,
  options?: {
    projectId?: string;
    adminUidsEnv?: string;
    adminEmailsEnv?: string;
    fetchImpl?: typeof fetch;
    verifyTokenOverride?: (token: string) => Promise<VerifiedFirebaseToken>;
  }
): Promise<AdminAuthResult> {
  const res = await requirePermission(headers, 'dashboard.view', options);
  if (!res.authorized) {
    return {
      authorized: false,
      status: res.status,
      error: res.error || 'Forbidden: Administrator privileges are required.',
    };
  }
  return {
    authorized: true,
    status: 200,
    uid: res.uid,
    email: res.email,
    role: res.role,
    permissions: res.permissions,
    isPrimarySuperAdmin: res.isPrimarySuperAdmin,
    idToken: res.idToken,
  };
}

export interface StudentAccountAccessResult {
  authorized: boolean;
  status: 200 | 403 | 503;
  studentKey?: string;
  code?: 'STUDENT_ACCOUNT_SUSPENDED' | 'ACCOUNT_STATUS_UNAVAILABLE';
  error?: string;
}

/**
 * Applies the server-controlled student access state to every authenticated
 * student API. A missing analytics row is a new/untouched account and remains
 * active; an unavailable database or unknown status fails closed.
 */
export async function verifyActiveStudentAccount(
  uid: string,
  headers: Headers,
  requestUrl?: string
): Promise<StudentAccountAccessResult> {
  try {
    const studentKey = await deriveStudentKey(uid, headers, requestUrl);
    const db = getAnalyticsDb();
    if (!db) {
      return {
        authorized: false,
        status: 503,
        code: 'ACCOUNT_STATUS_UNAVAILABLE',
        error: 'Student account status could not be confirmed. Please retry shortly.',
      };
    }

    const row = await db
      .prepare('SELECT account_status, deleted_at FROM analytics_users WHERE student_key = ?1 LIMIT 1')
      .bind(studentKey)
      .first<{ account_status?: string | null; deleted_at?: string | null }>();

    // Missing analytics rows belong to new/untouched accounts. Existing rows
    // must have a recognised active state; soft deletion always blocks access.
    if (row) {
      if (row.deleted_at !== null && row.deleted_at !== undefined) {
        return {
          authorized: false,
          status: 403,
          studentKey,
          code: 'STUDENT_ACCOUNT_SUSPENDED',
          error: 'Access to this retired student account has been suspended. Contact NEB Notes Nepal support for assistance.',
        };
      }
      if (typeof row.account_status !== 'string' || !row.account_status.trim()) {
        return {
          authorized: false,
          status: 503,
          code: 'ACCOUNT_STATUS_UNAVAILABLE',
          error: 'Student account status is invalid and access cannot be confirmed.',
        };
      }
      if (row.account_status !== 'active') {
        if (row.account_status === 'deactivated' || row.account_status === 'deleted' || row.account_status === 'suspended') {
          return {
            authorized: false,
            status: 403,
            studentKey,
            code: 'STUDENT_ACCOUNT_SUSPENDED',
            error: 'Access to this student account has been suspended. Contact NEB Notes Nepal support for assistance.',
          };
        }
        return {
          authorized: false,
          status: 503,
          code: 'ACCOUNT_STATUS_UNAVAILABLE',
          error: 'Student account status is invalid and access cannot be confirmed. Please contact support.',
        };
      }
    }

    const authorization = headers.get('authorization') || headers.get('Authorization') || '';
    const bearerMatch = authorization.match(/^Bearer\s+([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/);
    const cookieHeader = headers.get('cookie') || '';
    const profileCookie = cookieHeader.split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(PROFILE_SESSION_COOKIE + '='));
    const cookieToken = profileCookie ? profileCookie.slice(PROFILE_SESSION_COOKIE.length + 1) : '';
    const idToken = bearerMatch?.[1] || (/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(cookieToken) ? cookieToken : '');
    if (!idToken) {
      return {
        authorized: false,
        status: 503,
        code: 'ACCOUNT_STATUS_UNAVAILABLE',
        error: 'Student account status could not be confirmed. Please sign in again.',
      };
    }

    // API calls carry the Firebase ID token in Authorization. Private profile
    // image GET/HEAD calls carry that same ID token in the HttpOnly profile
    // session cookie; both paths must use the same Firestore account check.
    const firebaseStatus = await getFirebaseStudentAccountStatus(uid, idToken);
    if (firebaseStatus === 'uninitialized') {
      // Legacy Firestore profiles may predate the accountStatus field. The
      // authoritative D1 control check above has already rejected every
      // suspended, deleted, deactivated, or malformed account row. A missing
      // D1 row follows the documented new/untouched-account policy. Do not
      // block a verified student solely because the legacy Firestore field
      // has not yet been backfilled by the primary-owner reconciliation.
      return { authorized: true, status: 200, studentKey };
    }
    if (firebaseStatus !== 'active') {
      return {
        authorized: false,
        status: 403,
        studentKey,
        code: 'STUDENT_ACCOUNT_SUSPENDED',
        error: 'Access to this student account has been suspended. Contact NEB Notes Nepal support for assistance.',
      };
    }

    return { authorized: true, status: 200, studentKey };
  } catch {
    return {
      authorized: false,
      status: 503,
      code: 'ACCOUNT_STATUS_UNAVAILABLE',
      error: 'Student account status could not be confirmed. Please retry shortly.',
    };
  }
}

/**
 * Extracts and cryptographically verifies a student's Firebase Auth ID token
 * and confirms email_verified === true before granting access to protected Bachelor's content.
 */
export async function verifyVerifiedStudentRequest(
  headers: Headers,
  options?: {
    projectId?: string;
    fetchImpl?: typeof fetch;
    apiKey?: string;
    checkRevoked?: boolean;
    verifyTokenOverride?: (token: string) => Promise<VerifiedFirebaseToken>;
    requestUrl?: string;
  }
): Promise<StudentAuthResult> {
  const authHeader = headers.get('authorization') || headers.get('Authorization') || '';
  const match = authHeader.match(/^Bearer\s+([A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+)$/);
  if (!match) {
    return {
      authorized: false,
      status: 401,
      emailVerified: false,
      code: 'UNAUTHENTICATED',
      error: 'Authentication required. Please sign in to access this unit.',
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
          apiKey: options?.apiKey,
          checkRevoked: options?.checkRevoked,
        });
  } catch (err: unknown) {
    if (err instanceof FirebaseSessionStatusUnavailableError) {
      return {
        authorized: false,
        status: 503,
        emailVerified: false,
        code: 'AUTH_STATUS_UNAVAILABLE',
        error: 'Sign-in validation is temporarily unavailable. Please retry.',
      };
    }
    return {
      authorized: false,
      status: 401,
      emailVerified: false,
      code: 'INVALID_TOKEN',
      error: 'Your authentication session is invalid, expired, or revoked. Please sign in again.',
    };
  }

  if (!verified.emailVerified) {
    return {
      authorized: false,
      status: 403,
      uid: verified.uid,
      email: verified.email,
      emailVerified: false,
      code: 'EMAIL_NOT_VERIFIED',
      error: 'Email verification is required to unlock Unit 2 and subsequent units.',
      idToken,
    };
  }

  const accountAccess = await verifyActiveStudentAccount(verified.uid, headers, options?.requestUrl);
  if (!accountAccess.authorized) {
    return {
      authorized: false,
      status: accountAccess.status,
      uid: verified.uid,
      email: verified.email,
      emailVerified: true,
      code: accountAccess.code,
      error: accountAccess.error,
      idToken,
    };
  }

  return {
    authorized: true,
    status: 200,
    uid: verified.uid,
    email: verified.email,
    emailVerified: true,
    idToken,
  };
}
