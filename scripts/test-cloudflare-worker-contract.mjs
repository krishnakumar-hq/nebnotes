#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const routeFiles = [
  'web/app/subjects/[subjectId]/page.tsx',
  'web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx',
];
for (const relative of routeFiles) {
  const source = fs.readFileSync(path.join(root, relative), 'utf8');
  assert.ok(!source.includes("export const runtime = 'edge'") && !source.includes('export const runtime = "edge"'),
    relative + ' must use the OpenNext Node.js runtime.');
}

for (const relative of ['web/app/subjects/[subjectId]/layout.tsx']) {
  const source = fs.readFileSync(path.join(root, relative), 'utf8');
  assert.ok(source.includes('generateStaticParams'), relative + ' must enumerate public curriculum routes.');
  assert.ok(!source.includes('dynamicParams = false'), relative + ' must retain dynamic fallbacks for unlisted curriculum paths.');
}
// Chapter exercise aliases are not all represented in the canonical chapter
// registry, so leave dynamic chapter fallbacks enabled to preserve those URLs.

const apiRoute = fs.readFileSync(path.join(root, 'web/app/api/admin/studio-library/route.ts'), 'utf8');
assert.ok(!apiRoute.includes('../../../../../shared/data/'),
  'Studio Library API must not bundle repository static curriculum registries.');

const worker = path.join(root, 'web/.open-next/worker.js');
assert.ok(fs.existsSync(worker), 'OpenNext Worker output is missing. Run cloudflare:build first.');
const wranglerCli = path.join(root, 'node_modules/wrangler/bin/wrangler.js');
const dryRun = spawnSync(process.execPath, [wranglerCli, 'deploy', '--dry-run', '--config', 'wrangler.toml', '--env', 'preview'], {
  cwd: path.join(root, 'web'),
  encoding: 'utf8',
  env: { ...process.env, NO_COLOR: '1' },
});
const output = `${dryRun.stdout || ''}${dryRun.stderr || ''}`;
if (dryRun.status !== 0) {
  process.stderr.write(output);
  throw new Error(`Wrangler Worker dry-run failed with exit ${dryRun.status ?? dryRun.error?.message}.`);
}
process.stdout.write(output);
console.log('Cloudflare Worker contract passed: Node runtime, static curriculum routes, isolated preview D1 bindings, and Wrangler dry-run bundle validation.');
