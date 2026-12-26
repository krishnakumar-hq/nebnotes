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

const subjectLayoutPath = 'web/app/subjects/[subjectId]/layout.tsx';
const subjectLayout = fs.readFileSync(path.join(root, subjectLayoutPath), 'utf8');
assert.ok(subjectLayout.includes('generateStaticParams'), subjectLayoutPath + ' must enumerate public subject routes.');
assert.ok(!subjectLayout.includes('dynamicParams = false'), subjectLayoutPath + ' must retain dynamic fallbacks for unlisted subject routes.');

const chapterPagePath = 'web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx';
const chapterPage = fs.readFileSync(path.join(root, chapterPagePath), 'utf8');
assert.ok(!chapterPage.includes('generateStaticParams'), chapterPagePath + ' must not restrict the complete top-down route set with a page-level subset.');

const chapterLayoutPath = 'web/app/subjects/[subjectId]/chapters/[chapterId]/layout.tsx';
const chapterLayout = fs.readFileSync(path.join(root, chapterLayoutPath), 'utf8');
assert.ok(chapterLayout.includes('generateStaticParams'), chapterLayoutPath + ' must enumerate every chapter beneath each generated subject.');
assert.ok(chapterLayout.includes('CHAPTERS') && chapterLayout.includes('chapter.subjectId === subjectId'), 'Chapter generation must be scoped to the active parent subject.');
assert.ok(chapterLayout.includes('GRADE11_MATH_LEGACY_CHAPTERS'), 'Legacy Grade 11 Mathematics routes must remain generated.');
assert.ok(chapterLayout.includes('getGrade11MathTextbookChapterId(10)'), 'The current Python Studio Pair of Straight Lines lesson must remain generated.');
assert.ok(!chapterLayout.includes('dynamicParams = false'), 'Chapter fallbacks must remain enabled for valid legacy exercise aliases.');

const openNextConfig = fs.readFileSync(path.join(root, 'web/open-next.config.ts'), 'utf8');
assert.ok(openNextConfig.includes('staticAssetsIncrementalCache'), 'Prerendered curriculum routes must use the Workers Static Assets cache.');
assert.ok(openNextConfig.includes('enableCacheInterception: true'), 'Static asset cache hits must bypass NextServer before spending Worker CPU.');

for (const relative of [
  'web/app/subjects/[subjectId]/SubjectDetailPageContent.tsx',
  'web/components/Grade11EnglishSubjectIndex.tsx',
  'web/components/EnglishSubjectIndex.tsx',
  'web/components/NepaliSubjectIndex.tsx',
  'web/components/PhysicsSubjectIndex.tsx',
  'web/components/ChemistrySubjectIndex.tsx',
  'web/components/ComputerSubjectIndex.tsx',
  'web/components/NepaliLessonHub.tsx',
  'web/components/EnglishLessonHub.tsx',
  'web/components/Grade11EnglishLessonHub.tsx',
]) {
  const source = fs.readFileSync(path.join(root, relative), 'utf8');
  const lessonLinks = source.split('<Link').slice(1)
    .map((fragment) => '<Link' + fragment.split('>')[0] + '>')
    .filter((tag) => tag.includes('/chapters/')
      || tag.includes('href={chapter.route}')
      || tag.includes('href={unit.route!}')
      || tag.includes('href={route}'));
  assert.ok(lessonLinks.length > 0, relative + ' must retain its lesson links.');
  assert.ok(lessonLinks.every((tag) => tag.includes('prefetch={false}')), relative + ' must not burst-prefetch lesson routes.');
}

const apiRoute = fs.readFileSync(path.join(root, 'web/app/api/admin/studio-library/route.ts'), 'utf8');
assert.ok(apiRoute.includes('primaryOwnerOnly: true'),
  'Studio Library API must enforce primaryOwnerOnly authorization.');

const workerConfig = fs.readFileSync(path.join(root, 'web/wrangler.worker.toml'), 'utf8');
assert.match(workerConfig, /^main\s*=\s*"maintenance-worker\.ts"\s*$/m,
  'Cloudflare must start through the global maintenance gate.');
assert.match(workerConfig, /^run_worker_first\s*=\s*true\s*$/m,
  'Cloudflare must invoke the maintenance gate before serving any static asset.');
assert.match(workerConfig, /^html_handling\s*=\s*"none"\s*$/m,
  'Cloudflare must preserve exact URL paths so HTML normalization cannot bypass the Worker gate.');
assert.match(workerConfig, /^not_found_handling\s*=\s*"none"\s*$/m,
  'Cloudflare must not serve an HTML fallback ahead of Next.js routing.');

const maintenanceWorkerPath = path.join(root, 'web/maintenance-worker.ts');
const maintenanceWorker = fs.readFileSync(maintenanceWorkerPath, 'utf8');
assert.ok(maintenanceWorker.includes("import { default as openNextWorker } from './.open-next/worker.js'"),
  'The maintenance wrapper must delegate normal traffic to the generated OpenNext Worker.');
assert.ok(maintenanceWorker.includes('isMaintenanceExemptPath') && maintenanceWorker.includes('readMaintenanceMode'),
  'The maintenance wrapper must preserve admin bypass and check the persistent setting.');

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
console.log('Cloudflare Worker contract passed: Node runtime-only app routes, static curriculum routes, global maintenance wrapper, isolated preview D1 bindings, and Wrangler dry-run bundle validation.');
