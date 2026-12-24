import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const units = read('../shared/data/grade11ChemistryUnits.ts');
const registry = read('../shared/data/grade11ScienceCurriculum.ts');
const route = read('../web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx');
const chapterLayout = read('../web/app/subjects/[subjectId]/chapters/[chapterId]/layout.tsx');
const rootLayout = read('../web/app/layout.tsx');
const sitemap = read('../web/app/sitemap.ts');
const robots = read('../web/app/robots.ts');
const lessonContent = read('../web/components/ChemistryUnit5Hub.tsx') + read('../web/components/ChemistryUnit6Hub.tsx');

for (const [unit, routeId] of [[1,'g11-chem-c01'],[2,'g11-chem-stoich-practice'],[3,'g11-chem-c02'],[4,'g11-chem-c03'],[5,'g11-chem-c04'],[6,'g11-chem-c05'],[7,'g11-chem-unit-7-gaseous-state'],[8,'g11-chem-c06']]) {
  assert.match(units, new RegExp(`number: ${unit},[\\s\\S]{0,300}${routeId}`), `Unit ${unit} registry link missing or incorrect`);
  assert.match(registry, new RegExp(`id: '${routeId}'[\\s\\S]{0,350}unitNumber: ${unit}`), `Unit ${unit} canonical chapter entry missing`);
}
assert.match(route, /chapterId === 'g11-chem-c04'[\s\S]*?ChemistryUnit5Hub/);
assert.match(route, /chapterId === 'g11-chem-c05'[\s\S]*?ChemistryUnit6Hub/);
assert.match(route, /chapterId === 'g11-chem-c06'[\s\S]*?ChemistryUnit8Hub/);
assert.match(chapterLayout, /path: `\/subjects\//);
assert.match(read('../web/lib/seoMetadata.ts'), /canonical: path/);
assert.match(rootLayout, /metadataBase: new URL\('https:\/\/nebnotes\.pages\.dev'\)/);
for (const [name, file] of [['sitemap',sitemap],['robots',robots]]) {
  assert.match(file, /https:\/\/nebnotes\.pages\.dev/);
  assert.doesNotMatch(file, /NEXT_PUBLIC_APP_URL/ , `${name} must not use a preview-provided base URL`);
}
assert.match(lessonContent, /href="\/subjects\/g11-sci-chem"/);
assert.doesNotMatch(units + lessonContent, /https?:\/\/[a-z0-9-]+\.nebnotes\.pages\.dev/i, 'Internal lesson content must not store deployment-host URLs');
assert.doesNotMatch(units + lessonContent, /3f46f34f\.nebnotes\.pages\.dev/i);
console.log('Chemistry canonical routes, preview-safe internal links, route metadata, sitemap and robots origin verified.');
