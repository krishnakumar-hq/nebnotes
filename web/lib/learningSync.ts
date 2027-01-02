'use client';

import type { QueryConstraint, QueryDocumentSnapshot, QuerySnapshot } from 'firebase/firestore/lite';
import {
  Timestamp,
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  startAfter,
  where,
} from 'firebase/firestore/lite';
import { auth, db } from './firebase';

export type LearningSyncStatus = {
  state: 'idle' | 'syncing' | 'synced' | 'pending' | 'offline' | 'error';
  pending: number;
  conflicts: number;
  lastSyncedAt: string | null;
  error: string | null;
};

type SchoolEntityType = 'bookmark' | 'chapter_progress';
type SchoolMutation = {
  operationId: string;
  entityType: SchoolEntityType;
  entityId: string;
  payload: Record<string, unknown>;
  deleted: boolean;
  baseRevision: number;
  createdAt: string;
  retryCount: number;
};
type SchoolRecord = {
  schemaVersion: 1;
  domain: 'school';
  entityType: SchoolEntityType;
  entityId: string;
  payload: Record<string, unknown>;
  revision: number;
  mutationId: string;
  deviceId: string;
  deleted: boolean;
  updatedAt: unknown;
};

const OUTBOX_PREFIX = 'neb_notes_school_sync_outbox_v1:';
const CACHE_PREFIX = 'neb_notes_school_sync_cache_v1:';
const CONFLICT_PREFIX = 'neb_notes_school_sync_conflicts_v1:';
const LAST_SYNC_PREFIX = 'neb_notes_school_sync_last_v1:';
const DEVICE_PREFIX = 'neb_notes_learning_sync_device_v1:';
const EVENT_NAME = 'nebnotes:learning-mutation';
const PAGE_SIZE = 100;

let activeUid: string | null = null;
let removeListeners: (() => void) | null = null;
let debounceTimer: ReturnType<typeof setTimeout> | null = null;
let currentStatus: LearningSyncStatus = {
  state: 'idle', pending: 0, conflicts: 0, lastSyncedAt: null, error: null,
};
const listeners = new Set<(status: LearningSyncStatus) => void>();

function publish(patch: Partial<LearningSyncStatus>) {
  currentStatus = { ...currentStatus, ...patch };
  listeners.forEach((listener) => listener(currentStatus));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('nebnotes:learning-sync-status', { detail: currentStatus }));
  }
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

function randomId(prefix: string) {
  const secureId = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  return prefix + '-' + secureId;
}

function keyFor(uid: string, entityType: SchoolEntityType, entityId: string) {
  return entityType + ':' + entityId;
}

function documentId(entityType: SchoolEntityType, entityId: string) {
  if (!/^[A-Za-z0-9._-]{1,150}$/.test(entityId)) throw new Error('This learning resource ID cannot be synchronized safely.');
  return entityType + '__' + entityId;
}

function browserDeviceId(uid: string) {
  const key = 'neb_notes_learning_sync_device_v1:' + uid;
  let id = localStorage.getItem(key);
  if (!id) {
    id = randomId('web-device');
    localStorage.setItem(key, id);
  }
  return id;
}

function readOutbox(uid: string): SchoolMutation[] {
  return readJson<SchoolMutation[]>(OUTBOX_PREFIX + uid, []);
}

function writeOutbox(uid: string, operations: SchoolMutation[]) {
  writeJson(OUTBOX_PREFIX + uid, operations);
  publish({ pending: operations.length, state: operations.length ? 'pending' : currentStatus.state });
}

function readCache(uid: string): Record<string, number> {
  return readJson<Record<string, number>>(CACHE_PREFIX + uid, {});
}

function writeCache(uid: string, cache: Record<string, number>) {
  writeJson(CACHE_PREFIX + uid, cache);
}

function queueMutation(uid: string, input: Omit<SchoolMutation, 'operationId' | 'createdAt' | 'retryCount' | 'baseRevision'>) {
  const cache = readCache(uid);
  const outbox = readOutbox(uid);
  const mutation: SchoolMutation = {
    ...input,
    operationId: randomId('web'),
    createdAt: new Date().toISOString(),
    retryCount: 0,
    baseRevision: cache[keyFor(uid, input.entityType, input.entityId)] || 0,
  };
  outbox.push(mutation);
  writeOutbox(uid, outbox);
  scheduleSync(uid);
}

function applyRemoteRecord(record: SchoolRecord) {
  if (typeof window === 'undefined') return;
  if (record.entityType === 'bookmark') {
    const current = readJson<Array<Record<string, unknown>>>('neb_notes_user_bookmarks', []);
    const next = current.filter((item) => item.resourceId !== record.entityId);
    if (!record.deleted) {
      next.unshift({ ...record.payload, userId: 'local-student' });
    }
    localStorage.setItem('neb_notes_user_bookmarks', JSON.stringify(next));
    return;
  }

  const current = readJson<Record<string, Record<string, unknown>>>('neb_notes_user_progress', {});
  if (record.deleted) {
    delete current[record.entityId];
  } else {
    current[record.entityId] = {
      ...(current[record.entityId] || {}),
      ...record.payload,
      userId: 'local-student',
      chapterId: record.entityId,
    };
  }
  localStorage.setItem('neb_notes_user_progress', JSON.stringify(current));
}

async function commitMutation(uid: string, operation: SchoolMutation): Promise<
  { kind: 'accepted'; revision: number; record?: SchoolRecord }
  | { kind: 'conflict'; revision: number; record: SchoolRecord | null }
> {
  if (auth.currentUser?.uid !== uid || activeUid !== uid) {
    throw new Error('The signed-in account changed before synchronization.');
  }
  const ref = doc(db, 'users', uid, 'school_learning_state', documentId(operation.entityType, operation.entityId));
  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref);
    const remote = snapshot.exists() ? snapshot.data() as SchoolRecord : null;
    if (remote?.mutationId === operation.operationId) {
      return { kind: 'accepted' as const, revision: remote.revision, record: remote };
    }
    const remoteRevision = remote?.revision || 0;
    if (remoteRevision !== operation.baseRevision) {
      if (!remote) {
        throw new Error('The remote learning record changed during synchronization. Retry after refreshing.');
      }
      return { kind: 'conflict' as const, revision: remoteRevision, record: remote };
    }
    const next: SchoolRecord = {
      schemaVersion: 1,
      domain: 'school',
      entityType: operation.entityType,
      entityId: operation.entityId,
      payload: operation.payload,
      revision: remoteRevision + 1,
      mutationId: operation.operationId,
      deviceId: browserDeviceId(uid),
      deleted: operation.deleted,
      updatedAt: serverTimestamp(),
    };
    transaction.set(ref, next);
    return { kind: 'accepted' as const, revision: next.revision, record: next };
  });
}

async function pushOutbox(uid: string) {
  let operations = readOutbox(uid);
  while (operations.length) {
    if (auth.currentUser?.uid !== uid || activeUid !== uid) return;
    const operation = operations[0];
    try {
      const result = await commitMutation(uid, operation);
      const cache = readCache(uid);
      const recordKey = keyFor(uid, operation.entityType, operation.entityId);
      if (result.kind === 'conflict') {
        const conflicts = readJson<SchoolMutation[]>(CONFLICT_PREFIX + uid, []);
        const sameEntity = operations.filter((item) =>
          item.entityType === operation.entityType && item.entityId === operation.entityId
        );
        writeJson(CONFLICT_PREFIX + uid, [...conflicts, ...sameEntity]);
        if (result.record) applyRemoteRecord(result.record);
        cache[recordKey] = result.revision;
        writeCache(uid, cache);
        operations = operations.filter((item) =>
          item.entityType !== operation.entityType || item.entityId !== operation.entityId
        );
      } else {
        cache[recordKey] = result.revision;
        writeCache(uid, cache);
        operations = operations.slice(1);
        // Rebase only subsequent mutations after this operation was accepted.
        operations = operations.map((item) =>
          item.entityType === operation.entityType && item.entityId === operation.entityId
            ? { ...item, baseRevision: result.revision }
            : item
        );
      }
      writeOutbox(uid, operations);
    } catch (error) {
      const code = (error as { code?: string })?.code || '';
      if (code === 'permission-denied' || code === 'failed-precondition' || code === 'invalid-argument') {
        const conflicts = readJson<SchoolMutation[]>(CONFLICT_PREFIX + uid, []);
        writeJson(CONFLICT_PREFIX + uid, [...conflicts, operation]);
        operations = operations.slice(1);
        writeOutbox(uid, operations);
        publish({ state: 'error', error: 'A learning change was rejected by account security rules. Local history was retained for review.' });
      } else {
        const retries = operation.retryCount + 1;
        if (retries < 6) {
          const updated = operations.map((item) => item.operationId === operation.operationId
            ? { ...item, retryCount: retries }
            : item);
          writeOutbox(uid, updated);
          scheduleSync(uid, Math.min(30000, 1000 * (2 ** retries)));
        } else {
          const conflicts = readJson<SchoolMutation[]>(CONFLICT_PREFIX + uid, []);
          writeJson(CONFLICT_PREFIX + uid, [
            ...conflicts,
            { ...operation, retryCount: retries, lastError: 'retry-limit: ' + String((error as Error)?.message || 'cloud unavailable').slice(0, 120) } as SchoolMutation,
          ]);
          operations = operations.slice(1);
          writeOutbox(uid, operations);
        }
        publish({ state: 'error', error: retries >= 6
          ? 'A learning change could not reach the cloud after several attempts. Its local copy was retained for review.'
          : 'Learning changes are saved on this device. Cloud synchronization will retry when available.' });
        throw error;
      }
    }
  }
}
async function pullRemote(uid: string) {
  if (auth.currentUser?.uid !== uid || activeUid !== uid) return;
  const lastMillis = Number(localStorage.getItem(LAST_SYNC_PREFIX + uid) || 0);
  const records = collection(db, 'users', uid, 'school_learning_state');
  let cursor: QueryDocumentSnapshot | null = null;
  let highestMillis = lastMillis;
  let keepPaging = true;
  while (keepPaging) {
    if (auth.currentUser?.uid !== uid || activeUid !== uid) return;
    const constraints: QueryConstraint[] = [
      where('updatedAt', '>=', Timestamp.fromMillis(Math.max(0, lastMillis - 1))),
      orderBy('updatedAt', 'asc'),
      limit(PAGE_SIZE),
      ...(cursor ? [startAfter(cursor)] : []),
    ];
    const page: QuerySnapshot = await getDocs(query(records, ...constraints));
    for (const item of page.docs) {
      if (auth.currentUser?.uid !== uid || activeUid !== uid) return;
      const record = item.data() as SchoolRecord;
      if (record.schemaVersion !== 1 || record.domain !== 'school') continue;
      applyRemoteRecord(record);
      const updated = record.updatedAt instanceof Timestamp ? record.updatedAt.toMillis() : 0;
      highestMillis = Math.max(highestMillis, updated);
      const cache = readCache(uid);
      cache[keyFor(uid, record.entityType, record.entityId)] = record.revision;
      writeCache(uid, cache);
    }
    cursor = page.docs.length ? page.docs[page.docs.length - 1] : null;
    keepPaging = page.docs.length === PAGE_SIZE;
  }
  localStorage.setItem(LAST_SYNC_PREFIX + uid, String(highestMillis));
}

export function subscribeWebsiteLearningSync(listener: (status: LearningSyncStatus) => void) {
  listeners.add(listener);
  listener(currentStatus);
  return () => { listeners.delete(listener); };
}

export function getWebsiteLearningSyncStatus() {
  return currentStatus;
}

export function stopWebsiteLearningSync(uid?: string) {
  if (uid && activeUid && uid !== activeUid) return;
  if (removeListeners) removeListeners();
  removeListeners = null;
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = null;
  activeUid = null;
  publish({ state: 'idle', pending: 0, conflicts: 0, lastSyncedAt: null, error: null });
}

export function scheduleSync(uid: string, delay = 700) {
  if (activeUid !== uid || auth.currentUser?.uid !== uid) return;
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => { void syncWebsiteLearningNow(uid); }, delay);
}

export async function syncWebsiteLearningNow(uid: string): Promise<void> {
  if (activeUid !== uid || auth.currentUser?.uid !== uid) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    publish({ state: 'offline', pending: readOutbox(uid).length, error: null });
    return;
  }
  publish({ state: 'syncing', pending: readOutbox(uid).length, error: null });
  try {
    await pushOutbox(uid);
    if (auth.currentUser?.uid !== uid || activeUid !== uid) return;
    await pullRemote(uid);
    const pending = readOutbox(uid).length;
    const conflicts = readJson<SchoolMutation[]>(CONFLICT_PREFIX + uid, []).length;
    const timestamp = new Date().toISOString();
    localStorage.setItem('neb_notes_school_sync_last_success:' + uid, timestamp);
    publish({
      state: pending ? 'pending' : conflicts ? 'error' : 'synced',
      pending,
      conflicts,
      lastSyncedAt: timestamp,
      error: conflicts ? 'Some local changes conflicted with newer cloud records. The cloud version was kept and the local change is available for review.' : null,
    });
  } catch {
    if (auth.currentUser?.uid !== uid || activeUid !== uid) return;
    publish({
      state: 'error',
      pending: readOutbox(uid).length,
      conflicts: readJson<SchoolMutation[]>(CONFLICT_PREFIX + uid, []).length,
      error: 'Cloud synchronization failed or a change needs review. Your local learning data remains available.',
    });
  }
}

export function migrateExistingWebsiteLearning(uid: string): number {
  if (activeUid !== uid || auth.currentUser?.uid !== uid) return 0;
  const migrationKey = 'neb_notes_school_migration_v1:' + uid;
  if (localStorage.getItem(migrationKey) === 'queued') return 0;

  const bookmarks = readJson<Array<Record<string, unknown>>>('neb_notes_user_bookmarks', []);
  const progress = readJson<Record<string, Record<string, unknown>>>('neb_notes_user_progress', {});
  const remoteVersions = readCache(uid);
  let queued = 0;

  // Remote records (including tombstones) win over a stale localStorage
  // snapshot. Only records never seen in the cloud are eligible for import.
  for (const bookmark of bookmarks) {
    if (typeof bookmark.resourceId !== 'string' || !bookmark.resourceId) continue;
    if (remoteVersions[keyFor(uid, 'bookmark', bookmark.resourceId)]) continue;
    queueMutation(uid, {
      entityType: 'bookmark',
      entityId: bookmark.resourceId,
      payload: {
        resourceId: bookmark.resourceId,
        resourceType: String(bookmark.resourceType || 'resource').slice(0, 60),
        title: String(bookmark.title || '').slice(0, 200),
        subjectId: String(bookmark.subjectId || '').slice(0, 80),
        ...(typeof bookmark.chapterId === 'string' ? { chapterId: bookmark.chapterId.slice(0, 100) } : {}),
        savedAt: String(bookmark.savedAt || new Date().toISOString()),
      },
      deleted: false,
    });
    queued++;
  }
  for (const [chapterId, item] of Object.entries(progress)) {
    if (!chapterId || typeof item !== 'object') continue;
    if (remoteVersions[keyFor(uid, 'chapter_progress', chapterId)]) continue;
    queueMutation(uid, {
      entityType: 'chapter_progress',
      entityId: chapterId,
      payload: {
        chapterId,
        subjectId: String(item.subjectId || '').slice(0, 80),
        notesRead: item.notesRead === true,
        questionsAttempted: Number(item.questionsAttempted || 0),
        flashcardsMastered: Number(item.flashcardsMastered || 0),
        ...(typeof item.quizScorePercent === 'number' ? { quizScorePercent: item.quizScorePercent } : {}),
        lastStudiedAt: String(item.lastStudiedAt || new Date().toISOString()),
      },
      deleted: false,
    });
    queued++;
  }
  // The outbox is durable per UID. A repeated button press cannot duplicate
  // the same historical migration while pending records continue retrying.
  localStorage.setItem(migrationKey, 'queued');
  return queued;
}
export function startWebsiteLearningSync(uid: string) {
  if (typeof window === 'undefined') return () => undefined;
  if (activeUid !== uid) stopWebsiteLearningSync();
  activeUid = uid;
  const mutationListener = (event: Event) => {
    if (activeUid !== uid || auth.currentUser?.uid !== uid) return;
    const detail = (event as CustomEvent).detail as {
      entityType?: SchoolEntityType;
      entityId?: string;
      payload?: Record<string, unknown>;
      deleted?: boolean;
    };
    if (!detail?.entityId || (detail.entityType !== 'bookmark' && detail.entityType !== 'chapter_progress')) return;
    queueMutation(uid, {
      entityType: detail.entityType,
      entityId: detail.entityId,
      payload: detail.payload || {},
      deleted: detail.deleted === true,
    });
  };
  const onlineListener = () => scheduleSync(uid);
  const visibilityListener = () => { if (document.visibilityState === 'visible') scheduleSync(uid); };
  window.addEventListener(EVENT_NAME, mutationListener);
  window.addEventListener('online', onlineListener);
  document.addEventListener('visibilitychange', visibilityListener);
  removeListeners = () => {
    window.removeEventListener(EVENT_NAME, mutationListener);
    window.removeEventListener('online', onlineListener);
    document.removeEventListener('visibilitychange', visibilityListener);
  };
  void syncWebsiteLearningNow(uid);
  return () => stopWebsiteLearningSync(uid);
}
