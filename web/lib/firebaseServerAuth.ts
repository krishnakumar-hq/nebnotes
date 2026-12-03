import { readEnvVar } from './edgeEnv';

const FIREBASE_JWK_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const DEFAULT_PROJECT_ID = 'nebnotes-nepal';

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
  status: 200 | 401 | 403;
  uid?: string;
  email?: string;
  error?: string;
  idToken?: string;
}

export interface StudentAuthResult {
  authorized: boolean;
  status: 200 | 401 | 403;
  uid?: string;
  email?: string;
  emailVerified: boolean;
  code?: 'UNAUTHENTICATED' | 'EMAIL_NOT_VERIFIED' | 'INVALID_TOKEN';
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

  const res = await fetchImpl(FIREBASE_JWK_URL, { method: 'GET' });
  if (!res.ok) {
    throw new Error(`Unable to fetch Google public keys (HTTP ${res.status})`);
  }

  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = maxAgeMatch ? Math.max(60, Math.min(86400, Number(maxAgeMatch[1]))) : 3600;

  const data = (await res.json()) as { keys?: JsonWebKeyWithKid[] };
  if (!data || !Array.isArray(data.keys) || data.keys.length === 0) {
    throw new Error('Invalid JWK set returned by Google');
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
 * Fetches the verified user's authoritative role from Firestore REST API using their verified token.
 * Because firestore.rules forbids users from writing role='admin', this value is server-controlled.
 */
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

/**
 * Extracts and verifies an administrator session from a Request's Authorization Bearer header.
 * Never trusts client-supplied role/isAdmin body fields, cookies, or localStorage.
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
  const authHeader = headers.get('authorization') || headers.get('Authorization') || '';
  const match = authHeader.match(/^Bearer\s+([A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+)$/);
  if (!match) {
    return {
      authorized: false,
      status: 401,
      error: 'Authentication required. Please sign in with an administrator account.',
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
      : await verifyFirebaseIdToken(idToken, { projectId, fetchImpl });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Invalid authentication session.';
    return {
      authorized: false,
      status: 401,
      error: msg,
    };
  }

  if (!verified.emailVerified) {
    return {
      authorized: false,
      status: 403,
      error: 'Verified email address is required for administrator access.',
    };
  }

  // 1. Check Firebase Custom Claims (signed inside JWT by Firebase Admin SDK)
  if (verified.adminClaim || verified.roleClaim === 'admin') {
    return {
      authorized: true,
      status: 200,
      uid: verified.uid,
      email: verified.email,
      idToken,
    };
  }

  // 2. Check server-side environment allowlists (ADMIN_UIDS / ADMIN_EMAILS)
  const adminUidsRaw = options?.adminUidsEnv ?? readEnvVar('ADMIN_UIDS') ?? '';
  const allowedUids = adminUidsRaw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (allowedUids.includes(verified.uid)) {
    return {
      authorized: true,
      status: 200,
      uid: verified.uid,
      email: verified.email,
      idToken,
    };
  }

  const adminEmailsRaw = options?.adminEmailsEnv ?? readEnvVar('ADMIN_EMAILS') ?? '';
  const allowedEmails = adminEmailsRaw
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (verified.email && allowedEmails.includes(verified.email.toLowerCase())) {
    return {
      authorized: true,
      status: 200,
      uid: verified.uid,
      email: verified.email,
      idToken,
    };
  }

  // 3. Check locked Firestore users/{uid}.role field (cannot be self-written by students)
  try {
    const role = await fetchAuthoritativeFirestoreRole(
      verified.uid,
      idToken,
      projectId,
      fetchImpl
    );
    if (role === 'admin') {
      return {
        authorized: true,
        status: 200,
        uid: verified.uid,
        email: verified.email,
        idToken,
      };
    }
  } catch {
    // Fall through to 403 deny
  }

  return {
    authorized: false,
    status: 403,
    error: 'Forbidden: Administrator privileges are required.',
  };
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
    verifyTokenOverride?: (token: string) => Promise<VerifiedFirebaseToken>;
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
      : await verifyFirebaseIdToken(idToken, { projectId, fetchImpl });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Invalid authentication session.';
    return {
      authorized: false,
      status: 401,
      emailVerified: false,
      code: 'INVALID_TOKEN',
      error: msg,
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

  return {
    authorized: true,
    status: 200,
    uid: verified.uid,
    email: verified.email,
    emailVerified: true,
    idToken,
  };
}
