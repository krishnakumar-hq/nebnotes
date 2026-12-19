#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const repo = process.cwd();
const patcher = path.join(repo, 'scripts', 'studio_ts_patcher.mjs');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'nebnotes-studio-ts-patcher-'));

function run(mode, source, recordPath) {
  const args = [patcher, source, mode];
  if (recordPath) args.push(recordPath);
  return spawnSync(process.execPath, args, {
    cwd: repo,
    encoding: 'utf8',
    timeout: 15000,
  });
}

try {
  const source = path.join(temp, 'records.ts');
  const recordJson = path.join(temp, 'record.json');
  fs.writeFileSync(source, [
    'export const RECORDS = [',
    '  { id: "sample-1", title: "Before", sections: [{ heading: "Intro", content: "Keep" }] },',
    '];',
    '',
  ].join('\n'), 'utf8');

  let result = run('inspect', source);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  let inspection = JSON.parse(result.stdout.trim().split('\n').at(-1));
  assert.equal(inspection.ok, true);
  assert.equal(inspection.count, 1);
  assert.equal(inspection.readOnly, false);

  fs.writeFileSync(recordJson, JSON.stringify({
    id: 'sample-1',
    title: 'After',
    sections: [{ heading: 'Intro', content: 'Keep' }],
  }), 'utf8');
  result = run('update', source, recordJson);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(fs.readFileSync(source, 'utf8'), /"title": "After"/);

  fs.writeFileSync(recordJson, JSON.stringify({
    id: 'sample-2',
    title: 'Inserted',
  }), 'utf8');
  result = run('insert', source, recordJson);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  inspection = JSON.parse(run('inspect', source).stdout.trim().split('\n').at(-1));
  assert.equal(inspection.count, 2);

  result = run('insert', source, recordJson);
  assert.notEqual(result.status, 0, 'duplicate IDs must be rejected');
  assert.match(result.stdout, /Duplicate record ID/);

  const aggregate = path.join(temp, 'aggregate.ts');
  fs.writeFileSync(aggregate, 'export const RECORDS = [...IMPORTED_RECORDS];\n', 'utf8');
  inspection = JSON.parse(run('inspect', aggregate).stdout.trim().split('\n').at(-1));
  assert.equal(inspection.hasSpread, true);
  assert.equal(inspection.readOnly, true);

  console.log('Studio TypeScript AST patcher checks passed: inspect, update, insert, duplicate rejection, and spread-array detection.');
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
