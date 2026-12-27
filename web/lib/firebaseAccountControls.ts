import { readEnvVar } from './edgeEnv';
import { deriveStudentKey } from './analytics/pseudonym';

export type FirebaseStudentAccountStatus = 'active' | 'deactivated' | 'suspended' | 'deleted';

type FirestoreDocument = {
  name?: string;
  fields?: Record<string, { stringValue?: string; booleanValue?: boolean; integerValue?: string }>;
};

const DEFAULT_FIREBASE_PROJECT_ID = 'nebnotes-nepal';
const MAX_USER_DOCUMENT_PAGES = 100;

function getFirestoreDocumentsUrl(): string {
  const projectId = readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') || DEFAULT_FIREBASE_PROJECT_ID;
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents`;
}

function bearerHeaders(idToken: string): HeadersInit {
  if (!idToken || idToken.length > 16_384) {
    throw new Error('A verified Firebase ID token is required for account-control access.');
  }
  return {
    Authorization: `Bearer ${idToken}`,
    'Content-Type': 'application/json',
  };
}

function parseStatus(document: FirestoreDocument): FirebaseStudentAccountStatus {
  const raw = document.fields?.accountStatus?.stringValue;
  // Existing profiles predate the account-control field and remain active until
  // an owner explicitly changes their status through the Admin portal.
  if (raw === undefined) return 'active';
  if (raw === 'active' || raw === 'deactivated' || raw === 'suspended' || raw === 'deleted') {
    return raw;
  }
  throw new Error('Firebase student account-control status is malformed.');
}

/**
 * Reads the status field stored on the student's existing Firestore profile.
 * The ID token is already cryptographically verified by the caller; Firestore
 * rules independently restrict this read to that same student's own document.
 */
export async function getFirebaseStudentAccountStatus(
  uid: string,
  idToken: string,
  fetchImpl: typeof fetch = fetch
): Promise<FirebaseStudentAccountStatus> {
  const documentUrl = `${getFirestoreDocumentsUrl()}/users/${encodeURIComponent(uid)}`;
  let response: Response;
  try {
    response = await fetchImpl(documentUrl, {
      method: 'GET',
      headers: bearerHeaders(idToken),
      cache: 'no-store',
    });
  } catch {
    throw new Error('Firebase student account status could not be reached.');
  }

  if (response.status === 404) return 'active';
  if (!response.ok) throw new Error('Firebase student account status could not be confirmed.');

  const document = await response.json().catch(() => null) as FirestoreDocument | null;
  if (
    !document
    || typeof document !== 'object'
    || Array.isArray(document)
    || typeof document.name !== 'string'
    || !document.name.endsWith(`/users/${uid}`)
  ) {
    throw new Error('Firebase student account-control document is invalid.');
  }
  return parseStatus(document);
}

/**
 * Updates only the account-control fields on an existing profile document.
 * Firestore rules allow this operation only for the immutable primary owner.
 */
export async function setFirebaseStudentAccountStatus(
  uid: string,
  status: FirebaseStudentAccountStatus,
  idToken: string,
  updatedAt: string,
  fetchImpl: typeof fetch = fetch
): Promise<void> {
  const url = new URL(`${getFirestoreDocumentsUrl()}/users/${encodeURIComponent(uid)}`);
  url.searchParams.append('updateMask.fieldPaths', 'accountStatus');
  url.searchParams.append('updateMask.fieldPaths', 'accountStatusUpdatedAt');

  let response: Response;
  try {
    response = await fetchImpl(url.toString(), {
      method: 'PATCH',
      headers: bearerHeaders(idToken),
      body: JSON.stringify({
        fields: {
          accountStatus: { stringValue: status },
          accountStatusUpdatedAt: { stringValue: updatedAt },
        },
      }),
    });
  } catch {
    throw new Error('Firebase student access control could not be updated.');
  }
  if (!response.ok) {
    throw new Error('Firebase student access control could not be updated. The operation was not confirmed.');
  }
}

/**
 * Resolves the immutable Firebase UID for a pseudonymous analytics student key.
 * This is used only by the primary-owner Admin API; users collection listing is
 * separately restricted to the primary administrator by Firestore rules.
 */
export async function listFirebaseStudentUidMap(
  idToken: string,
  headers: Headers,
  requestUrl: string,
  fetchImpl: typeof fetch = fetch
): Promise<Map<string, string>> {
  const collectionUrl = `${getFirestoreDocumentsUrl()}/users`;
  let pageToken: string | undefined;
  const matches = new Map<string, string>();

  for (let page = 0; page < MAX_USER_DOCUMENT_PAGES; page += 1) {
    const url = new URL(collectionUrl);
    url.searchParams.set('pageSize', '100');
    if (pageToken) url.searchParams.set('pageToken', pageToken);

    let response: Response;
    try {
      response = await fetchImpl(url.toString(), {
        method: 'GET',
        headers: bearerHeaders(idToken),
        cache: 'no-store',
      });
    } catch {
      throw new Error('Firebase student directory could not be reached.');
    }
    if (!response.ok) throw new Error('Firebase student directory could not be verified.');

    const pageData = await response.json().catch(() => null) as {
      documents?: FirestoreDocument[];
      nextPageToken?: string;
    } | null;
    if (!pageData || !Array.isArray(pageData.documents)) {
      throw new Error('Firebase student directory response is invalid.');
    }

    for (const document of pageData.documents) {
      const fullName = typeof document.name === 'string' ? document.name : '';
      const uid = fullName.split('/').pop() || '';
      if (!uid || uid.length > 128) continue;
      const derivedKey = await deriveStudentKey(uid, headers, requestUrl);
      const existingUid = matches.get(derivedKey);
      if (existingUid && existingUid !== uid) {
        throw new Error('Multiple Firebase identities match one student analytics record.');
      }
      matches.set(derivedKey, uid);
    }

    pageToken = typeof pageData.nextPageToken === 'string' && pageData.nextPageToken
      ? pageData.nextPageToken
      : undefined;
    if (!pageToken) return matches;
  }

  if (pageToken) {
    throw new Error('Firebase student directory exceeds the safe account-resolution limit.');
  }
  return matches;
}

export async function findFirebaseUidForStudentKey(
  studentKey: string,
  idToken: string,
  headers: Headers,
  requestUrl: string,
  fetchImpl: typeof fetch = fetch
): Promise<string | null> {
  const matches = await listFirebaseStudentUidMap(idToken, headers, requestUrl, fetchImpl);
  return matches.get(studentKey) || null;
}
