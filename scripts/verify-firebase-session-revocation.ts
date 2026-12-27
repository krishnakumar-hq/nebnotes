import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  FirebaseSessionStatusUnavailableError,
  classifyFirebaseTokenFailure,
  resolveFirebaseApiKey,
  verifyFirebaseIdToken,
  verifyVerifiedStudentRequest,
} from '../web/lib/firebaseServerAuth';

function toBase64Url(input: Buffer | Uint8Array | string): string {
  const bytes = typeof input === 'string' ? Buffer.from(input, 'utf8') : Buffer.from(input);
  return bytes.toString('base64url');
}

async function createSignedToken(
  privateKey: CryptoKey,
  kid: string,
  claims: Record<string, unknown>,
): Promise<string> {
  const header = toBase64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT', kid }));
  const payload = toBase64Url(JSON.stringify(claims));
  const signingInput = new TextEncoder().encode(header + '.' + payload);
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, signingInput);
  return header + '.' + payload + '.' + toBase64Url(new Uint8Array(signature));
}

async function run() {
  assert.equal(resolveFirebaseApiKey({
    runtimeApiKey: '',
    buildTimeApiKey: 'build-time-firebase-key',
  }), 'build-time-firebase-key', 'server verification must fall back to the build-time public Firebase API key');
  assert.equal(resolveFirebaseApiKey({
    runtimeApiKey: '',
    buildTimeApiKey: '',
  }), undefined, 'revocation verification must still fail closed when no key is configured');
  assert.equal(resolveFirebaseApiKey({
    apiKey: 'explicit-key',
    runtimeApiKey: 'runtime-key',
    buildTimeApiKey: 'build-key',
  }), 'explicit-key', 'explicitly injected test/runtime keys take precedence');

  assert.equal(classifyFirebaseTokenFailure(new Error('Authentication token audience mismatch.')), 'PROJECT_CONFIGURATION_MISMATCH');
  assert.equal(classifyFirebaseTokenFailure(new Error('Authentication session has expired.')), 'TOKEN_EXPIRED');
  assert.equal(classifyFirebaseTokenFailure(new Error('Firebase session is invalid or has been revoked.')), 'TOKEN_REVOKED_OR_DISABLED');
  assert.equal(classifyFirebaseTokenFailure(new Error('Firebase lookup did not return exactly one Firebase account; session is invalid or revoked.')), 'FIREBASE_ACCOUNT_NOT_FOUND');
  assert.equal(classifyFirebaseTokenFailure(new Error('Firebase account UID does not match the token subject; session is invalid or revoked.')), 'FIREBASE_ACCOUNT_UID_MISMATCH');
  assert.equal(classifyFirebaseTokenFailure(new Error('Firebase account is disabled; its session is revoked.')), 'FIREBASE_ACCOUNT_DISABLED');
  assert.equal(classifyFirebaseTokenFailure(new Error('Firebase account disabled status is malformed; session cannot be confirmed as unrevoked.')), 'FIREBASE_ACCOUNT_STATUS_UNKNOWN');
  assert.equal(classifyFirebaseTokenFailure(new Error('Firebase account revocation boundary is missing; session cannot be confirmed as unrevoked.')), 'FIREBASE_REVOCATION_TIMESTAMP_MISSING');
  assert.equal(classifyFirebaseTokenFailure(new Error('Firebase account revocation boundary is invalid; session cannot be confirmed as unrevoked.')), 'FIREBASE_REVOCATION_TIMESTAMP_INVALID');
  assert.equal(classifyFirebaseTokenFailure(new Error('Firebase token predates the Firebase revocation boundary; session has been revoked.')), 'TOKEN_REVOKED_BEFORE_LAST_SIGN_IN');
  assert.equal(classifyFirebaseTokenFailure(new Error('Authentication token signature verification failed.')), 'SIGNING_KEY_VALIDATION_FAILED');
  assert.equal(classifyFirebaseTokenFailure(new Error('Authentication token timestamps are invalid.')), 'TOKEN_CLAIMS_INVALID');
  assert.equal(classifyFirebaseTokenFailure(new Error('unexpected verification failure')), 'TOKEN_VALIDATION_FAILED');

  const nextConfigSource = fs.readFileSync('web/next.config.js', 'utf8');
  assert.match(nextConfigSource, /vars\[key\] = val;/,
    'Next.js must inline Firebase client values from the selected Wrangler environment');
  assert.doesNotMatch(nextConfigSource, /vars\[key\] = .*process\.env\[key\]/,
    'stale build/dashboard variables must not override Worker Firebase project values');

  const wranglerConfig = fs.readFileSync('web/wrangler.worker.toml', 'utf8');
  const configuredFirebaseKeys = [...wranglerConfig.matchAll(/NEXT_PUBLIC_FIREBASE_API_KEY\s*=\s*"([^"]+)"/g)]
    .map((match) => match[1]);
  assert.equal(configuredFirebaseKeys.length, 3, 'production, preview and named preview Firebase API key entries must exist');
  assert.equal(new Set(configuredFirebaseKeys).size, 1, 'all Worker environments must use the same Firebase project API key');

  const projectId = 'nebnotes-nepal';
  const uid = 'revocation-test-user';
  const kid = 'revocation-test-key';
  const now = Math.floor(Date.now() / 1000);
  const authTime = now - 120;
  const pair = await crypto.subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
    true,
    ['sign', 'verify'],
  );
  const publicJwk = await crypto.subtle.exportKey('jwk', pair.publicKey) as JsonWebKey & { kid?: string };
  publicJwk.kid = kid;
  const token = await createSignedToken(pair.privateKey, kid, {
    iss: 'https://securetoken.google.com/' + projectId,
    aud: projectId,
    sub: uid,
    email: 'revocation-test@example.com',
    email_verified: true,
    iat: now - 60,
    auth_time: authTime,
    exp: now + 3600,
  });

  const options = {
    projectId,
    apiKey: 'test-api-key',
    jwksOverride: [publicJwk],
  };
  const lookup = (record: Record<string, unknown>, status = 200) => (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    assert.equal(url.origin, 'https://identitytoolkit.googleapis.com');
    assert.equal(url.pathname, '/v1/accounts:lookup');
    assert.equal(url.searchParams.get('key'), 'test-api-key');
    assert.equal(init?.method, 'POST');
    assert.equal(new Headers(init?.headers).get('content-type'), 'application/json');
    assert.deepEqual(JSON.parse(String(init?.body)), { idToken: token });
    return new Response(JSON.stringify(record), { status, headers: { 'content-type': 'application/json' } });
  }) as typeof fetch;

  const healthy = await verifyFirebaseIdToken(token, {
    ...options,
    fetchImpl: lookup({ users: [{ localId: uid, validSince: String(authTime - 1), disabled: false }] }),
  });
  assert.equal(healthy.uid, uid);

  // Match Firebase Admin SDK defaults: omitted disabled means enabled, and an
  // omitted validSince means Firebase has no recorded revocation boundary.
  const enabledWithoutDisabledField = await verifyFirebaseIdToken(token, {
    ...options,
    fetchImpl: lookup({ users: [{ localId: uid, validSince: String(authTime - 1) }] }),
  });
  assert.equal(enabledWithoutDisabledField.uid, uid);

  const accountWithoutRevocationBoundary = await verifyFirebaseIdToken(token, {
    ...options,
    fetchImpl: lookup({ users: [{ localId: uid, disabled: false }] }),
  });
  assert.equal(accountWithoutRevocationBoundary.uid, uid);

  const accountWithBothOptionalFieldsOmitted = await verifyFirebaseIdToken(token, {
    ...options,
    fetchImpl: lookup({ users: [{ localId: uid }] }),
  });
  assert.equal(accountWithBothOptionalFieldsOmitted.uid, uid);

  await assert.rejects(
    () => verifyFirebaseIdToken(token, {
      ...options,
      fetchImpl: lookup({ users: [{ localId: uid, validSince: String(authTime - 1), disabled: null }] }),
    }),
    /disabled status is malformed/i,
  );

  // Firebase's validSince timestamp is the boundary before which tokens are revoked.
  const boundary = await verifyFirebaseIdToken(token, {
    ...options,
    fetchImpl: lookup({ users: [{ localId: uid, validSince: String(authTime), disabled: false }] }),
  });
  assert.equal(boundary.uid, uid);

  const neverRevoked = await verifyFirebaseIdToken(token, {
    ...options,
    fetchImpl: lookup({ users: [{ localId: uid, validSince: '0', disabled: false }] }),
  });
  assert.equal(neverRevoked.uid, uid, 'a zero validSince boundary still permits tokens issued after the Unix epoch');

  await assert.rejects(
    () => verifyFirebaseIdToken(token, {
      ...options,
      fetchImpl: lookup({ users: [{ localId: uid, validSince: String(authTime + 1), disabled: false }] }),
    }),
    /revoked/i,
  );

  await assert.rejects(
    () => verifyFirebaseIdToken(token, {
      ...options,
      fetchImpl: lookup({ users: [{ localId: uid, validSince: String(authTime - 1), disabled: true }] }),
    }),
    /revoked/i,
  );

  await assert.rejects(
    () => verifyFirebaseIdToken(token, {
      ...options,
      fetchImpl: lookup({ users: [{ localId: 'different-user', validSince: String(authTime - 1), disabled: false }] }),
    }),
    /revoked/i,
  );

  for (const malformed of [
    { users: [] },
    { users: [{ localId: uid, validSince: '', disabled: false }] },
    { users: [{ localId: uid, validSince: 'not-a-timestamp', disabled: false }] },
    { users: [{ localId: uid, validSince: String(authTime - 1) }] },
    { users: [
      { localId: uid, validSince: String(authTime - 1), disabled: false },
      { localId: uid, validSince: String(authTime - 1), disabled: false },
    ] },
  ]) {
    await assert.rejects(
      () => verifyFirebaseIdToken(token, { ...options, fetchImpl: lookup(malformed) }),
      /revoked/i,
    );
  }

  await assert.rejects(
    () => verifyFirebaseIdToken(token, { ...options, fetchImpl: lookup({}, 503) }),
    /unavailable/i,
  );

  await assert.rejects(
    () => verifyFirebaseIdToken(token, {
      ...options,
      fetchImpl: (async () => { throw new Error('upstream network details must not leak'); }) as typeof fetch,
    }),
    /unavailable/i,
  );

  const unavailableResponse = await verifyVerifiedStudentRequest(
    new Headers({ Authorization: 'Bearer ' + token }),
    {
      projectId,
      verifyTokenOverride: async () => { throw new FirebaseSessionStatusUnavailableError(); },
    },
  );
  assert.equal(unavailableResponse.authorized, false);
  assert.equal(unavailableResponse.status, 503);
  assert.equal(unavailableResponse.code, 'AUTH_STATUS_UNAVAILABLE');

  const previousApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  delete process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  try {
    await assert.rejects(
      () => verifyFirebaseIdToken(token, {
        projectId,
        jwksOverride: [publicJwk],
        fetchImpl: lookup({ users: [{ localId: uid, validSince: String(authTime - 1), disabled: false }] }),
      }),
      /unavailable/i,
    );
  } finally {
    if (previousApiKey === undefined) delete process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    else process.env.NEXT_PUBLIC_FIREBASE_API_KEY = previousApiKey;
  }

  console.log('Firebase session revocation tests passed: active, boundary, revoked, disabled, wrong UID, malformed account state, upstream failure, and missing API key.');
}

run().catch((error) => {
  console.error('FIREBASE SESSION REVOCATION TEST FAILED:', error);
  process.exit(1);
});
