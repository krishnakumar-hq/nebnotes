import {
  LEARNING_DATABASE_VERSION,
  LEARNING_MIGRATIONS,
} from './learningSchema';

export type AcademicContext = {
  track?: 'school' | 'csit';
  grade?: string;
  stream?: string;
  subjectId?: string;
  chapterId?: string;
  programmeId?: string;
  curriculumProfileId?: string;
  semester?: number;
  title?: string;
};

export type OwnerScope = 'guest' | 'blocked' | `user:${string}`;

export interface LearningSqlDatabase {
  execAsync(source: string): Promise<void>;
  runAsync(source: string, ...params: unknown[]): Promise<{ changes: number }>;
  getAllAsync<T>(source: string, ...params: unknown[]): Promise<T[]>;
  getFirstAsync<T>(source: string, ...params: unknown[]): Promise<T | null>;
  withTransactionAsync(task: (transaction: LearningSqlDatabase) => Promise<void>): Promise<void>;
}

export interface MobileBookmark {
  id: string;
  resourceId: string;
  title: string;
  type: string;
  savedAt: string;
  ownerScope: OwnerScope;
  context: AcademicContext;
}

export interface CompletedLearningItem {
  id: string;
  resourceId: string;
  resourceType: 'chapter' | 'unit';
  title: string;
  completedAt: string | null;
  updatedAt: string;
  context: AcademicContext;
}

export interface LastOpenedResource {
  resourceId: string;
  resourceType: string;
  title: string;
  openedAt: string;
  context: AcademicContext;
}

type BookmarkRow = {
  id: string;
  resource_id: string;
  resource_type: string;
  title: string;
  added_at: string;
  owner_scope: string;
  academic_context: string;
};

type ProgressRow = {
  resource_id: string;
  resource_type: 'chapter' | 'unit';
  title: string;
  completed_at: string | null;
  updated_at: string;
  academic_context: string;
};

const nowIso = () => new Date().toISOString();

function parseContext(raw: string | null | undefined): AcademicContext {
  if (!raw) return {};
  try {
    const value = JSON.parse(raw);
    return value && typeof value === 'object' && !Array.isArray(value)
      ? value as AcademicContext
      : {};
  } catch {
    return {};
  }
}

export class LearningStorageError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message);
    this.name = 'LearningStorageError';
    if (options && 'cause' in options) (this as Error & { cause?: unknown }).cause = options.cause;
  }
}

export class LearningRepository {
  private ownerScope: OwnerScope = 'guest';
  private initialized = false;
  private listeners = new Set<() => void>();

  private readonly db: LearningSqlDatabase;

  constructor(db: LearningSqlDatabase) {
    this.db = db;
  }

  async initialize(): Promise<void> {
    if (this.initialized) return;
    try {
      const integrity = await this.db.getFirstAsync<{ integrity_check: string }>('PRAGMA integrity_check');
      if (integrity && integrity.integrity_check !== 'ok') {
        throw new Error('SQLite integrity check did not return ok. Existing database was retained without automatic deletion.');
      }
      const current = await this.db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
      const installedVersion = Number(current?.user_version ?? 0);
      for (const migration of LEARNING_MIGRATIONS) {
        if (migration.version <= installedVersion) continue;
        await this.db.withTransactionAsync(async (transaction) => {
          await transaction.execAsync(migration.sql);
          await transaction.execAsync(`PRAGMA user_version = ${migration.version}`);
        });
      }
      const verified = await this.db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
      if (Number(verified?.user_version ?? 0) !== LEARNING_DATABASE_VERSION) {
        throw new Error('Learning database migration version did not advance.');
      }
      this.initialized = true;
    } catch (cause) {
      // Never silently delete or recreate a database that might contain valid
      // student work. The caller can display this error and retain the file.
      throw new LearningStorageError(
        'Local learning storage could not be opened or upgraded. Your saved data has not been automatically deleted. Please restart the app and contact support if this continues.',
        { cause },
      );
    }
  }

  private assertReady(): void {
    if (!this.initialized) throw new LearningStorageError('Local learning storage is still initializing.');
  }

  private assertWritable(): void {
    this.assertReady();
    if (this.ownerScope === 'blocked') {
      throw new LearningStorageError('Learning data is locked until the student account status is confirmed.');
    }
  }

  private assertCurrentUser(uid: string): void {
    if (!uid.trim() || this.ownerScope !== `user:${uid}`) {
      throw new LearningStorageError('Guest-data transfer is only allowed for the currently verified Firebase account.');
    }
  }

  get currentOwnerScope(): OwnerScope {
    return this.ownerScope;
  }

  setOwnerScope(scope: OwnerScope): void {
    this.assertReady();
    if (scope !== 'guest' && scope !== 'blocked' && !/^user:.+/.test(scope)) {
      throw new LearningStorageError('Invalid local learning-data owner scope.');
    }
    this.ownerScope = scope;
    this.emit();
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }

  async getBookmarks(): Promise<MobileBookmark[]> {
    this.assertReady();
    if (this.ownerScope === 'blocked') return [];
    const rows = await this.db.getAllAsync<BookmarkRow>(
      `SELECT id, resource_id, resource_type, title, added_at, owner_scope, academic_context
       FROM learning_bookmarks WHERE owner_scope = ? ORDER BY added_at DESC`,
      this.ownerScope,
    );
    return rows.map((row) => ({
      id: row.id,
      resourceId: row.resource_id,
      title: row.title,
      type: row.resource_type,
      savedAt: row.added_at,
      ownerScope: row.owner_scope as OwnerScope,
      context: parseContext(row.academic_context),
    }));
  }

  async isBookmarked(resourceId: string): Promise<boolean> {
    this.assertReady();
    if (this.ownerScope === 'blocked') return false;
    const row = await this.db.getFirstAsync<{ found: number }>(
      'SELECT 1 AS found FROM learning_bookmarks WHERE owner_scope = ? AND resource_id = ? LIMIT 1',
      this.ownerScope,
      resourceId,
    );
    return Boolean(row);
  }

  async toggleBookmark(item: {
    resourceId: string;
    title: string;
    type: string;
    context?: AcademicContext;
  }): Promise<boolean> {
    this.assertWritable();
    let saved = false;
    await this.db.withTransactionAsync(async (transaction) => {
      const existing = await transaction.getFirstAsync<{ found: number }>(
        'SELECT 1 AS found FROM learning_bookmarks WHERE owner_scope = ? AND resource_id = ? LIMIT 1',
        this.ownerScope,
        item.resourceId,
      );
      if (existing) {
        await transaction.runAsync(
          'DELETE FROM learning_bookmarks WHERE owner_scope = ? AND resource_id = ?',
          this.ownerScope,
          item.resourceId,
        );
        return;
      }

      const timestamp = nowIso();
      const result = await transaction.runAsync(
        `INSERT INTO learning_bookmarks
          (owner_scope, id, resource_id, resource_type, title, added_at, academic_context)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(owner_scope, resource_id) DO NOTHING`,
        this.ownerScope,
        item.resourceId,
        item.resourceId,
        item.type,
        item.title,
        timestamp,
        JSON.stringify(item.context ?? {}),
      );
      saved = result.changes > 0;
      if (saved && this.ownerScope === 'guest') {
        await transaction.runAsync(
          `UPDATE guest_merge_markers
           SET decision = 'pending', updated_at = ?
           WHERE decision IN ('merged', 'declined')`,
          timestamp,
        );
      }
    });
    this.emit();
    return saved;
  }

  async getCompletedItems(): Promise<CompletedLearningItem[]> {
    this.assertReady();
    if (this.ownerScope === 'blocked') return [];
    const rows = await this.db.getAllAsync<ProgressRow>(
      `SELECT resource_id, resource_type, title, completed_at, updated_at, academic_context
       FROM learning_progress
       WHERE owner_scope = ? AND is_completed = 1
       ORDER BY updated_at DESC`,
      this.ownerScope,
    );
    return rows.map((row) => ({
      id: `${row.resource_type}:${row.resource_id}`,
      resourceId: row.resource_id,
      resourceType: row.resource_type,
      title: row.title,
      completedAt: row.completed_at,
      updatedAt: row.updated_at,
      context: parseContext(row.academic_context),
    }));
  }

  async isResourceCompleted(resourceType: 'chapter' | 'unit', resourceId: string): Promise<boolean> {
    this.assertReady();
    if (this.ownerScope === 'blocked') return false;
    const row = await this.db.getFirstAsync<{ is_completed: number }>(
      `SELECT is_completed FROM learning_progress
       WHERE owner_scope = ? AND resource_type = ? AND resource_id = ? LIMIT 1`,
      this.ownerScope,
      resourceType,
      resourceId,
    );
    return row?.is_completed === 1;
  }

  async isChapterCompleted(chapterId: string): Promise<boolean> {
    return this.isResourceCompleted('chapter', chapterId);
  }

  async isUnitCompleted(unitId: string): Promise<boolean> {
    return this.isResourceCompleted('unit', unitId);
  }

  async toggleResourceCompleted(
    resourceType: 'chapter' | 'unit',
    resourceId: string,
    context: AcademicContext = {},
  ): Promise<boolean> {
    this.assertWritable();
    let completed = false;
    await this.db.withTransactionAsync(async (transaction) => {
      const row = await transaction.getFirstAsync<{ is_completed: number }>(
        `SELECT is_completed FROM learning_progress
         WHERE owner_scope = ? AND resource_type = ? AND resource_id = ? LIMIT 1`,
        this.ownerScope,
        resourceType,
        resourceId,
      );
      completed = row?.is_completed !== 1;
      const timestamp = nowIso();
      await transaction.runAsync(
        `INSERT INTO learning_progress
          (owner_scope, resource_type, resource_id, title, is_completed, completed_at, updated_at, academic_context)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(owner_scope, resource_type, resource_id) DO UPDATE SET
           title = excluded.title,
           is_completed = excluded.is_completed,
           completed_at = excluded.completed_at,
           updated_at = excluded.updated_at,
           academic_context = excluded.academic_context`,
        this.ownerScope,
        resourceType,
        resourceId,
        context.title || resourceId,
        completed ? 1 : 0,
        completed ? timestamp : null,
        timestamp,
        JSON.stringify(context),
      );
      if (completed && this.ownerScope === 'guest') {
        await transaction.runAsync(
          `UPDATE guest_merge_markers
           SET decision = 'pending', updated_at = ?
           WHERE decision IN ('merged', 'declined')`,
          timestamp,
        );
      }
    });
    this.emit();
    return completed;
  }

  async toggleChapterCompleted(chapterId: string, context: AcademicContext = {}): Promise<boolean> {
    return this.toggleResourceCompleted('chapter', chapterId, context);
  }

  async toggleUnitCompleted(unitId: string, context: AcademicContext = {}): Promise<boolean> {
    return this.toggleResourceCompleted('unit', unitId, context);
  }

  async getCompletedCount(): Promise<number> {
    this.assertReady();
    if (this.ownerScope === 'blocked') return 0;
    const row = await this.db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) AS count FROM learning_progress WHERE owner_scope = ? AND is_completed = 1',
      this.ownerScope,
    );
    return Number(row?.count ?? 0);
  }

  async recordLastOpened(item: {
    resourceId: string;
    resourceType: string;
    title: string;
    context?: AcademicContext;
  }): Promise<void> {
    this.assertWritable();
    const timestamp = nowIso();
    await this.db.withTransactionAsync(async (transaction) => {
      await transaction.runAsync(
      `INSERT INTO learning_last_opened
        (owner_scope, resource_id, resource_type, title, opened_at, academic_context)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(owner_scope) DO UPDATE SET
         resource_id = excluded.resource_id,
         resource_type = excluded.resource_type,
         title = excluded.title,
         opened_at = excluded.opened_at,
         academic_context = excluded.academic_context`,
      this.ownerScope,
      item.resourceId,
      item.resourceType,
      item.title,
      timestamp,
      JSON.stringify(item.context ?? {}),
      );
      if (this.ownerScope === 'guest') {
        await transaction.runAsync(
          `UPDATE guest_merge_markers
           SET decision = 'pending', updated_at = ?
           WHERE decision IN ('merged', 'declined')`,
          timestamp,
        );
      }
    });
    this.emit();
  }

  async getLastOpened(): Promise<LastOpenedResource | null> {
    this.assertReady();
    if (this.ownerScope === 'blocked') return null;
    const row = await this.db.getFirstAsync<{
      resource_id: string;
      resource_type: string;
      title: string;
      opened_at: string;
      academic_context: string;
    }>(
      'SELECT resource_id, resource_type, title, opened_at, academic_context FROM learning_last_opened WHERE owner_scope = ?',
      this.ownerScope,
    );
    return row ? {
      resourceId: row.resource_id,
      resourceType: row.resource_type,
      title: row.title,
      openedAt: row.opened_at,
      context: parseContext(row.academic_context),
    } : null;
  }

  async getScopeSummary(scope: OwnerScope): Promise<{ bookmarks: number; completed: number }> {
    this.assertReady();
    if (scope.startsWith('user:') && scope !== this.ownerScope) {
      throw new LearningStorageError('A different Firebase account cannot inspect this local learning-data partition.');
    }
    const [bookmarkRow, progressRow] = await Promise.all([
      this.db.getFirstAsync<{ count: number }>(
        'SELECT COUNT(*) AS count FROM learning_bookmarks WHERE owner_scope = ?',
        scope,
      ),
      this.db.getFirstAsync<{ count: number }>(
        'SELECT COUNT(*) AS count FROM learning_progress WHERE owner_scope = ? AND is_completed = 1',
        scope,
      ),
    ]);
    return {
      bookmarks: Number(bookmarkRow?.count ?? 0),
      completed: Number(progressRow?.count ?? 0),
    };
  }

  async getGuestMergeStatus(uid: string): Promise<'none' | 'pending' | 'declined' | 'merged'> {
    this.assertReady();
    this.assertCurrentUser(uid);
    const summary = await this.getScopeSummary('guest');
    const guestLastOpened = await this.db.getFirstAsync<{ resource_id: string }>(
      `SELECT resource_id FROM learning_last_opened WHERE owner_scope = 'guest' LIMIT 1`,
    );
    if (summary.bookmarks === 0 && summary.completed === 0 && !guestLastOpened) return 'none';
    const marker = await this.db.getFirstAsync<{ decision: string }>(
      'SELECT decision FROM guest_merge_markers WHERE user_uid = ? LIMIT 1',
      uid,
    );
    if (marker?.decision === 'merged' || marker?.decision === 'declined') return marker.decision;
    return 'pending';
  }

  async declineGuestMerge(uid: string): Promise<void> {
    this.assertWritable();
    this.assertCurrentUser(uid);
    await this.db.runAsync(
      `INSERT INTO guest_merge_markers (user_uid, decision, updated_at) VALUES (?, 'declined', ?)
       ON CONFLICT(user_uid) DO UPDATE SET decision = 'declined', updated_at = excluded.updated_at`,
      uid,
      nowIso(),
    );
    this.emit();
  }

  async reopenGuestMerge(uid: string): Promise<void> {
    this.assertWritable();
    this.assertCurrentUser(uid);
    await this.db.runAsync(
      `INSERT INTO guest_merge_markers (user_uid, decision, updated_at) VALUES (?, 'pending', ?)
       ON CONFLICT(user_uid) DO UPDATE SET decision = 'pending', updated_at = excluded.updated_at`,
      uid,
      nowIso(),
    );
    this.emit();
  }

  async mergeGuestIntoAccount(uid: string): Promise<{ bookmarks: number; completed: number; alreadyMerged: boolean }> {
    this.assertWritable();
    this.assertCurrentUser(uid);
    const targetScope = `user:${uid}`;
    let bookmarkCount = 0;
    let completedCount = 0;
    let alreadyMerged = false;

    await this.db.withTransactionAsync(async (transaction) => {
      const marker = await transaction.getFirstAsync<{ decision: string }>(
        'SELECT decision FROM guest_merge_markers WHERE user_uid = ? LIMIT 1',
        uid,
      );
      if (marker?.decision === 'merged') {
        alreadyMerged = true;
        return;
      }
      if (marker?.decision === 'declined') {
        throw new LearningStorageError('Guest transfer was previously declined. Review the transfer choice before retrying.');
      }

      const guestBookmarks = await transaction.getAllAsync<BookmarkRow>(
        `SELECT id, resource_id, resource_type, title, added_at, owner_scope, academic_context
         FROM learning_bookmarks WHERE owner_scope = 'guest'`,
      );
      const guestProgress = await transaction.getAllAsync<ProgressRow>(
        `SELECT resource_id, resource_type, title, completed_at, updated_at, academic_context
         FROM learning_progress WHERE owner_scope = 'guest' AND is_completed = 1`,
      );
      const guestLastOpened = await transaction.getFirstAsync<{
        resource_id: string; resource_type: string; title: string; opened_at: string; academic_context: string;
      }>(
        `SELECT resource_id, resource_type, title, opened_at, academic_context
         FROM learning_last_opened WHERE owner_scope = 'guest'`,
      );

      for (const row of guestBookmarks) {
        await transaction.runAsync(
          `INSERT INTO learning_bookmarks
            (owner_scope, id, resource_id, resource_type, title, added_at, academic_context)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(owner_scope, resource_id) DO UPDATE SET
             added_at = MIN(learning_bookmarks.added_at, excluded.added_at)`,
          targetScope, row.id, row.resource_id, row.resource_type,
          row.title, row.added_at, row.academic_context,
        );
        bookmarkCount += 1;
      }

      for (const row of guestProgress) {
        await transaction.runAsync(
          `INSERT INTO learning_progress
            (owner_scope, resource_type, resource_id, title, is_completed, completed_at, updated_at, academic_context)
           VALUES (?, ?, ?, ?, 1, ?, ?, ?)
           ON CONFLICT(owner_scope, resource_type, resource_id) DO UPDATE SET
             is_completed = MAX(learning_progress.is_completed, excluded.is_completed),
             completed_at = CASE
               WHEN learning_progress.completed_at IS NULL THEN excluded.completed_at
               WHEN excluded.completed_at IS NULL THEN learning_progress.completed_at
               ELSE MIN(learning_progress.completed_at, excluded.completed_at)
             END,
             updated_at = MAX(learning_progress.updated_at, excluded.updated_at)`,
          targetScope, row.resource_type, row.resource_id, row.title,
          row.completed_at, row.updated_at, row.academic_context,
        );
        completedCount += 1;
      }

      if (guestLastOpened) {
        await transaction.runAsync(
          `INSERT INTO learning_last_opened
            (owner_scope, resource_id, resource_type, title, opened_at, academic_context)
           VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT(owner_scope) DO UPDATE SET
             resource_id = CASE WHEN excluded.opened_at > learning_last_opened.opened_at THEN excluded.resource_id ELSE learning_last_opened.resource_id END,
             resource_type = CASE WHEN excluded.opened_at > learning_last_opened.opened_at THEN excluded.resource_type ELSE learning_last_opened.resource_type END,
             title = CASE WHEN excluded.opened_at > learning_last_opened.opened_at THEN excluded.title ELSE learning_last_opened.title END,
             opened_at = MAX(learning_last_opened.opened_at, excluded.opened_at),
             academic_context = CASE WHEN excluded.opened_at > learning_last_opened.opened_at THEN excluded.academic_context ELSE learning_last_opened.academic_context END`,
          targetScope, guestLastOpened.resource_id, guestLastOpened.resource_type,
          guestLastOpened.title, guestLastOpened.opened_at, guestLastOpened.academic_context,
        );
      }

      await transaction.runAsync(
        `INSERT INTO guest_merge_markers (user_uid, decision, updated_at) VALUES (?, 'merged', ?)
         ON CONFLICT(user_uid) DO UPDATE SET decision = 'merged', updated_at = excluded.updated_at`,
        uid,
        nowIso(),
      );
      await transaction.runAsync(`DELETE FROM learning_bookmarks WHERE owner_scope = 'guest'`);
      await transaction.runAsync(`DELETE FROM learning_progress WHERE owner_scope = 'guest'`);
      await transaction.runAsync(`DELETE FROM learning_last_opened WHERE owner_scope = 'guest'`);
    });

    if (!alreadyMerged) this.emit();
    return { bookmarks: bookmarkCount, completed: completedCount, alreadyMerged };
  }
}
