#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const wrangler = path.join(root, 'node_modules/wrangler/bin/wrangler.js');
const result = spawnSync(process.execPath, [wrangler, 'deploy', '--dry-run', '--config', 'wrangler.worker.toml'], {
  cwd: path.join(root, 'web'),
  encoding: 'utf8',
  env: { ...process.env, NO_COLOR: '1' },
});

process.stdout.write(result.stdout || '');
process.stderr.write(result.stderr || '');
if (result.status !== 0) {
  throw new Error(`Wrangler Worker size check failed with exit ${result.status ?? result.error?.message}.`);
}
