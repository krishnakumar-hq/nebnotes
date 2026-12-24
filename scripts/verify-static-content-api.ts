import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { GET as publicContent } from '../web/app/api/public-content/route';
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
    delete (globalThis as Record<string, unknown>).__MOCK_ANALYTICS_DB__;
    assert.equal((await results()).length, 1);
    assert.equal((await publicContent(request('/api/public-content?visibility=school'))).status, 503);
  } finally {
    globalThis.fetch = originalFetch;
    delete (globalThis as Record<string, unknown>).__MOCK_ANALYTICS_DB__;
    sqlite.close();
  }
  console.log('PASS: public visibility, chapter response, search hide and restore, and missing migration using isolated SQLite');
}

run().catch((error) => { console.error(error); process.exitCode = 1; });
