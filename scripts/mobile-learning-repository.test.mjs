import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import {
  LearningRepository,
  LearningStorageError,
} from '../mobile/src/lib/learningRepository.ts';

class NodeSqliteDatabase {
  database;
  failOnSql = null;

  constructor(databasePath = ':memory:') {
    this.database = new DatabaseSync(databasePath);
  }

  async execAsync(source) {
    this.database.exec(source);
  }

  async runAsync(source, ...params) {
    if (this.failOnSql && source.includes(this.failOnSql)) {
      this.failOnSql = null;
      throw new Error('Injected failure to verify transaction rollback.');
    }
    const result = this.database.prepare(source).run(...params);
    return { changes: Number(result.changes) };
  }

  async getAllAsync(source, ...params) {
    return this.database.prepare(source).all(...params);
  }

  async getFirstAsync(source, ...params) {
    return this.database.prepare(source).get(...params) ?? null;
  }

  async withTransactionAsync(task) {
    this.database.exec('BEGIN IMMEDIATE');
    try {
      await task(this);
      this.database.exec('COMMIT');
    } catch (error) {
      this.database.exec('ROLLBACK');
      throw error;
    }
  }

  injectFailureOn(sqlFragment) {
    this.failOnSql = sqlFragment;
  }

  close() {
    this.database.close();
  }
}

async function createRepository(database = new NodeSqliteDatabase()) {
  const repository = new LearningRepository(database);
  await repository.initialize();
  return { repository, database };
}

test('SQLite migration and bookmark survive closing the database and opening it from a fresh connection', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'nebnotes-p4-sqlite-'));
  const databasePath = join(directory, 'learning.sqlite');
  let firstDatabase;
  let reopenedDatabase;

  try {
    firstDatabase = new NodeSqliteDatabase(databasePath);
    const firstRepository = new LearningRepository(firstDatabase);
    await firstRepository.initialize();
    firstRepository.setOwnerScope('guest');

    assert.equal(await firstRepository.toggleBookmark({
      resourceId: 'note-g12-phy-c01',
      title: 'Rotational Dynamics',
      type: 'notes',
      context: { track: 'school', grade: '12', stream: 'science', subjectId: 'g12-sci-physics' },
    }), true);

    assert.equal(await firstRepository.isBookmarked('note-g12-phy-c01'), true);
    assert.equal(await firstDatabase.getFirstAsync('PRAGMA user_version').then((row) => row?.user_version), 1);
    firstDatabase.close();
    firstDatabase = null;

    // Simulate a new application process with a new native SQLite connection.
    reopenedDatabase = new NodeSqliteDatabase(databasePath);
    const reopenedRepository = new LearningRepository(reopenedDatabase);
    await reopenedRepository.initialize();
    reopenedRepository.setOwnerScope('guest');

    const saved = await reopenedRepository.getBookmarks();
    assert.equal(saved.length, 1);
    assert.equal(saved[0].title, 'Rotational Dynamics');
    assert.equal(saved[0].context.track, 'school');
    assert.equal(saved[0].context.grade, '12');
    assert.equal(await reopenedRepository.isBookmarked('note-g12-phy-c01'), true);
    assert.equal(await reopenedDatabase.getFirstAsync('PRAGMA user_version').then((row) => row?.user_version), 1);
  } finally {
    firstDatabase?.close();
    reopenedDatabase?.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test('bookmark toggle adds and removes one stable resource ID without duplicate rows', async () => {
  const { repository, database } = await createRepository();
  repository.setOwnerScope('guest');
  const item = { resourceId: 'note-g12-phy-c02', title: 'Work and Energy', type: 'notes' };

  assert.equal(await repository.toggleBookmark(item), true);
  assert.equal(await repository.toggleBookmark(item), false);
  assert.equal((await repository.getBookmarks()).length, 0);

  await repository.toggleBookmark(item);
  await database.runAsync(
    `INSERT INTO learning_bookmarks
      (owner_scope, id, resource_id, resource_type, title, added_at, academic_context)
     VALUES ('guest', 'duplicate', ?, 'notes', 'Duplicate', '2027-01-01T00:00:00.000Z', '{}')
     ON CONFLICT(owner_scope, resource_id) DO NOTHING`,
    item.resourceId,
  );
  assert.equal((await repository.getBookmarks()).length, 1);
  database.close();
});

test('completed chapters and CSIT units persist with separate academic context', async () => {
  const { repository, database } = await createRepository();
  repository.setOwnerScope('user:student-a');

  assert.equal(await repository.toggleChapterCompleted('g12-phy-c01', {
    track: 'school', grade: '12', stream: 'science', subjectId: 'g12-sci-physics', title: 'Rotational Dynamics',
  }), true);
  assert.equal(await repository.toggleUnitCompleted('csit-s1-csc114-u1', {
    track: 'csit', programmeId: 'csit', curriculumProfileId: 'csit-2079-grading',
    semester: 1, subjectId: 'csc114', title: 'Introduction to C',
  }), true);

  const completed = await repository.getCompletedItems();
  assert.equal(completed.length, 2);
  assert.ok(completed.some((item) => item.context.track === 'school' && item.context.grade === '12'));
  assert.ok(completed.some((item) => item.context.track === 'csit' && item.context.semester === 1));
  assert.equal(await repository.getCompletedCount(), 2);

  assert.equal(await repository.toggleChapterCompleted('g12-phy-c01'), false);
  assert.equal(await repository.getCompletedCount(), 1);
  database.close();
});

test('guest, account A and account B partitions remain isolated through account switches', async () => {
  const { repository, database } = await createRepository();
  repository.setOwnerScope('guest');
  await repository.toggleBookmark({ resourceId: 'guest-note', title: 'Guest note', type: 'notes' });
  await repository.toggleChapterCompleted('guest-chapter');

  repository.setOwnerScope('user:account-a');
  await repository.toggleBookmark({ resourceId: 'a-note', title: 'A note', type: 'notes' });
  await repository.toggleChapterCompleted('a-chapter');

  repository.setOwnerScope('user:account-b');
  assert.deepEqual(await repository.getBookmarks(), []);
  assert.equal(await repository.getCompletedCount(), 0);
  await repository.toggleBookmark({ resourceId: 'b-note', title: 'B note', type: 'notes' });

  repository.setOwnerScope('user:account-a');
  assert.deepEqual((await repository.getBookmarks()).map((item) => item.resourceId), ['a-note']);
  assert.equal(await repository.getCompletedCount(), 1);

  repository.setOwnerScope('guest');
  assert.deepEqual((await repository.getBookmarks()).map((item) => item.resourceId), ['guest-note']);
  assert.equal(await repository.getCompletedCount(), 1);
  database.close();
});

test('guest data merge is explicit, deduplicated, timestamp-preserving and idempotent', async () => {
  const { repository, database } = await createRepository();
  repository.setOwnerScope('guest');
  await repository.toggleBookmark({
    resourceId: 'shared-note',
    title: 'Guest copy',
    type: 'notes',
    context: { track: 'school', grade: '11' },
  });
  await repository.toggleBookmark({ resourceId: 'guest-only', title: 'Guest only', type: 'notes' });
  await repository.toggleChapterCompleted('guest-chapter', {
    track: 'school', grade: '11', title: 'Guest chapter',
  });
  await repository.recordLastOpened({
    resourceId: 'guest-only',
    resourceType: 'notes',
    title: 'Guest only',
    context: { track: 'school', grade: '11' },
  });

  repository.setOwnerScope('user:account-a');
  const originalTimestamp = '2026-12-30T10:00:00.000Z';
  await database.runAsync(
    `INSERT INTO learning_bookmarks
      (owner_scope, id, resource_id, resource_type, title, added_at, academic_context)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    'user:account-a', 'account-copy', 'shared-note', 'notes', 'Account copy', originalTimestamp, '{}',
  );

  const status = await repository.getGuestMergeStatus('account-a');
  assert.equal(status, 'pending');
  const result = await repository.mergeGuestIntoAccount('account-a');
  assert.deepEqual(result, { bookmarks: 2, completed: 1, alreadyMerged: false });

  const merged = await repository.getBookmarks();
  assert.equal(merged.length, 2);
  const shared = merged.find((item) => item.resourceId === 'shared-note');
  assert.equal(shared?.savedAt, originalTimestamp);
  assert.equal(shared?.title, 'Account copy');
  assert.equal(await repository.getCompletedCount(), 1);
  assert.equal(await repository.getGuestMergeStatus('account-a'), 'merged');

  repository.setOwnerScope('guest');
  assert.equal((await repository.getBookmarks()).length, 2, 'Guest bookmarks remain until cloud acknowledgement.');
  assert.equal(await repository.getCompletedCount(), 1, 'Guest progress remains until cloud acknowledgement.');
  repository.setOwnerScope('user:account-a');

  const retry = await repository.mergeGuestIntoAccount('account-a');
  assert.deepEqual(retry, { bookmarks: 0, completed: 0, alreadyMerged: true });

  repository.setOwnerScope('user:account-b');
  assert.equal(await repository.getBookmarks().then((items) => items.length), 0);
  database.close();
});

test('declining guest merge retains guest records and never merges into the account', async () => {
  const { repository, database } = await createRepository();
  repository.setOwnerScope('guest');
  await repository.toggleBookmark({ resourceId: 'guest-private', title: 'Keep separate', type: 'notes' });

  repository.setOwnerScope('user:account-a');
  assert.equal(await repository.getGuestMergeStatus('account-a'), 'pending');
  await repository.declineGuestMerge('account-a');
  assert.equal(await repository.getGuestMergeStatus('account-a'), 'declined');
  assert.equal((await repository.getBookmarks()).length, 0);

  repository.setOwnerScope('guest');
  assert.equal((await repository.getBookmarks()).length, 1);
  database.close();
});

test('failed guest merge rolls back all writes and allows a safe retry', async () => {
  const database = new NodeSqliteDatabase();
  const repository = new LearningRepository(database);
  await repository.initialize();
  repository.setOwnerScope('guest');
  await repository.toggleBookmark({ resourceId: 'guest-note', title: 'Guest note', type: 'notes' });
  await repository.toggleChapterCompleted('guest-chapter');
  repository.setOwnerScope('user:account-a');

  database.injectFailureOn("INSERT INTO learning_progress");
  await assert.rejects(
    repository.mergeGuestIntoAccount('account-a'),
    /Injected failure/,
  );

  assert.equal((await repository.getBookmarks()).length, 0);
  assert.equal(await repository.getCompletedCount(), 0);
  repository.setOwnerScope('guest');
  assert.equal((await repository.getBookmarks()).length, 1);
  assert.equal(await repository.getCompletedCount(), 1);

  repository.setOwnerScope('user:account-a');
  const retried = await repository.mergeGuestIntoAccount('account-a');
  assert.equal(retried.alreadyMerged, false);
  assert.equal((await repository.getBookmarks()).length, 1);
  assert.equal(await repository.getCompletedCount(), 1);
  database.close();
});

test('an unconfirmed owner cannot transfer or inspect another Firebase UID partition', async () => {
  const { repository, database } = await createRepository();
  repository.setOwnerScope('user:account-a');
  await repository.toggleBookmark({ resourceId: 'a-note', title: 'A note', type: 'notes' });

  await assert.rejects(repository.mergeGuestIntoAccount('account-b'), /currently verified Firebase account/);
  repository.setOwnerScope('blocked');
  assert.deepEqual(await repository.getBookmarks(), []);
  assert.equal(await repository.getCompletedCount(), 0);
  await assert.rejects(
    repository.toggleBookmark({ resourceId: 'blocked-note', title: 'Blocked', type: 'notes' }),
    /locked until the student account status is confirmed/,
  );
  database.close();
});

test('database integrity failures are surfaced without dropping existing records', async () => {
  class CorruptDatabase extends NodeSqliteDatabase {
    async getFirstAsync(sql, ...params) {
      if (sql === 'PRAGMA integrity_check') return { integrity_check: 'malformed' };
      return super.getFirstAsync(sql, ...params);
    }
  }

  const database = new CorruptDatabase();
  const repository = new LearningRepository(database);
  await assert.rejects(repository.initialize(), (error) => {
    assert.ok(error instanceof LearningStorageError);
    return true;
  });
  assert.equal(database.database.prepare('SELECT 1 AS kept').get()?.kept, 1);
  database.close();
});


test('guest data added after a prior merge reopens the explicit merge decision', async () => {
  const { repository, database } = await createRepository();
  repository.setOwnerScope('guest');
  await repository.toggleBookmark({ resourceId: 'first-guest', title: 'First guest item', type: 'notes' });
  repository.setOwnerScope('user:account-a');
  const first = await repository.mergeGuestIntoAccount('account-a');
  assert.equal(first.alreadyMerged, false);
  assert.equal((await repository.getBookmarks()).length, 1);

  repository.setOwnerScope('guest');
  await repository.toggleChapterCompleted('new-guest-chapter', {
    track: 'school', grade: '12', title: 'New guest chapter',
  });
  repository.setOwnerScope('user:account-a');
  assert.equal(await repository.getGuestMergeStatus('account-a'), 'pending');
  const second = await repository.mergeGuestIntoAccount('account-a');
  assert.equal(second.alreadyMerged, false);
  assert.equal(second.completed, 1);
  assert.equal(await repository.getCompletedCount(), 1);
  database.close();
});

test('transaction failure does not advance the database migration version', async () => {
  class FailingMigrationDatabase extends NodeSqliteDatabase {
    async execAsync(source) {
      if (source.includes('CREATE TABLE IF NOT EXISTS learning_progress')) {
        throw new Error('Injected migration failure.');
      }
      return super.execAsync(source);
    }
  }

  const database = new FailingMigrationDatabase();
  const repository = new LearningRepository(database);
  await assert.rejects(repository.initialize(), /Local learning storage could not be opened or upgraded/);
  const version = await database.getFirstAsync('PRAGMA user_version');
  assert.equal(version?.user_version, 0);
  database.close();
});
