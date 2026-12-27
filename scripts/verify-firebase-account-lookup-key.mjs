import assert from 'node:assert/strict';
import fs from 'node:fs';

const config = fs.readFileSync('web/wrangler.worker.toml', 'utf8');
let inProductionVars = false;
let apiKey: string | undefined;

for (const line of config.split(/\r?\n/)) {
  const trimmed = line.trim();
  if (trimmed.startsWith('[')) {
    inProductionVars = trimmed === '[vars]';
    continue;
  }
  if (!inProductionVars) continue;
  const match = trimmed.match(/^NEXT_PUBLIC_FIREBASE_API_KEY\s*=\s*"([^"]+)"\s*$/);
  if (match) {
    apiKey = match[1].trim();
    break;
  }
}

assert.ok(
  apiKey && apiKey.length >= 30,
  'Production Worker config must provide the public Firebase Web API key.',
);

const endpoint = 'https://identitytoolkit.googleapis.com/v1/accounts:lookup?key='
  + encodeURIComponent(apiKey);

let response;
let body;
try {
  response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Deliberately invalid synthetic token. This verifies API-key access only;
    // it does not authenticate, enumerate, or access any real user account.
    body: JSON.stringify({ idToken: 'invalid.synthetic.firebase.token' }),
    signal: AbortSignal.timeout(15000),
  });
  body = await response.json().catch(() => null);
} catch {
  throw new Error('Firebase Identity Toolkit account-lookup endpoint could not be reached from CI.');
}

const firebaseError = body?.error;
const errorCode = typeof firebaseError?.message === 'string' ? firebaseError.message : '';
const statusCode = typeof firebaseError?.status === 'string' ? firebaseError.status : '';

if (errorCode.includes('INVALID_ID_TOKEN')) {
  console.log('PASS: production Firebase Web API key can reach Identity Toolkit accounts:lookup.');
} else {
  const diagnostic = [
    `HTTP ${response.status}`,
    errorCode ? `Firebase error ${errorCode}` : '',
    statusCode ? `status ${statusCode}` : '',
  ].filter(Boolean).join('; ');
  throw new Error(
    `Production Firebase account-lookup API key is not accepted by Identity Toolkit (${diagnostic}). `
    + 'Check the Firebase key API restrictions and Worker environment configuration.'
  );
}
