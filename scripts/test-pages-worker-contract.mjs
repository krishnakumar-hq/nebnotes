#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const routeFiles = [
  'web/app/subjects/[subjectId]/page.tsx',
  'web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx',
];
for (const relative of routeFiles) {
  const source = fs.readFileSync(path.join(root, relative), 'utf8');
  assert.ok(!source.includes("from 'next/dynamic'") && !source.includes('from "next/dynamic"'),
    relative + ' must not use next/dynamic in the Cloudflare Pages Edge runtime.');
  assert.ok(!/\bdynamic\s*\(/.test(source),
    relative + ' still contains a next/dynamic call.');
}

const apiRoute = fs.readFileSync(path.join(root, 'web/app/api/admin/studio-library/route.ts'), 'utf8');
assert.ok(!apiRoute.includes('../../../../../shared/data/'),
  'Studio Library Edge API must not bundle repository static curriculum registries.');

const workerDir = path.join(root, 'web/.vercel/output/static/_worker.js');
assert.ok(fs.existsSync(workerDir), 'Cloudflare Pages worker output is missing. Run pages:build before this check.');

let totalBytes = 0;
let fileCount = 0;
function visit(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      visit(full);
    } else if (entry.isFile() && entry.name !== 'nop-build-log.json') {
      totalBytes += fs.statSync(full).size;
      fileCount += 1;
    }
  }
}
visit(workerDir);

const limitBytes = 25 * 1024 * 1024;
const mib = (totalBytes / (1024 * 1024)).toFixed(2);
assert.ok(totalBytes <= limitBytes,
  'Cloudflare Pages Worker output is ' + mib + ' MiB, above the 25 MiB Pages Functions limit.');
console.log('Cloudflare Pages worker contract passed: no edge next/dynamic routes, no static registry in the API bundle, ' +
  fileCount + ' Worker files, ' + mib + ' MiB / 25 MiB.');
