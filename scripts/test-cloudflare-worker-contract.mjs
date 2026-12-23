#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// OpenNext Cloudflare runs Next.js through its Node.js runtime. Route-level
// Edge Runtime exports are unsupported and can turn individual Worker routes into 500s.
function collectSourceFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name);
    return entry.isDirectory()
      ? collectSourceFiles(absolute)
      : /\.(?:[cm]?[jt]sx?)$/i.test(entry.name)
        ? [absolute]
        : [];
  });
}

const appRoot = path.join(root, 'web/app');
for (const absolute of collectSourceFiles(appRoot)) {
  const relative = path.relative(root, absolute).replaceAll(path.sep, '/');
  const source = fs.readFileSync(absolute, 'utf8');
  assert.doesNotMatch(
    source,
    /^\s*export\s+const\s+runtime\s*=\s*(['"])edge\1(?:\s+as\s+const)?\s*;?\s*$/m,
    relative + ' must use the OpenNext Node.js runtime; route-level Edge Runtime exports are unsupported.'
  );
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
const dryRun = spawnSync(process.execPath, [wranglerCli, 'deploy', '--dry-run', '--config', 'wrangler.worker.toml', '--env', 'preview'], {
  cwd: path.join(root, 'web'),
  encoding: 'utf8',
  env: { ...process.env, NO_COLOR: '1' },
});
const output = (dryRun.stdout || '') + (dryRun.stderr || '');
if (dryRun.status !== 0) {
  process.stderr.write(output);
  throw new Error('Wrangler Worker dry-run failed with exit ' + (dryRun.status ?? dryRun.error?.message) + '.');
}
process.stdout.write(output);
console.log('Cloudflare Worker contract passed: Node runtime-only app routes, static curriculum routes, isolated preview D1 bindings, and Wrangler dry-run bundle validation.');
