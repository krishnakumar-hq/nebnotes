import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { LEARNING_MIGRATIONS } from '../mobile/src/lib/learningSchema.ts';
import { MOBILE_SYNC_MIGRATIONS } from '../mobile/src/lib/mobileSyncSchemaDefinition.ts';

function openLearningDatabase(path = ':memory:') {
  const database = new DatabaseSync(path);
  database.exec(LEARNING_MIGRATIONS[0].sql);
  database.exec('CREATE TABLE IF NOT EXISTS learning_sync_meta (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL)');
  for (const migration of MOBILE_SYNC_MIGRATIONS) {
    for (const statement of migration.statements) database.exec(statement);
  }
  database.prepare("INSERT OR REPLACE INTO learning_sync_meta(key, value) VALUES ('device_id', 'test-device')").run();
  return database;
}

test('versioned sync schema is idempotent and preserves P4.1 learning tables', () => {
  const database = openLearningDatabase();
  for (const migration of MOBILE_SYNC_MIGRATIONS) {
    for (const statement of migration.statements) database.exec(statement);
  }
  assert.equal(database.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
  const tables = database.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().map((row) => row.name);
  for (const table of ['learning_bookmarks', 'learning_progress', 'learning_sync_outbox', 'learning_sync_records', 'learning_sync_conflicts']) {
    assert.ok(tables.includes(table), table + ' must exist');
  }
  database.close();
});

test('bookmark triggers queue add, metadata updates and deletion tombstones in local sequence', () => {
  const database = openLearningDatabase();
  database.prepare(
    'INSERT INTO learning_bookmarks (owner_scope, id, resource_id, resource_type, title, added_at, academic_context) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run('guest', 'guest-bm', 'guest-note', 'notes', 'Guest', '2027-01-02T00:00:00.000Z', '{"track":"school"}');
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM learning_sync_outbox').get().count, 0);

  database.prepare(
    'INSERT INTO learning_bookmarks (owner_scope, id, resource_id, resource_type, title, added_at, academic_context) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run('user:account-a', 'note-a', 'note-g12-phy-c01', 'notes', 'Rotational Dynamics',
    '2027-01-02T00:00:00.000Z', '{"track":"school","subjectId":"g12-sci-physics"}');
  const add = database.prepare('SELECT * FROM learning_sync_outbox ORDER BY local_sequence').get();
  assert.equal(add.owner_uid, 'account-a');
  assert.equal(add.device_id, 'test-device');
  assert.equal(add.domain, 'school');
  assert.equal(add.entity_type, 'bookmark');
  assert.equal(add.entity_id, 'note-g12-phy-c01');
  assert.equal(add.deleted, 0);
  assert.equal(JSON.parse(add.payload_json).title, 'Rotational Dynamics');

  database.prepare('UPDATE learning_bookmarks SET title = ?, added_at = ? WHERE owner_scope = ? AND resource_id = ?')
    .run('Updated title', '2027-01-02T00:05:00.000Z', 'user:account-a', 'note-g12-phy-c01');
  const updated = database.prepare('SELECT * FROM learning_sync_outbox ORDER BY local_sequence').all();
  assert.equal(updated.length, 2);
  assert.equal(JSON.parse(updated[1].payload_json).title, 'Updated title');

  database.prepare('DELETE FROM learning_bookmarks WHERE owner_scope = ? AND resource_id = ?')
    .run('user:account-a', 'note-g12-phy-c01');
  const rows = database.prepare('SELECT * FROM learning_sync_outbox ORDER BY local_sequence').all();
  assert.equal(rows.length, 3);
  assert.deepEqual(rows.map((row) => row.local_sequence), [1, 2, 3]);
  assert.equal(rows[2].deleted, 1);
  database.close();
});

test('school chapters and CSIT units create separate field-limited sync records', () => {
  const database = openLearningDatabase();
  database.prepare(
    'INSERT INTO learning_progress (owner_scope, resource_type, resource_id, title, is_completed, completed_at, updated_at, academic_context) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run('user:student-a', 'chapter', 'g12-phy-c01', 'Rotational Dynamics', 1,
    '2027-01-02T00:00:00.000Z', '2027-01-02T00:00:00.000Z',
    '{"track":"school","grade":"12","subjectId":"g12-sci-physics"}');
  const school = database.prepare("SELECT * FROM learning_sync_outbox WHERE domain = 'school'").get();
  assert.equal(school.entity_type, 'chapter_progress');
  assert.equal(JSON.parse(school.payload_json).notesRead, true);
  assert.equal(JSON.parse(school.payload_json).chapterId, 'g12-phy-c01');

  database.prepare(
    'INSERT INTO learning_progress (owner_scope, resource_type, resource_id, title, is_completed, completed_at, updated_at, academic_context) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run('user:student-a', 'unit', 'csit-s1-csc114-u1', 'Introduction to C', 1,
    '2027-01-02T00:00:00.000Z', '2027-01-02T00:00:00.000Z',
    '{"track":"csit","programmeId":"csit","curriculumProfileId":"csit-2079-grading","semester":1}');
  const csit = database.prepare("SELECT * FROM learning_sync_outbox WHERE domain = 'csit'").get();
  assert.equal(csit.entity_type, 'completed_unit');
  assert.equal(JSON.parse(csit.payload_json).id, 'csit-s1-csc114-u1');
  assert.equal(JSON.parse(csit.payload_json).semesterNumber, 1);

  database.prepare(
    'UPDATE learning_progress SET is_completed = 0, completed_at = NULL, updated_at = ? WHERE owner_scope = ? AND resource_type = ? AND resource_id = ?'
  ).run('2027-01-02T00:10:00.000Z', 'user:student-a', 'chapter', 'g12-phy-c01');
  const updated = database.prepare("SELECT * FROM learning_sync_outbox WHERE domain = 'school' ORDER BY local_sequence DESC LIMIT 1").get();
  assert.equal(JSON.parse(updated.payload_json).notesRead, false);
  database.close();
});

test('remote imports suppress outbox feedback and state plus outbox roll back atomically', () => {
  const database = openLearningDatabase();
  database.prepare("UPDATE learning_sync_meta SET value = '1' WHERE key = 'suppress_outbox'").run();
  database.prepare(
    'INSERT INTO learning_bookmarks (owner_scope, id, resource_id, resource_type, title, added_at, academic_context) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run('user:account-a', 'remote-note', 'remote-note', 'notes', 'Imported',
    '2027-01-02T00:00:00.000Z', '{"track":"school"}');
  database.prepare("UPDATE learning_sync_meta SET value = '0' WHERE key = 'suppress_outbox'").run();
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM learning_sync_outbox').get().count, 0);

  database.exec('BEGIN IMMEDIATE');
  database.prepare(
    'INSERT INTO learning_bookmarks (owner_scope, id, resource_id, resource_type, title, added_at, academic_context) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run('user:account-a', 'rollback-note', 'rollback-note', 'notes', 'Rollback',
    '2027-01-02T00:00:00.000Z', '{"track":"school"}');
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM learning_sync_outbox').get().count, 1);
  database.exec('ROLLBACK');
  assert.equal(database.prepare("SELECT COUNT(*) AS count FROM learning_bookmarks WHERE resource_id = 'rollback-note'").get().count, 0);
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM learning_sync_outbox').get().count, 0);
  database.close();
});

test('outbox retry/ack state is durable across restart and operation IDs are unique', () => {
  const directory = mkdtempSync(join(tmpdir(), 'nebnotes-p43-sync-'));
  const path = join(directory, 'learning.sqlite');
  let first;
  let reopened;
  try {
    first = openLearningDatabase(path);
    first.prepare(
      'INSERT INTO learning_bookmarks (owner_scope, id, resource_id, resource_type, title, added_at, academic_context) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run('user:account-a', 'a-note', 'a-note', 'notes', 'A', '2027-01-02T00:00:00.000Z', '{"track":"school"}');
    const operation = first.prepare('SELECT * FROM learning_sync_outbox').get();
    first.prepare("UPDATE learning_sync_outbox SET retry_count = 2, last_error = 'network', status = 'pending' WHERE operation_id = ?")
      .run(operation.operation_id);
    assert.throws(() => first.prepare(
      'INSERT INTO learning_sync_outbox (operation_id, owner_uid, device_id, domain, entity_type, entity_id, payload_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    ).run(operation.operation_id, 'account-a', 'test-device', 'school', 'bookmark', 'a-note', '{}', '2027-01-02T00:01:00.000Z'));
    first.close();
    first = null;

    reopened = openLearningDatabase(path);
    const restored = reopened.prepare('SELECT * FROM learning_sync_outbox WHERE owner_uid = ?').get('account-a');
    assert.equal(restored.operation_id, operation.operation_id);
    assert.equal(restored.retry_count, 2);
    assert.equal(restored.last_error, 'network');
    assert.equal(restored.status, 'pending');
    reopened.prepare('BEGIN IMMEDIATE').run();
    reopened.prepare(
      'INSERT INTO learning_sync_records (owner_uid, domain, entity_type, entity_id, revision, mutation_id, deleted, payload_json, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    ).run('account-a', 'school', 'bookmark', 'a-note', 1, operation.operation_id, 0, '{}', '2027-01-02T00:02:00.000Z');
    reopened.prepare('DELETE FROM learning_sync_outbox WHERE operation_id = ?').run(operation.operation_id);
    reopened.prepare('COMMIT').run();
    assert.equal(reopened.prepare('SELECT COUNT(*) AS count FROM learning_sync_outbox').get().count, 0);
    assert.equal(reopened.prepare('SELECT revision FROM learning_sync_records WHERE owner_uid = ?').get('account-a').revision, 1);
  } finally {
    first?.close();
    reopened?.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test('outbox records remain partitioned by Firebase UID across account switching', () => {
  const database = openLearningDatabase();
  for (const uid of ['account-a', 'account-b']) {
    database.prepare(
      'INSERT INTO learning_bookmarks (owner_scope, id, resource_id, resource_type, title, added_at, academic_context) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run('user:' + uid, uid + '-note', uid + '-note', 'notes', uid,
      '2027-01-02T00:00:00.000Z', '{"track":"school"}');
  }
  const owners = database.prepare('SELECT DISTINCT owner_uid FROM learning_sync_outbox ORDER BY owner_uid').all().map((row) => row.owner_uid);
  assert.deepEqual(owners, ['account-a', 'account-b']);
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM learning_sync_outbox WHERE owner_uid = ?').get('account-a').count, 1);
  database.close();
});
