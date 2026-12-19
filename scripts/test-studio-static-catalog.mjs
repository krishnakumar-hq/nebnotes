#!/usr/bin/env node
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const repo = process.cwd();
const runner = path.join(repo, 'scripts', 'run-tsx.cjs');
const exporter = path.join(repo, 'scripts', 'export-studio-static-catalog.ts');
const result = spawnSync(process.execPath, [runner, exporter, '--json'], {
  cwd: repo,
  encoding: 'utf8',
  timeout: 90000,
  maxBuffer: 128 * 1024 * 1024,
});
assert.equal(result.status, 0, result.stderr || result.stdout || 'Static catalogue export failed.');

const payload = JSON.parse(result.stdout);
assert.equal(payload.schemaVersion, 1);
assert.ok(Array.isArray(payload.items));
assert.ok(payload.items.length > 0, 'Expected at least one repository-backed static record.');

const keys = new Set();
const sources = new Set();
const types = new Set();
for (const item of payload.items) {
  assert.ok(item.id, 'Every static item requires an ID.');
  assert.ok(item.contentType, 'Every static item requires a content type.');
  assert.ok(['static', 'server-static'].includes(item.source), 'Static source must be explicit.');
  assert.ok(item._rawRecord && item._rawRecord.id === item.id, 'Full original record must remain available for lossless editing.');
  const key = item.id + '\\u0000' + item.contentType;
  assert.ok(!keys.has(key), 'Duplicate static record ID/type: ' + item.id + ' (' + item.contentType + ')');
  keys.add(key);
  sources.add(item.source);
  types.add(item.contentType);
}
assert.ok(sources.has('static'), 'Expected public static registry records.');
assert.ok(types.has('mcq') || types.has('question'), 'Expected the school question registry.');
assert.ok(types.has('notice'), 'Expected the public notices registry.');
assert.ok(types.has('result'), 'Expected the public results registry.');

console.log('Studio static catalogue checks passed: ' + payload.items.length + ' records, full source snapshots, unique IDs, notices, results and question registries.');
