import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const webRoot = path.join(repositoryRoot, 'web');
const rootPackage = JSON.parse(fs.readFileSync(path.join(repositoryRoot, 'package.json'), 'utf8'));
const rootLock = JSON.parse(fs.readFileSync(path.join(repositoryRoot, 'package-lock.json'), 'utf8'));
const nextConfig = fs.readFileSync(path.join(webRoot, 'next.config.js'), 'utf8');

assert(rootPackage.workspaces?.includes('web'), 'web must remain an npm workspace');
assert.equal(fs.existsSync(path.join(webRoot, 'package-lock.json')), false,
  'the workspace must use the repository root lockfile so OpenNext detects the monorepo root');
assert.equal(rootLock.packages?.web?.name, 'neb-notes-nepal-web',
  'root lockfile must contain the web workspace dependency graph');
assert.match(nextConfig, /output:\s*['"]standalone['"]/,
  'Next.js standalone output is required by OpenNext');

const expectedStandalone = path.join(webRoot, '.next', 'standalone', 'web', '.next');
const serverDirectory = path.join(expectedStandalone, 'server');
const pagesManifest = path.join(serverDirectory, 'pages-manifest.json');
const appPathsManifest = path.join(serverDirectory, 'app-paths-manifest.json');
const misplacedManifest = path.join(webRoot, '.next', 'standalone', '.next', 'server', 'pages-manifest.json');

assert(fs.existsSync(path.join(webRoot, '.open-next', 'worker.js')),
  'OpenNext Worker bundle must exist before checking standalone output');
assert(fs.existsSync(pagesManifest), `expected standalone manifest is missing: ${pagesManifest}`);
assert(fs.existsSync(appPathsManifest), `expected App Router manifest is missing: ${appPathsManifest}`);
assert.equal(fs.existsSync(misplacedManifest), false,
  'standalone output must not be rooted at web/.next/standalone/.next');

const parsedPages = JSON.parse(fs.readFileSync(pagesManifest, 'utf8'));
const parsedAppPaths = JSON.parse(fs.readFileSync(appPathsManifest, 'utf8'));
assert.equal(typeof parsedPages, 'object', 'pages manifest must contain valid JSON');
assert(Object.keys(parsedAppPaths).length > 0, 'App Router manifest must include application routes');

console.log('OpenNext standalone layout verified: workspace root, Pages manifest and App Router manifest are present.');
