
import * as SQLite from 'expo-sqlite/legacy';
import {
  collection, doc, getDoc, getDocs, limit, orderBy, query, runTransaction,
  serverTimestamp, startAfter, Timestamp, where,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import type { QueryDocumentSnapshot } from 'firebase/firestore';
import { initializeMobileSyncSchema } from './mobileSyncSchema';

type SqlResult = { rows: Record<string, unknown>[]; rowsAffected: number };
type SqlTransaction = { executeSqlAsync(sql: string, params?: unknown[]): Promise<SqlResult> };
type SqlDatabase = {
  transactionAsync<T>(task: (transaction: SqlTransaction) => Promise<T>, readOnly?: boolean): Promise<T>;
};
type OutboxRow = {
  local_sequence: number;
  operation_id: string; owner_uid: string; device_id: string;
  domain: 'school' | 'csit'; entity_type: string; entity_id: string;
  payload_json: string; deleted: number; base_revision: number;
  created_at: string; retry_count: number; status: 'pending' | 'conflict' | 'failed';
};
type SyncRecord = {
  schemaVersion: 1; domain: 'school' | 'csit'; entityType: string; entityId: string;
  payload: Record<string, unknown>; revision: number; mutationId: string;
  deviceId: string; deleted: boolean; updatedAt: unknown;
};

export type MobileLearningSyncStatus = {
  state: 'idle' | 'syncing' | 'synced' | 'pending' | 'offline' | 'error' | 'sign-in-required';
  pending: number; conflicts: number; failed: number; lastSyncedAt: string | null; error: string | null;
};

const PAGE_SIZE = 100;
const randomId = (prefix: string) => {
  const value = typeof globalThis.crypto !== 'undefined' && 'randomUUID' in globalThis.crypto
    ? globalThis.crypto.randomUUID()
    : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  return prefix + '-' + value;
};
const documentId = (entityType: string, entityId: string) => {
  if (!/^[A-Za-z0-9._-]{1,150}$/.test(entityId)) throw new Error('This learning resource ID cannot be synchronized safely.');
  return entityType + '__' + entityId;
};

class MobileLearningSyncService {
  private readonly database = SQLite.openDatabase('nebnotes-learning.db') as unknown as SqlDatabase;
  private activeUid: string | null = null;
  private initialized: Promise<void> | null = null;
  private running: Promise<void> | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private listeners = new Set<(status: MobileLearningSyncStatus) => void>();
  private status: MobileLearningSyncStatus = {
    state: 'idle', pending: 0, conflicts: 0, failed: 0, lastSyncedAt: null, error: null,
  };

  private emit(patch: Partial<MobileLearningSyncStatus>) {
    this.status = { ...this.status, ...patch };
    this.listeners.forEach((listener) => listener(this.status));
  }

  subscribe(listener: (status: MobileLearningSyncStatus) => void) {
    this.listeners.add(listener);
    listener(this.status);
    return () => { this.listeners.delete(listener); };
  }

  getStatus() { return this.status; }

  private async initialize() {
    if (!this.initialized) {
      this.initialized = (async () => {
        await initializeMobileSyncSchema();
        const existing = await this.query<{ value: string }>(
          "SELECT value FROM learning_sync_meta WHERE key = 'device_id' LIMIT 1"
        );
        if (!existing[0]?.value) {
          await this.run(
            "INSERT INTO learning_sync_meta(key, value) VALUES ('device_id', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
            [randomId('device')]
          );
        }
      })().catch((error) => { this.initialized = null; throw error; });
    }
    await this.initialized;
  }

  private async query<T>(sql: string, params: unknown[] = []): Promise<T[]> {
    const result = await this.database.transactionAsync((transaction) => transaction.executeSqlAsync(sql, params), true);
    return result.rows as T[];
  }

  private async run(sql: string, params: unknown[] = []): Promise<number> {
    const result = await this.database.transactionAsync((transaction) => transaction.executeSqlAsync(sql, params));
    return Number(result.rowsAffected || 0);
  }

  private async transaction(task: (transaction: SqlTransaction) => Promise<void>) {
    await this.database.transactionAsync(task);
  }

  private async counts(uid: string) {
    const rows = await this.query<{ status: string; count: number }>(
      'SELECT status, COUNT(*) AS count FROM learning_sync_outbox WHERE owner_uid = ? GROUP BY status',
      [uid]
    );
    const counts = { pending: 0, conflicts: 0, failed: 0 };
    rows.forEach((row) => {
      if (row.status === 'pending') counts.pending = Number(row.count);
      if (row.status === 'conflict') counts.conflicts = Number(row.count);
      if (row.status === 'failed') counts.failed = Number(row.count);
    });
    return counts;
  }

  start(uid: string) {
    if (this.activeUid && this.activeUid !== uid) this.stop(this.activeUid);
    this.activeUid = uid;
    void this.syncNow(uid);
  }

  stop(uid?: string) {
    if (uid && this.activeUid && uid !== this.activeUid) return;
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    this.activeUid = null;
    this.running = null;
    this.emit({ state: 'idle', pending: 0, conflicts: 0, failed: 0, lastSyncedAt: null, error: null });
  }

  schedule(uid: string, delay = 900) {
    if (this.activeUid !== uid || auth.currentUser?.uid !== uid) return;
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => { void this.syncNow(uid); }, delay);
  }

  async syncNow(uid: string): Promise<void> {
    if (this.activeUid !== uid || auth.currentUser?.uid !== uid) {
      this.emit({ state: 'sign-in-required', error: 'Sign in again to synchronize this account.' });
      return;
    }
    if (this.running) return this.running;
    const task = this.runSync(uid);
    this.running = task;
    try {
      await task;
    } finally {
      // A stopped UID may finish after a new account has started. Its cleanup
      // must never clear the new account's in-flight sync promise.
      if (this.activeUid === uid && this.running === task) this.running = null;
    }
  }

  async retryFailed(uid: string): Promise<void> {
    if (this.activeUid !== uid || auth.currentUser?.uid !== uid) {
      this.emit({ state: 'sign-in-required', error: 'Sign in again to synchronize this account.' });
      return;
    }
    await this.initialize();
    await this.run(
      "UPDATE learning_sync_outbox SET status = 'pending', retry_count = 0, last_error = NULL WHERE owner_uid = ? AND status = 'failed'",
      [uid]
    );
    await this.syncNow(uid);
  }

  private async assertActiveStudent(uid: string) {
    if (auth.currentUser?.uid !== uid) throw new Error('The Firebase account changed.');
    const profile = await getDoc(doc(db, 'users', uid));
    if (!profile.exists() || profile.data().uid !== uid ||
        profile.data().role !== 'student' || profile.data().accountStatus !== 'active') {
      throw new Error('The active student profile could not be verified. Learning data remains local.');
    }
  }

  private async runSync(uid: string) {
    try {
      await this.initialize();
      await this.assertActiveStudent(uid);
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      this.emit({ state: 'syncing', error: null });
      // Hydrate before creating any first-device migration writes. An empty
      // SQLite partition is never interpreted as a remote deletion snapshot.
      await this.pullSchool(uid);
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      await this.pullCsit(uid);
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      await this.seedLegacyLocalState(uid);
      await this.pushOutbox(uid);
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      await this.pullSchool(uid);
      await this.pullCsit(uid);
      await this.cleanupGuestSourceAfterCloudAcceptance(uid);
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      const counts = await this.counts(uid);
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      const now = new Date().toISOString();
      await this.run(
        "INSERT INTO learning_sync_meta(key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        ['last_success:' + uid, now]
      );
      this.emit({
        ...counts,
        state: counts.failed || counts.conflicts ? 'error' : counts.pending ? 'pending' : 'synced',
        lastSyncedAt: now,
        error: counts.failed
          ? 'Some operations were rejected. Your local records and queued changes are retained.'
          : counts.conflicts ? 'Some local changes conflicted with newer cloud records. The cloud version was kept and the local change is available for review.'
          : null,
      });
      if (counts.pending > 0) this.schedule(uid, 1200);
    } catch (error) {
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      const message = (error as Error)?.message || 'Learning synchronization failed.';
      const offline = /network|unavailable|timeout|offline|fetch/i.test(message);
      const counts = await this.counts(uid).catch(() => ({ pending: 0, conflicts: 0, failed: 0 }));
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      this.emit({
        ...counts,
        state: offline ? 'offline' : 'error',
        error: offline
          ? 'You are offline or the service is unavailable. Your learning changes remain on this device.'
          : message,
      });
    }
  }

  private async pushOutbox(uid: string) {
    const operations = await this.query<OutboxRow>(
      "SELECT local_sequence, operation_id, owner_uid, device_id, domain, entity_type, entity_id, payload_json, deleted, base_revision, created_at, retry_count, status FROM learning_sync_outbox WHERE owner_uid = ? AND status = 'pending' ORDER BY local_sequence ASC LIMIT 50",
      [uid]
    );
    for (const operation of operations) {
      if (this.activeUid !== uid || auth.currentUser?.uid !== uid) return;
      let payload: Record<string, unknown>;
      try { payload = JSON.parse(operation.payload_json) as Record<string, unknown>; }
      catch {
        await this.run("UPDATE learning_sync_outbox SET status = 'failed', last_error = 'corrupt-payload' WHERE operation_id = ?", [operation.operation_id]);
        continue;
      }
      try {
        const result = operation.domain === 'school'
          ? await this.commitSchool(uid, operation, payload)
          : await this.commitCsit(uid, operation, payload);
        if (result.kind === 'conflict') {
          await this.recordConflict(operation, payload, result.record);
          if (result.record) await this.storeRemoteRecord(uid, result.record);
          continue;
        }
        await this.acknowledge(operation, payload, result.revision);
        for (const later of operations) {
          if (later.local_sequence > operation.local_sequence &&
              later.owner_uid === operation.owner_uid && later.domain === operation.domain &&
              later.entity_type === operation.entity_type && later.entity_id === operation.entity_id) {
            later.base_revision = result.revision;
          }
        }
      } catch (error) {
        const code = (error as { code?: string })?.code || '';
        const message = (error as Error)?.message || 'write-failed';
        const permanent = code === 'permission-denied' || code === 'invalid-argument' ||
          code === 'failed-precondition' || code === 'unauthenticated';
        if (permanent) {
          await this.run("UPDATE learning_sync_outbox SET status = 'failed', last_error = ? WHERE operation_id = ?", [code || message.slice(0, 160), operation.operation_id]);
        } else {
          const retries = Number(operation.retry_count || 0) + 1;
          if (retries < 6) {
            await this.run('UPDATE learning_sync_outbox SET retry_count = ?, last_error = ? WHERE operation_id = ?', [retries, message.slice(0, 160), operation.operation_id]);
            this.schedule(uid, Math.min(30000, 1000 * (2 ** retries)));
          } else {
            await this.run("UPDATE learning_sync_outbox SET retry_count = ?, status = 'failed', last_error = ? WHERE operation_id = ?", [retries, 'retry-limit: ' + message.slice(0, 140), operation.operation_id]);
          }
          return;
        }
      }
    }
  }

  private async commitSchool(uid: string, operation: OutboxRow, payload: Record<string, unknown>) {
    const ref = doc(db, 'users', uid, 'school_learning_state', documentId(operation.entity_type, operation.entity_id));
    return runTransaction(db, async (transaction) => {
      const snapshot = await transaction.get(ref);
      const remote = snapshot.exists() ? snapshot.data() as SyncRecord : null;
      if (remote?.mutationId === operation.operation_id) return { kind: 'accepted' as const, revision: remote.revision };
      const revision = Number(remote?.revision || 0);
      if (revision !== Number(operation.base_revision)) return { kind: 'conflict' as const, revision, record: remote };
      const safePayload = operation.entity_type === 'chapter_progress' && remote?.payload
        ? {
            ...remote.payload,
            ...payload,
            questionsAttempted: remote.payload.questionsAttempted ?? payload.questionsAttempted ?? 0,
            flashcardsMastered: remote.payload.flashcardsMastered ?? payload.flashcardsMastered ?? 0,
            ...(remote.payload.quizScorePercent !== undefined
              ? { quizScorePercent: remote.payload.quizScorePercent }
              : {}),
          }
        : payload;
      const record: SyncRecord = {
        schemaVersion: 1, domain: 'school', entityType: operation.entity_type,
        entityId: operation.entity_id, payload: safePayload, revision: revision + 1,
        mutationId: operation.operation_id, deviceId: operation.device_id,
        deleted: operation.deleted === 1, updatedAt: serverTimestamp(),
      };
      transaction.set(ref, record);
      return { kind: 'accepted' as const, revision: record.revision };
    });
  }

  private async commitCsit(uid: string, operation: OutboxRow, payload: Record<string, unknown>) {
    const parentRef = doc(db, 'users', uid, 'bachelor_state', 'default');
    const recordRef = doc(db, 'users', uid, 'bachelor_state', 'default', 'records', documentId(operation.entity_type, operation.entity_id));
    const field = operation.entity_type === 'saved_course' ? 'savedCourseIds'
      : operation.entity_type === 'saved_resource' ? 'savedResourceIds'
      : operation.entity_type === 'completed_unit' ? 'completedUnitIds' : null;
    if (!field) throw new Error('Unsupported CSIT learning record type.');
    return runTransaction(db, async (transaction) => {
      const [parentSnapshot, recordSnapshot] = await Promise.all([transaction.get(parentRef), transaction.get(recordRef)]);
      if (!parentSnapshot.exists()) throw new Error('CSIT state is not initialized for this account. Complete the CSIT profile before syncing CSIT progress.');
      const remote = recordSnapshot.exists() ? recordSnapshot.data() as SyncRecord : null;
      if (remote?.mutationId === operation.operation_id) return { kind: 'accepted' as const, revision: remote.revision };
      const revision = Number(remote?.revision || 0);
      if (revision !== Number(operation.base_revision)) return { kind: 'conflict' as const, revision, record: remote };
      const parent = parentSnapshot.data();
      const list = Array.isArray(parent[field]) ? [...parent[field]] as string[] : [];
      const id = operation.entity_id;
      const index = list.indexOf(id);
      if (operation.deleted === 1 && index >= 0) list.splice(index, 1);
      if (operation.deleted !== 1 && index < 0) list.push(id);
      const record: SyncRecord = {
        schemaVersion: 1, domain: 'csit', entityType: operation.entity_type,
        entityId: id, payload, revision: revision + 1,
        mutationId: operation.operation_id, deviceId: operation.device_id,
        deleted: operation.deleted === 1, updatedAt: serverTimestamp(),
      };
      transaction.set(recordRef, record);
      transaction.set(parentRef, { ...parent, [field]: list, updatedAt: new Date().toISOString() }, { merge: true });
      return { kind: 'accepted' as const, revision: record.revision };
    });
  }

  private async acknowledge(operation: OutboxRow, payload: Record<string, unknown>, revision: number) {
    await this.transaction(async (transaction) => {
      await transaction.executeSqlAsync(
        "INSERT INTO learning_sync_records (owner_uid, domain, entity_type, entity_id, revision, mutation_id, deleted, payload_json, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(owner_uid, domain, entity_type, entity_id) DO UPDATE SET revision = excluded.revision, mutation_id = excluded.mutation_id, deleted = excluded.deleted, payload_json = excluded.payload_json, updated_at = excluded.updated_at",
        [operation.owner_uid, operation.domain, operation.entity_type, operation.entity_id, revision,
          operation.operation_id, operation.deleted, JSON.stringify(payload)]
      );
      await transaction.executeSqlAsync('DELETE FROM learning_sync_outbox WHERE operation_id = ?', [operation.operation_id]);
      await transaction.executeSqlAsync(
        "UPDATE learning_sync_outbox SET base_revision = ? WHERE owner_uid = ? AND domain = ? AND entity_type = ? AND entity_id = ? AND status = 'pending'",
        [revision, operation.owner_uid, operation.domain, operation.entity_type, operation.entity_id]
      );
    });
  }

  private async recordConflict(operation: OutboxRow, payload: Record<string, unknown>, remote: SyncRecord | null) {
    await this.transaction(async (transaction) => {
      await transaction.executeSqlAsync(
        "INSERT OR REPLACE INTO learning_sync_conflicts (operation_id, owner_uid, domain, entity_type, entity_id, local_payload_json, local_deleted, remote_payload_json, remote_deleted, remote_revision, recorded_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)",
        [operation.operation_id, operation.owner_uid, operation.domain, operation.entity_type, operation.entity_id,
          JSON.stringify(payload), operation.deleted,
          remote ? JSON.stringify(remote.payload || {}) : null, remote ? (remote.deleted ? 1 : 0) : null,
          Number(remote?.revision || 0)]
      );
      await transaction.executeSqlAsync("UPDATE learning_sync_outbox SET status = 'conflict', last_error = 'remote-revision-changed' WHERE operation_id = ?", [operation.operation_id]);
      if (remote) {
        await transaction.executeSqlAsync(
          "INSERT INTO learning_sync_records (owner_uid, domain, entity_type, entity_id, revision, mutation_id, deleted, payload_json, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(owner_uid, domain, entity_type, entity_id) DO UPDATE SET revision = excluded.revision, mutation_id = excluded.mutation_id, deleted = excluded.deleted, payload_json = excluded.payload_json, updated_at = excluded.updated_at",
          [operation.owner_uid, operation.domain, operation.entity_type, operation.entity_id,
            remote.revision, remote.mutationId, remote.deleted ? 1 : 0, JSON.stringify(remote.payload || {})]
        );
      }
    });
  }

  private async withRemoteImport(task: (transaction: SqlTransaction) => Promise<void>) {
    await this.transaction(async (transaction) => {
      await transaction.executeSqlAsync("INSERT INTO learning_sync_meta(key, value) VALUES ('suppress_outbox', '1') ON CONFLICT(key) DO UPDATE SET value = '1'");
      try { await task(transaction); }
      finally {
        await transaction.executeSqlAsync("INSERT INTO learning_sync_meta(key, value) VALUES ('suppress_outbox', '0') ON CONFLICT(key) DO UPDATE SET value = '0'");
      }
    });
  }

  private async storeRemoteRecord(uid: string, record: SyncRecord) {
    if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
    const updatedAt = record.updatedAt instanceof Timestamp ? record.updatedAt.toDate().toISOString() : new Date().toISOString();
    await this.withRemoteImport(async (transaction) => {
      await transaction.executeSqlAsync(
        "INSERT INTO learning_sync_records (owner_uid, domain, entity_type, entity_id, revision, mutation_id, deleted, payload_json, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(owner_uid, domain, entity_type, entity_id) DO UPDATE SET revision = excluded.revision, mutation_id = excluded.mutation_id, deleted = excluded.deleted, payload_json = excluded.payload_json, updated_at = excluded.updated_at",
        [uid, record.domain, record.entityType, record.entityId, record.revision, record.mutationId,
          record.deleted ? 1 : 0, JSON.stringify(record.payload || {}), updatedAt]
      );
      if (record.domain === 'school' && record.entityType === 'bookmark') {
        if (record.deleted) {
          await transaction.executeSqlAsync('DELETE FROM learning_bookmarks WHERE owner_scope = ? AND resource_id = ?', ['user:' + uid, record.entityId]);
        } else {
          const payload = record.payload || {};
          const context = { track: 'school', subjectId: payload.subjectId || '', chapterId: payload.chapterId || '' };
          await transaction.executeSqlAsync(
            "INSERT INTO learning_bookmarks (owner_scope, id, resource_id, resource_type, title, added_at, academic_context) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(owner_scope, resource_id) DO UPDATE SET resource_type = excluded.resource_type, title = excluded.title, added_at = excluded.added_at, academic_context = excluded.academic_context",
            ['user:' + uid, record.entityId, record.entityId, String(payload.resourceType || 'resource'),
              String(payload.title || 'Saved learning resource'), String(payload.savedAt || updatedAt), JSON.stringify(context)]
          );
        }
      }
      if (record.domain === 'school' && record.entityType === 'chapter_progress') {
        if (record.deleted) {
          await transaction.executeSqlAsync("DELETE FROM learning_progress WHERE owner_scope = ? AND resource_type = 'chapter' AND resource_id = ?", ['user:' + uid, record.entityId]);
        } else {
          const payload = record.payload || {};
          const context = { track: 'school', subjectId: payload.subjectId || '' };
          const completed = payload.notesRead === true;
          await transaction.executeSqlAsync(
            "INSERT INTO learning_progress (owner_scope, resource_type, resource_id, title, is_completed, completed_at, updated_at, academic_context) VALUES (?, 'chapter', ?, ?, ?, ?, ?, ?) ON CONFLICT(owner_scope, resource_type, resource_id) DO UPDATE SET title = excluded.title, is_completed = excluded.is_completed, completed_at = excluded.completed_at, updated_at = excluded.updated_at, academic_context = excluded.academic_context",
            ['user:' + uid, record.entityId, String(payload.chapterId || record.entityId), completed ? 1 : 0,
              completed ? String(payload.lastStudiedAt || updatedAt) : null, updatedAt, JSON.stringify(context)]
          );
        }
      }
      if (record.domain === 'csit' && record.deleted &&
          (record.entityType === 'saved_course' || record.entityType === 'saved_resource')) {
        await transaction.executeSqlAsync(
          "DELETE FROM learning_bookmarks WHERE owner_scope = ? AND resource_id = ?",
          ['user:' + uid, record.entityId]
        );
      }
      if (record.domain === 'csit' && record.entityType === 'completed_unit' && record.deleted) {
        await transaction.executeSqlAsync(
          "UPDATE learning_progress SET is_completed = 0, completed_at = NULL, updated_at = ? WHERE owner_scope = ? AND resource_type = 'unit' AND resource_id = ?",
          [updatedAt, 'user:' + uid, record.entityId]
        );
      }
    });
  }

  private async cleanupGuestSourceAfterCloudAcceptance(uid: string) {
    if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
    const unresolved = await this.query<{ count: number }>(
      "SELECT COUNT(*) AS count FROM learning_sync_outbox WHERE owner_uid = ? AND status IN ('pending', 'conflict', 'failed')",
      [uid]
    );
    if (Number(unresolved[0]?.count || 0) > 0) return;

    await this.transaction(async (transaction) => {
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      const marker = await transaction.executeSqlAsync(
        "SELECT decision FROM guest_merge_markers WHERE user_uid = ? LIMIT 1",
        [uid]
      );
      if (marker.rows[0]?.decision !== 'merged') return;

      // Delete only rows that were copied into the UID partition and have an
      // acknowledged cloud record. Incomplete guest progress and guest-only
      // records remain on the device; a tombstoned or conflicted entity is not
      // considered an accepted transfer.
      await transaction.executeSqlAsync(
        "DELETE FROM learning_bookmarks WHERE owner_scope = 'guest' " +
        "AND EXISTS (SELECT 1 FROM learning_bookmarks account WHERE account.owner_scope = ? AND account.resource_id = learning_bookmarks.resource_id) " +
        "AND EXISTS (SELECT 1 FROM learning_sync_records sync WHERE sync.owner_uid = ? " +
        "AND sync.domain = CASE WHEN json_extract(learning_bookmarks.academic_context, '$.track') = 'csit' THEN 'csit' ELSE 'school' END " +
        "AND sync.entity_type = CASE WHEN json_extract(learning_bookmarks.academic_context, '$.track') = 'csit' AND learning_bookmarks.resource_type = 'course' THEN 'saved_course' " +
        "WHEN json_extract(learning_bookmarks.academic_context, '$.track') = 'csit' THEN 'saved_resource' ELSE 'bookmark' END " +
        "AND sync.entity_id = learning_bookmarks.resource_id AND sync.revision > 0 AND sync.deleted = 0)",
        ['user:' + uid, uid]
      );
      await transaction.executeSqlAsync(
        "DELETE FROM learning_progress WHERE owner_scope = 'guest' AND is_completed = 1 " +
        "AND EXISTS (SELECT 1 FROM learning_progress account WHERE account.owner_scope = ? " +
        "AND account.resource_type = learning_progress.resource_type AND account.resource_id = learning_progress.resource_id AND account.is_completed = 1) " +
        "AND EXISTS (SELECT 1 FROM learning_sync_records sync WHERE sync.owner_uid = ? " +
        "AND sync.domain = CASE WHEN learning_progress.resource_type = 'unit' AND json_extract(learning_progress.academic_context, '$.track') = 'csit' THEN 'csit' ELSE 'school' END " +
        "AND sync.entity_type = CASE WHEN learning_progress.resource_type = 'unit' AND json_extract(learning_progress.academic_context, '$.track') = 'csit' THEN 'completed_unit' ELSE 'chapter_progress' END " +
        "AND sync.entity_id = learning_progress.resource_id AND sync.revision > 0 AND sync.deleted = 0)",
        ['user:' + uid, uid]
      );
      // Last-opened is excluded from cloud sync, but was copied to the UID
      // partition during consent and can be removed after supported records ack.
      await transaction.executeSqlAsync(
        "DELETE FROM learning_last_opened WHERE owner_scope = 'guest' " +
        "AND EXISTS (SELECT 1 FROM learning_last_opened account WHERE account.owner_scope = ?)",
        ['user:' + uid]
      );
    });
  }

  private async pullSchool(uid: string) {
    const cursorRows = await this.query<{ value: string }>("SELECT value FROM learning_sync_meta WHERE key = ? LIMIT 1", ['school_cursor:' + uid]);
    const since = Number(cursorRows[0]?.value || 0);
    const ref = collection(db, 'users', uid, 'school_learning_state');
    let cursor: QueryDocumentSnapshot | null = null;
    let highest = since;
    let more = true;
    while (more) {
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      const constraints = [
        where('updatedAt', '>=', Timestamp.fromMillis(Math.max(0, since - 1))),
        orderBy('updatedAt', 'asc'),
        limit(PAGE_SIZE),
        ...(cursor ? [startAfter(cursor)] : []),
      ];
      const page = await getDocs(query(ref, ...constraints));
      for (const snapshot of page.docs) {
        if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
        const record = snapshot.data() as SyncRecord;
        if (record.schemaVersion !== 1 || record.domain !== 'school') continue;
        await this.storeRemoteRecord(uid, record);
        const millis = record.updatedAt instanceof Timestamp ? record.updatedAt.toMillis() : 0;
        highest = Math.max(highest, millis);
      }
      cursor = page.docs.length ? page.docs[page.docs.length - 1] : null;
      more = page.docs.length === PAGE_SIZE;
    }
    await this.run("INSERT INTO learning_sync_meta(key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value", ['school_cursor:' + uid, String(highest)]);
  }

  private async pullCsit(uid: string) {
    const parentRef = doc(db, 'users', uid, 'bachelor_state', 'default');
    const parent = await getDoc(parentRef);
    if (!parent.exists()) return;
    const state = parent.data();
    const active = {
      saved_course: new Set<string>(Array.isArray(state.savedCourseIds) ? state.savedCourseIds : []),
      saved_resource: new Set<string>(Array.isArray(state.savedResourceIds) ? state.savedResourceIds : []),
      completed_unit: new Set<string>(Array.isArray(state.completedUnitIds) ? state.completedUnitIds : []),
    };
    const recordsRef = collection(db, 'users', uid, 'bachelor_state', 'default', 'records');
    const cursorKey = 'csit_cursor:' + uid;
    const cursorRows = await this.query<{ value: string }>(
      'SELECT value FROM learning_sync_meta WHERE key = ? LIMIT 1',
      [cursorKey]
    );
    const since = Number(cursorRows[0]?.value || 0);
    let highest = since;
    let cursor: QueryDocumentSnapshot | null = null;
    let more = true;
    while (more) {
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      const page = await getDocs(query(recordsRef,
        where('updatedAt', '>=', Timestamp.fromMillis(Math.max(0, since - 1))),
        orderBy('updatedAt', 'asc'), limit(PAGE_SIZE),
        ...(cursor ? [startAfter(cursor)] : [])));
      for (const snapshot of page.docs) {
        if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
        const record = snapshot.data() as SyncRecord;
        if (record.domain !== 'csit' || !['saved_course', 'saved_resource', 'completed_unit'].includes(record.entityType)) continue;
        const target = active[record.entityType as keyof typeof active];
        if (record.deleted) target.delete(record.entityId);
        else target.add(record.entityId);
        const millis = record.updatedAt instanceof Timestamp ? record.updatedAt.toMillis() : 0;
        highest = Math.max(highest, millis);
        await this.storeRemoteRecord(uid, record);
      }
      cursor = page.docs.length ? page.docs[page.docs.length - 1] : null;
      more = page.docs.length === PAGE_SIZE;
    }
    await this.run(
      'INSERT INTO learning_sync_meta(key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
      [cursorKey, String(highest)]
    );
    await this.importCsitProjection(uid, {
      courses: Array.from(active.saved_course), resources: Array.from(active.saved_resource),
      units: Array.from(active.completed_unit), programmeId: String(state.programmeId || 'csit'),
      curriculumProfileId: String(state.curriculumProfileId || 'csit-2079-grading'),
      semester: Number(state.currentSemester || 1),
    });
  }

  private async seedLegacyLocalState(uid: string) {
    if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
    const owner = 'user:' + uid;
    const device = await this.query<{ value: string }>(
      "SELECT value FROM learning_sync_meta WHERE key = 'device_id' LIMIT 1"
    );
    const deviceId = device[0]?.value || 'installation';

    const seedIfMissing = async (
      domain: 'school' | 'csit',
      entityType: string,
      entityId: string,
      payload: Record<string, unknown>
    ) => {
      const pending = await this.query<{ found: number }>(
        "SELECT 1 AS found FROM learning_sync_outbox WHERE owner_uid = ? AND domain = ? AND entity_type = ? AND entity_id = ? LIMIT 1",
        [uid, domain, entityType, entityId]
      );
      if (pending.length) return;

      const accepted = await this.query<{ revision: number; deleted: number }>(
        "SELECT revision, deleted FROM learning_sync_records WHERE owner_uid = ? AND domain = ? AND entity_type = ? AND entity_id = ? LIMIT 1",
        [uid, domain, entityType, entityId]
      );
      const remote = accepted[0];
      // An active remote record already hydrated this local row. A tombstone
      // can be superseded only by a newly present UID-owned local row (for
      // example an explicitly accepted guest transfer) and uses its revision.
      if (remote && Number(remote.deleted) === 0) return;
      await this.run(
        "INSERT INTO learning_sync_outbox (operation_id, owner_uid, device_id, domain, entity_type, entity_id, payload_json, deleted, base_revision, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, CURRENT_TIMESTAMP)",
        [randomId('legacy'), uid, deviceId, domain, entityType, entityId,
          JSON.stringify(payload), Number(remote?.revision || 0)]
      );
    };

    const bookmarks = await this.query<{
      resource_id: string; resource_type: string; title: string; added_at: string; academic_context: string;
    }>('SELECT resource_id, resource_type, title, added_at, academic_context FROM learning_bookmarks WHERE owner_scope = ?', [owner]);
    for (const item of bookmarks) {
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      let context: Record<string, unknown> = {};
      try { context = JSON.parse(item.academic_context || '{}') as Record<string, unknown>; } catch { context = {}; }
      const domain = context.track === 'csit' ? 'csit' : 'school';
      const entityType = domain === 'csit'
        ? (item.resource_type === 'course' ? 'saved_course' : 'saved_resource')
        : 'bookmark';
      const payload = domain === 'csit'
        ? { id: item.resource_id, programmeId: String(context.programmeId || 'csit'), curriculumProfileId: String(context.curriculumProfileId || 'csit-2079-grading'), semesterNumber: Number(context.semester || 1) }
        : { resourceId: item.resource_id, resourceType: item.resource_type, title: item.title, subjectId: String(context.subjectId || ''), chapterId: String(context.chapterId || ''), savedAt: item.added_at };
      await seedIfMissing(domain, entityType, item.resource_id, payload);
    }

    const progress = await this.query<{
      resource_id: string; resource_type: string; title: string; is_completed: number;
      completed_at: string | null; updated_at: string; academic_context: string;
    }>('SELECT resource_id, resource_type, title, is_completed, completed_at, updated_at, academic_context FROM learning_progress WHERE owner_scope = ?', [owner]);
    for (const item of progress) {
      if (auth.currentUser?.uid !== uid || this.activeUid !== uid) return;
      let context: Record<string, unknown> = {};
      try { context = JSON.parse(item.academic_context || '{}') as Record<string, unknown>; } catch { context = {}; }
      const domain = item.resource_type === 'unit' && context.track === 'csit' ? 'csit' : 'school';
      const entityType = domain === 'csit' ? 'completed_unit' : 'chapter_progress';
      const payload = domain === 'csit'
        ? { id: item.resource_id, programmeId: String(context.programmeId || 'csit'), curriculumProfileId: String(context.curriculumProfileId || 'csit-2079-grading'), semesterNumber: Number(context.semester || 1) }
        : { chapterId: item.resource_id, subjectId: String(context.subjectId || ''), notesRead: item.is_completed === 1, questionsAttempted: 0, flashcardsMastered: 0, lastStudiedAt: item.completed_at || item.updated_at };
      await seedIfMissing(domain, entityType, item.resource_id, payload);
    }
  }


  private async importCsitProjection(uid: string, state: {
    courses: string[]; resources: string[]; units: string[];
    programmeId: string; curriculumProfileId: string; semester: number;
  }) {
    await this.withRemoteImport(async (transaction) => {
      const context = JSON.stringify({
        track: 'csit', programmeId: state.programmeId,
        curriculumProfileId: state.curriculumProfileId, semester: state.semester,
      });
      const cloudBookmarks = new Set([...state.courses, ...state.resources]);
      // Preserve pre-sync local CSIT rows. Record tombstones are applied by
      // storeRemoteRecord; absent legacy records are not treated as deletions.
      for (const id of cloudBookmarks) {
        const type = state.courses.includes(id) ? 'course' : 'resource';
        await transaction.executeSqlAsync(
          "INSERT INTO learning_bookmarks (owner_scope, id, resource_id, resource_type, title, added_at, academic_context) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(owner_scope, resource_id) DO UPDATE SET resource_type = excluded.resource_type, academic_context = excluded.academic_context",
          ['user:' + uid, id, id, type, id, new Date().toISOString(), context]
        );
      }

      const existingUnits = await transaction.executeSqlAsync(
        "SELECT resource_id FROM learning_progress WHERE owner_scope = ? AND resource_type = 'unit' AND json_extract(academic_context, '$.track') = 'csit'",
        ['user:' + uid]
      );
      const cloudUnits = new Set(state.units);
      for (const row of existingUnits.rows) {
        const id = String(row.resource_id || '');
        if (!cloudUnits.has(id)) {
          await transaction.executeSqlAsync(
            "UPDATE learning_progress SET is_completed = 0, completed_at = NULL, updated_at = ?, academic_context = ? WHERE owner_scope = ? AND resource_type = 'unit' AND resource_id = ?",
            [new Date().toISOString(), context, 'user:' + uid, id]
          );
        }
      }
      for (const id of cloudUnits) {
        await transaction.executeSqlAsync(
          "INSERT INTO learning_progress (owner_scope, resource_type, resource_id, title, is_completed, completed_at, updated_at, academic_context) VALUES (?, 'unit', ?, ?, 1, ?, ?, ?) ON CONFLICT(owner_scope, resource_type, resource_id) DO UPDATE SET is_completed = 1, completed_at = excluded.completed_at, updated_at = excluded.updated_at, academic_context = excluded.academic_context",
          ['user:' + uid, id, id, new Date().toISOString(), new Date().toISOString(), context]
        );
      }
    });
  }
}

export const mobileLearningSync = new MobileLearningSyncService();
