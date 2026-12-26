import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { GET as publicContent } from '../web/app/api/public-content/route';
import { GET as mcqs } from '../web/app/api/published-mcqs/route';
import { GET as schoolNote } from '../web/app/api/school-static-note/route';
import { EDITOR_SCHOOL_NOTES } from '../shared/data/editorGeneratedSchoolNotes';
import { EDITOR_STUDIO_SCHOOL_NOTES } from '../shared/data/editorGeneratedStudioSchoolNotes';
import { GET as search } from '../web/app/api/search/route';

async function run() {
  const sqlite = new DatabaseSync(':memory:');
  const migrations = path.join(__dirname, '../migrations');
  const files = readdirSync(migrations).filter((name) => name.endsWith('.sql')).sort();
  for (const name of files) if (!name.startsWith('0014_')) sqlite.exec(readFileSync(path.join(migrations, name), 'utf8'));
  const binding = {
    prepare(sql: string) {
      let values: (string | number | null)[] = [];
      const statement = {
        bind(...args: (string | number | null)[]) { values = args; return statement; },
        async all() {
          const ordered: (string | number | null)[] = [];
          const normalized = sql.replace(/\?(\d+)/g, (_, index: string) => { ordered.push(values[Number(index) - 1]); return '?'; });
          return { success: true, results: sqlite.prepare(normalized).all(...(ordered.length ? ordered : values)) };
        },
        async first() { return (await statement.all()).results[0] || null; },
      };
      return statement;
    },
  };
  (globalThis as Record<string, unknown>).__MOCK_ANALYTICS_DB__ = binding;
  const request = (url: string) => new NextRequest('http://localhost' + url);
  const visibility = async () => (await (await publicContent(request('/api/public-content?visibility=school'))).json()) as { hiddenStaticContentIds: string[] };
  assert.deepEqual((await visibility()).hiddenStaticContentIds, []);
  sqlite.exec(readFileSync(path.join(migrations, '0014_static_content_visibility_overrides.sql'), 'utf8'));
  sqlite.exec(`INSERT INTO managed_static_content_visibility VALUES
    ('editor-content/test.note.json','draft-300dda7be3fb','chapter','g12-phy-c01',0,'local',NULL,'now')`);
  assert.deepEqual((await visibility()).hiddenStaticContentIds, ['draft-300dda7be3fb']);
  const chapter = await publicContent(request('/api/public-content?destinationType=chapter&destinationId=g12-phy-c01'));
  assert.deepEqual(((await chapter.json()) as { hiddenStaticContentIds: string[] }).hiddenStaticContentIds, ['draft-300dda7be3fb']);
  const source = [...EDITOR_SCHOOL_NOTES, ...EDITOR_STUDIO_SCHOOL_NOTES].find((note) => note.id === 'draft-300dda7be3fb');
  assert.ok(source, 'Expected the school visibility fixture');
  const noteUrl = '/api/school-static-note?chapterId=' + encodeURIComponent(source.chapterId) + '&subjectId=' + encodeURIComponent(source.subjectId);
  const noteResult = async () => (await (await schoolNote(request(noteUrl))).json()) as { controlled: boolean; note: { id: string } | null };
  assert.deepEqual(await noteResult(), { controlled: true, note: null });
  const subjectUrl = '/api/school-static-note?subjectId=' + encodeURIComponent(source.subjectId);
  const subjectResult = async () => (await (await schoolNote(request(subjectUrl))).json()) as { notes: { id: string }[] };
  assert.ok(!(await subjectResult()).notes.some((note) => note.id === source.id));
  const mcqMetadata = JSON.stringify({ mcqA: 'One', mcqB: 'Two', mcqC: 'Three', mcqD: 'Four', mcqCorrect: 'B', mcqExplanation: 'Explanation' });
  const insertMcq = sqlite.prepare(`INSERT INTO managed_site_content
    (id,content_type,destination_type,destination_id,title,body,status,created_by_uid,updated_by_uid,created_at,updated_at,subtype,metadata_json)
    VALUES (?,'question','chapter','g12-phy-c01','Test','A unique prompt',?,'test','test','now','now','mcq',?)`);
  insertMcq.run('managed-mcq-test', 'draft', mcqMetadata);
  const mcqUrl = '/api/published-mcqs?programme=school&grade=12&subjectId=g12-sci-physics&chapterId=g12-phy-c01';
  const mcqResult = async () => (await (await mcqs(request(mcqUrl))).json()) as { items: Array<Record<string, unknown>> };
  assert.ok(!(await mcqResult()).items.some((item) => item.id === 'managed-mcq-test'));
  sqlite.exec("UPDATE managed_site_content SET status='published' WHERE id='managed-mcq-test'");
  const visibleMcq = (await mcqResult()).items.find((item) => item.id === 'managed-mcq-test');
  assert.ok(visibleMcq);
  assert.equal('correctOptionKey' in visibleMcq, false);
  assert.equal('mcqExplanation' in visibleMcq, false);
  const publicChapter = await publicContent(request('/api/public-content?destinationType=chapter&destinationId=g12-phy-c01'));
  const publicItems = ((await publicChapter.json()) as { items: Array<{ id: string }> }).items;
  assert.ok(!publicItems.some((item) => item.id === 'managed-mcq-test'));
  assert.throws(() => insertMcq.run('managed-mcq-duplicate', 'draft', mcqMetadata), /UNIQUE/);
  sqlite.exec("UPDATE managed_site_content SET status='unpublished' WHERE id='managed-mcq-test'");
  assert.ok(!(await mcqResult()).items.some((item) => item.id === 'managed-mcq-test'));
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => Response.json([
    { id: 'draft-300dda7be3fb', t: 'Rotational Dynamics', sn: '', k: '', c: 'notes', l: 'school', u: '/', sid: 'g12-sci-physics' },
    { id: 'unrelated-legacy-note', t: 'Rotational Dynamics revision', sn: '', k: '', c: 'notes', l: 'school', u: '/' },
  ]);
  try {
    const results = async () => ((await (await search(request('/api/search?q=Rotational%20Dynamics'))).json()) as { results: unknown[] }).results;
    assert.equal((await results()).length, 1);
    sqlite.exec('UPDATE managed_static_content_visibility SET is_visible=1');
    assert.deepEqual((await visibility()).hiddenStaticContentIds, []);
    assert.equal((await results()).length, 2);
    assert.equal((await noteResult()).note?.id, source.id);
    assert.ok((await subjectResult()).notes.some((note) => note.id === source.id));
    const controlled = JSON.parse(readFileSync(path.join(__dirname, '../shared/data/controlledSearchIndex.generated.json'), 'utf8')) as Array<{ id: string; t: string; l: string }>;
    const csit = controlled.find((item) => item.l === 'bachelors');
    assert.ok(csit, 'Expected a controlled public CSIT resource');
    sqlite.exec(`INSERT INTO managed_bachelor_content
      (id,programme_id,curriculum_profile_id,semester_number,course_id,course_code,resource_type,title,content,status,
       created_by_uid,updated_by_uid,created_at,updated_at)
      VALUES ('test-csit-copy','csit','profile',1,'course','CSC','notes','Title','Text','draft','test','test','now','now')`);
    const insertLink = sqlite.prepare('INSERT INTO managed_csit_source_links VALUES (?, ?, 0, ?, ?)');
    insertLink.run(csit.id, 'test-csit-copy', 'test', 'now');
    const csitResults = async () => ((await (await search(request('/api/search?q=' + encodeURIComponent(csit.t)))).json()) as { results: Array<{ id: string }> }).results;
    assert.ok(!(await csitResults()).some((item) => item.id === csit.id));
    sqlite.exec("UPDATE managed_csit_source_links SET is_visible=1");
    assert.ok((await csitResults()).some((item) => item.id === csit.id));
    delete (globalThis as Record<string, unknown>).__MOCK_ANALYTICS_DB__;
    assert.equal((await results()).length, 1);
    assert.equal((await publicContent(request('/api/public-content?visibility=school'))).status, 503);
    assert.equal((await schoolNote(request(noteUrl))).status, 503);
  } finally {
    globalThis.fetch = originalFetch;
    delete (globalThis as Record<string, unknown>).__MOCK_ANALYTICS_DB__;
    sqlite.close();
  }
  console.log('PASS: public visibility, chapter response, search hide and restore, and missing migration using isolated SQLite');
}

run().catch((error) => { console.error(error); process.exitCode = 1; });
