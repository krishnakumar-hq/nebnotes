import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CHAPTERS, SUBJECTS } from '../shared/data/curriculum';
import {
  GRADE11_MATH_LEGACY_CHAPTERS,
  getGrade11MathTextbookChapterId,
} from '../shared/data/grade11MathTextbookStructure';

type PrerenderManifest = {
  routes: Record<string, unknown>;
};

const manifestPath = path.join(process.cwd(), 'web', '.next', 'prerender-manifest.json');
assert.ok(fs.existsSync(manifestPath), 'Next.js prerender manifest is missing. Run the standard build first.');

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as PrerenderManifest;
assert.ok(manifest.routes && typeof manifest.routes === 'object', 'Next.js prerender manifest has no route map.');

const subjectIds = new Set(SUBJECTS.map((subject) => subject.id));
const expected = new Set<string>();

for (const chapter of CHAPTERS) {
  assert.ok(
    subjectIds.has(chapter.subjectId),
    `Chapter ${chapter.id} references an unknown subject ${chapter.subjectId}.`,
  );
  expected.add(`/subjects/${chapter.subjectId}/chapters/${chapter.id}`);
}

for (const chapterId of Object.keys(GRADE11_MATH_LEGACY_CHAPTERS)) {
  expected.add(`/subjects/g11-sci-math/chapters/${chapterId}`);
}

// Pair of Straight Lines is currently sourced from Python Studio and is
// intentionally outside the legacy static CHAPTERS list.
expected.add(`/subjects/g11-sci-math/chapters/${getGrade11MathTextbookChapterId(10)}`);

const missing = [...expected].filter(
  (route) => !Object.prototype.hasOwnProperty.call(manifest.routes, route),
);
const grade11And12 = [...expected].filter(
  (route) => route.startsWith('/subjects/g11-') || route.startsWith('/subjects/g12-'),
);
const missingGrade11And12 = missing.filter(
  (route) => route.startsWith('/subjects/g11-') || route.startsWith('/subjects/g12-'),
);

assert.equal(
  missing.length,
  0,
  `Expected every canonical curriculum lesson to be pre-rendered; ${missing.length} routes are missing. First missing routes: ${missing.slice(0, 30).join(', ')}`,
);
assert.ok(grade11And12.length > 0, 'Grade 11–12 lesson routes were not found in the curriculum catalogue.');
assert.equal(
  missingGrade11And12.length,
  0,
  'Grade 11–12 lesson pages must never depend on on-demand Worker rendering.',
);

console.log(
  `PASS: ${expected.size} canonical, special and legacy lesson routes are present in the Next.js prerender manifest; ${grade11And12.length} Grade 11–12 routes are pre-rendered.`,
);
