import { readEnvVar } from './edgeEnv';
import { deriveStudentKey } from './analytics/pseudonym';

export type FirebaseStudentAccountStatus = 'active' | 'deactivated' | 'suspended' | 'deleted';
export type FirebaseStudentAccountState = FirebaseStudentAccountStatus | 'uninitialized';

type FirestoreDocument = {
  name?: string;
  fields?: Record<string, { stringValue?: string; booleanValue?: boolean; integerValue?: string }>;
};

export interface FirebaseStudentAccount {
  uid: string;
  status: FirebaseStudentAccountState;
  /** True when the document path is authoritative but the legacy profile lacks its stored uid field. */
  uidBackfillRequired: boolean;
}

export class FirebaseStudentUidConflictError extends Error {
  readonly studentKey: string;
  readonly documentPathUid: string;
  readonly storedUid: string;

  constructor(studentKey: string, documentPathUid: string, storedUid: string) {
    super('Firebase student profile UID does not match its document path; account status writes were blocked.');
    this.name = 'FirebaseStudentUidConflictError';
    this.studentKey = studentKey;
    this.documentPathUid = documentPathUid;
    this.storedUid = storedUid;
  }
}

export function needsFirebaseStudentAccountControlWrite(
  account: FirebaseStudentAccount,
  effectiveStatus: FirebaseStudentAccountStatus
): boolean {
  return account.status !== effectiveStatus || account.uidBackfillRequired;
}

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

function parseStatus(document: FirestoreDocument): FirebaseStudentAccountState {
  if (!document.fields || !Object.prototype.hasOwnProperty.call(document.fields, 'accountStatus')) {
    return 'uninitialized';
  }
  const raw = document.fields.accountStatus?.stringValue;
  if (raw === 'active' || raw === 'deactivated' || raw === 'suspended' || raw === 'deleted') {
    return raw;
  }
  throw new Error('Firebase student account-control status is malformed.');
}

function documentUid(document: FirestoreDocument): string | null {
  const fullName = typeof document.name === 'string' ? document.name : '';
  const marker = '/documents/users/';
  const index = fullName.lastIndexOf(marker);
  if (index < 0) return null;
  const pathSuffix = fullName.slice(index + marker.length);
  if (!pathSuffix || pathSuffix.includes('/')) return null;
  if (pathSuffix.length > 128) return null;
  return pathSuffix;
}

/**
 * Reads the account status on the authenticated user's own Firestore profile.
 * Missing documents/fields are uninitialized, never implicitly active.
 */
export async function getFirebaseStudentAccountControl(
  uid: string,
  idToken: string,
  fetchImpl: typeof fetch = fetch
): Promise<FirebaseStudentAccount> {
  const documentUrl = `${getFirestoreDocumentsUrl()}/users/${encodeURIComponent(uid)}`;
  let response: Response;
  try {
    response = await fetchImpl(documentUrl, {
      method: 'GET',
      headers: bearerHeaders(idToken),
      cache: 'no-store',
    });
  } catch {
    throw new Error('Firebase student account status request could not reach Firestore.');
  }

  if (response.status === 404) return { uid, status: 'uninitialized', uidBackfillRequired: false };
  if (!response.ok) throw new Error(`Firebase student account status request failed with HTTP ${response.status}.`);

  const document = await response.json().catch(() => null) as FirestoreDocument | null;
  if (!document || typeof document !== 'object' || Array.isArray(document) || documentUid(document) !== uid) {
    throw new Error('Firebase student account-control document is invalid.');
  }
  const hasStoredUid = Object.prototype.hasOwnProperty.call(document.fields ?? {}, 'uid');
  const storedUid = document.fields?.uid;
  if (hasStoredUid && (!storedUid || typeof storedUid.stringValue !== 'string' || !storedUid.stringValue.trim())) {
    throw new Error('Firebase student profile UID field is malformed; account status writes were blocked.');
  }
  if (hasStoredUid && storedUid?.stringValue !== uid) {
    throw new FirebaseStudentUidConflictError('', uid, storedUid?.stringValue || '');
  }
  return { uid, status: parseStatus(document), uidBackfillRequired: !hasStoredUid };
}

export async function getFirebaseStudentAccountStatus(
  uid: string,
  idToken: string,
  fetchImpl: typeof fetch = fetch
): Promise<FirebaseStudentAccountState> {
  return (await getFirebaseStudentAccountControl(uid, idToken, fetchImpl)).status;
}

/**
 * Updates only account-control fields on an existing profile document.
 * Firestore rules permit this mutation only to the immutable primary owner.
 */
export async function setFirebaseStudentAccountStatus(
  uid: string,
  status: FirebaseStudentAccountStatus,
  idToken: string,
  updatedAt: string,
  fetchImpl: typeof fetch = fetch
): Promise<void> {
  const url = new URL(`${getFirestoreDocumentsUrl()}/users/${encodeURIComponent(uid)}`);
  url.searchParams.append('updateMask.fieldPaths', 'uid');
  url.searchParams.append('updateMask.fieldPaths', 'accountStatus');
  url.searchParams.append('updateMask.fieldPaths', 'accountStatusUpdatedAt');

  let response: Response;
  try {
    response = await fetchImpl(url.toString(), {
      method: 'PATCH',
      headers: bearerHeaders(idToken),
      body: JSON.stringify({
        fields: {
          // Firestore rules allow the immutable owner to backfill uid only when
          // a legacy profile document does not already contain that field.
          uid: { stringValue: uid },
          accountStatus: { stringValue: status },
          accountStatusUpdatedAt: { stringValue: updatedAt },
        },
      }),
    });
  } catch {
    throw new Error('Firebase student access control update could not reach Firestore.');
  }
  if (!response.ok) {
    throw new Error(`Firebase student access control update failed with HTTP ${response.status}. The operation was not confirmed.`);
  }
}

/**
 * Lists profile documents through the primary-owner Firestore rule and derives
 * the same pseudonymous key used by the D1 student directory. The bounded scan
 * prevents unbounded memory/network work during account-state reconciliation.
 */
export async function listFirebaseStudentAccounts(
  idToken: string,
  headers: Headers,
  requestUrl: string,
  fetchImpl: typeof fetch = fetch
): Promise<Map<string, FirebaseStudentAccount>> {
  const collectionUrl = `${getFirestoreDocumentsUrl()}/users`;
  let pageToken: string | undefined;
  const matches = new Map<string, FirebaseStudentAccount>();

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
    if (!response.ok) throw new Error(`Firebase student directory request failed with HTTP ${response.status}.`);

    const pageData = await response.json().catch(() => null) as {
      documents?: FirestoreDocument[];
      nextPageToken?: string;
    } | null;
    if (!pageData || !Array.isArray(pageData.documents)) {
      throw new Error('Firebase student directory response is invalid.');
    }

    for (const document of pageData.documents) {
      const uid = documentUid(document);
      if (!uid) continue;
      const studentKey = await deriveStudentKey(uid, headers, requestUrl);
      const hasStoredUid = Object.prototype.hasOwnProperty.call(document.fields ?? {}, 'uid');
      const storedUidField = document.fields?.uid;
      if (hasStoredUid && (
        !storedUidField ||
        typeof storedUidField.stringValue !== 'string' ||
        storedUidField.stringValue.trim().length === 0
      )) {
        throw new Error('Firebase student profile UID field is malformed; account status writes were blocked.');
      }
      const storedUid = storedUidField?.stringValue;
      if (storedUid !== undefined && storedUid !== uid) {
        throw new FirebaseStudentUidConflictError(studentKey, uid, storedUid);
      }
      if (matches.has(studentKey)) {
        throw new Error('Multiple Firebase identities match one student analytics record.');
      }
      matches.set(studentKey, {
        uid,
        status: parseStatus(document),
        uidBackfillRequired: !hasStoredUid,
      });
    }

    pageToken = typeof pageData.nextPageToken === 'string' && pageData.nextPageToken
      ? pageData.nextPageToken
      : undefined;
    if (!pageToken) return matches;
  }

  if (pageToken) {
    throw new Error('Firebase student directory exceeds the safe reconciliation limit.');
  }
  return matches;
}

export async function listFirebaseStudentUidMap(
  idToken: string,
  headers: Headers,
  requestUrl: string,
  fetchImpl: typeof fetch = fetch
): Promise<Map<string, string>> {
  const accounts = await listFirebaseStudentAccounts(idToken, headers, requestUrl, fetchImpl);
  return new Map(Array.from(accounts, ([studentKey, account]) => [studentKey, account.uid]));
}

export async function findFirebaseUidForStudentKey(
  studentKey: string,
  idToken: string,
  headers: Headers,
  requestUrl: string,
  fetchImpl: typeof fetch = fetch
): Promise<string | null> {
  const accounts = await listFirebaseStudentAccounts(idToken, headers, requestUrl, fetchImpl);
  return accounts.get(studentKey)?.uid || null;
}
