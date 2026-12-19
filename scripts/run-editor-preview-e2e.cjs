#!/usr/bin/env node
'use strict';

const path = require('node:path');
const { spawnSync } = require('node:child_process');

const fs = require('node:fs');
const root = path.resolve(__dirname, '..');
let cli;
try {
  const packageEntry = require.resolve('@playwright/test', { paths: [path.join(root, 'web')] });
  cli = path.join(path.dirname(packageEntry), 'cli.js');
  if (!fs.existsSync(cli)) throw new Error('The Playwright CLI entry point was not found.');
} catch (error) {
  process.stderr.write('Playwright is not installed or incomplete. Run npm ci --legacy-peer-deps from the repository root first.\\n');
  process.stderr.write(String(error) + '\\n');
  process.exit(1);
}

const env = { ...process.env, NEB_E2E_SERVER: 'dev' };
const result = spawnSync(
  process.execPath,
  [
    cli,
    'test',
    '--config',
    path.join(root, 'playwright.config.ts'),
    'tests/browser/editor-preview.spec.ts',
  ],
  { cwd: root, env, stdio: 'inherit' },
);

if (result.error) {
  process.stderr.write(String(result.error) + '\n');
  process.exit(1);
}
process.exit(result.status === null ? 1 : result.status);
