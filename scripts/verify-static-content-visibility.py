"""Exercise the CMS migrations in an isolated, in-memory SQLite database."""

import json
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
db = sqlite3.connect(':memory:')
for migration in sorted((ROOT / 'migrations').glob('*.sql')):
    if migration.name.startswith('0014_'):
        break
    db.executescript(migration.read_text(encoding='utf-8-sig'))

try:
    db.execute('SELECT source_content_id FROM managed_static_content_visibility')
    raise AssertionError('Visibility table unexpectedly exists before migration')
except sqlite3.OperationalError as error:
    assert 'no such table' in str(error)

db.executescript((ROOT / 'migrations/0014_static_content_visibility_overrides.sql').read_text(encoding='utf-8-sig'))
columns = {row[1] for row in db.execute('PRAGMA table_info(managed_static_content_visibility)')}
assert {'source_identifier', 'source_content_id', 'destination_type', 'destination_id', 'is_visible', 'updated_by_uid', 'updated_at'} <= columns
indexes = {row[1] for row in db.execute('PRAGMA index_list(managed_site_content)')}
assert 'idx_managed_content_static_source' in indexes
assert db.execute("SELECT name FROM sqlite_master WHERE name='idx_managed_static_visibility_history_source'").fetchone()

source = 'editor-content/test.note.json'
metadata = json.dumps({'sourceType': 'static-json', 'sourceIdentifier': source})

def insert_content(content_id, status='draft'):
    db.execute('''INSERT INTO managed_site_content
      (id,content_type,destination_type,destination_id,title,body,status,version,
       created_by_uid,updated_by_uid,created_at,updated_at,metadata_json)
      VALUES (?,'note','chapter','test-chapter','Test','Original text',?,1,'owner','owner','now','now',?)''',
      (content_id, status, metadata))

def visibility(visible):
    previous = db.execute('SELECT is_visible FROM managed_static_content_visibility WHERE source_identifier=?', (source,)).fetchone()
    db.execute('''INSERT INTO managed_static_content_visibility
      (source_identifier,source_content_id,destination_type,destination_id,is_visible,updated_by_uid,updated_at)
      VALUES (?,?,'chapter','test-chapter',?,'owner','now')
      ON CONFLICT(source_identifier) DO UPDATE SET is_visible=excluded.is_visible''', (source, 'note-id', visible))
    db.execute('''INSERT INTO managed_static_content_visibility_history
      (source_identifier,source_content_id,previous_visible,next_visible,actor_uid,created_at)
      VALUES (?,?,?,?,'owner','now')''', (source, 'note-id', previous[0] if previous else None, visible))

def rejects(operation, message):
    try:
        operation()
    except sqlite3.IntegrityError as error:
        assert message in str(error), str(error)
    else:
        raise AssertionError('Expected database constraint to reject operation')

insert_content('managed-1')
rejects(lambda: insert_content('managed-2'), 'UNIQUE constraint failed')
rejects(lambda: db.execute("UPDATE managed_site_content SET status='published' WHERE id='managed-1'"), 'static source must be hidden')
rejects(lambda: insert_content('managed-3', 'published'), 'static source must be hidden')
visibility(0)
db.execute("UPDATE managed_site_content SET status='published' WHERE id='managed-1'")
rejects(lambda: visibility(1), 'unpublish the managed copy')
db.execute("UPDATE managed_site_content SET status='unpublished' WHERE id='managed-1'")
visibility(1)
assert db.execute('SELECT previous_visible,next_visible FROM managed_static_content_visibility_history ORDER BY id').fetchall() == [(None, 0), (0, 1)]
assert db.execute("SELECT body FROM managed_site_content WHERE id='managed-1'").fetchone() == ('Original text',)
assert db.execute('SELECT is_visible FROM managed_static_content_visibility WHERE source_identifier=?', (source,)).fetchone() == (1,)
rejects(lambda: db.execute('UPDATE managed_static_content_visibility SET is_visible=2'), 'CHECK constraint failed')
# Exercise the same guards with a real Physics source identifier and MCQ subtype.
for migration in sorted((ROOT / 'migrations').glob('001[5-6]_*.sql')):
    db.executescript(migration.read_text(encoding='utf-8-sig'))
physics_id = 'physics:g11-phy-c25:mcq-25-1'
physics_metadata = json.dumps({'sourceType': 'static-json', 'sourceIdentifier': physics_id,
                               'mcqA': 'One', 'mcqB': 'Two', 'mcqC': 'Three', 'mcqD': 'Four', 'mcqCorrect': 'B'})
db.execute('''INSERT INTO managed_site_content
  (id,content_type,destination_type,destination_id,title,body,status,version,created_by_uid,updated_by_uid,
   created_at,updated_at,subtype,metadata_json)
  VALUES ('physics-managed','question','chapter','g11-phy-c25','Question','Prompt','draft',1,'owner','owner','now','now','mcq',?)''',
  (physics_metadata,))
rejects(lambda: db.execute("UPDATE managed_site_content SET status='published' WHERE id='physics-managed'"), 'static source must be hidden')
db.execute('''INSERT INTO managed_static_content_visibility
  (source_identifier,source_content_id,destination_type,destination_id,is_visible,updated_by_uid,updated_at)
  VALUES (?,?,'chapter','g11-phy-c25',0,'owner','now')''', (physics_id, physics_id))
db.execute("UPDATE managed_site_content SET status='published' WHERE id='physics-managed'")
rejects(lambda: db.execute('UPDATE managed_static_content_visibility SET is_visible=1 WHERE source_identifier=?', (physics_id,)), 'unpublish the managed copy')
db.execute("UPDATE managed_site_content SET status='unpublished' WHERE id='physics-managed'")
db.execute('UPDATE managed_static_content_visibility SET is_visible=1 WHERE source_identifier=?', (physics_id,))
assert db.execute("SELECT body FROM managed_site_content WHERE id='physics-managed'").fetchone() == ('Prompt',)
rejects(lambda: db.execute('''INSERT INTO managed_site_content
  (id,content_type,destination_type,destination_id,title,body,status,version,created_by_uid,updated_by_uid,
   created_at,updated_at,subtype,metadata_json)
  VALUES ('physics-duplicate','question','chapter','g11-phy-c25','Question','Prompt','draft',1,'owner','owner','now','now','mcq',?)''',
  (physics_metadata,)), 'UNIQUE constraint failed')

print(f'PASS: migrations 0001–0016, schema, indexes, duplicate and publication guards, visibility history and restore (SQLite {sqlite3.sqlite_version}, memory only)')
db.close()
