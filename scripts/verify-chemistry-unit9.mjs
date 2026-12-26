import { readChemistryLearning } from './chemistry-verification-source.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const sourcePath = new URL('../shared/data/chemistryUnit9Learning.ts', import.meta.url);
const routePath = new URL('../web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx', import.meta.url);
const unitsPath = new URL('../shared/data/grade11ChemistryUnits.ts', import.meta.url);
const registryPath = new URL('../shared/data/grade11ScienceCurriculum.ts', import.meta.url);
const hubPath = new URL('../web/components/ChemistryUnit9Hub.tsx', import.meta.url);
const visualsPath = new URL('../web/components/ChemistryUnit9Visuals.tsx', import.meta.url);
const questionCardPath = new URL('../web/components/ChemistryQuestionCard.tsx', import.meta.url);

console.log('Compiling and loading shared/data/chemistryUnit9Learning.ts...');
const compiled = ts.transpile(readChemistryLearning(sourcePath), {
  module: ts.ModuleKind.CommonJS,
  target: ts.ScriptTarget.ES2022
});
const module = { exports: {} };
new Function('exports', 'require', 'module', compiled)(module.exports, require, module);
const data = module.exports;

const {
  CHEMISTRY_UNIT9_SOURCE_AUDIT: audit,
  CHEMISTRY_UNIT9_NOTES: notes,
  CHEMISTRY_UNIT9_WORKED: worked,
  CHEMISTRY_UNIT9_MCQS: mcqs,
  CHEMISTRY_UNIT9_SHORT: short,
  CHEMISTRY_UNIT9_LONG: long,
  CHEMISTRY_UNIT9_ACTIVITY_ANSWERS: activities,
  CHEMISTRY_UNIT9_REVIEW: review
} = data;

const units = readFileSync(unitsPath, 'utf8');
const registry = readFileSync(registryPath, 'utf8');
const route = readFileSync(routePath, 'utf8');
const hub = readFileSync(hubPath, 'utf8');
const visuals = readFileSync(visualsPath, 'utf8');
const questionCard = readFileSync(questionCardPath, 'utf8');

console.log('1. Checking scope and section counts...');
assert.equal(notes.length, 8, 'all eight curriculum sub-chapters (9.1 to 9.8) are present');
assert.deepEqual(
  notes.map((s) => s.id),
  [
    'u9-hydrogen',
    'u9-oxygen-oxides',
    'u9-ozone',
    'u9-nitrogen',
    'u9-halogens',
    'u9-carbon',
    'u9-phosphorus',
    'u9-sulphur'
  ],
  'sub-chapter IDs match curriculum scope'
);

console.log('2. Checking worked examples structure...');
assert.equal(worked.length, 8, 'eight source-based worked examples are present (one per sub-chapter)');
const requiredWorkedSections = [
  '**Complete Question**',
  '**Given**',
  '**Required**',
  '**Scientific Principle**',
  '**Relevant Formula or Expression**',
  '**Step-by-step Derivation**',
  '**Final Answer**',
  '**Chemical Explanation and Interpretation**'
];
assert.ok(
  worked.every((example) => requiredWorkedSections.every((section) => example.answer.includes(section))),
  'all worked examples contain all 8 structured derivation sections'
);

console.log('3. Checking question counts against audit...');
assert.equal(mcqs.length, 117, 'all 117 textbook MCQs are present');
assert.equal(short.length, 77, 'all 77 short answer questions are present');
assert.equal(long.length, 40, 'all 40 long answer questions are present');
assert.equal(activities.length, 37, 'all 37 laboratory activities are present');
assert.equal(review.length, 8, 'eight revision questions are present');

console.log('4. Checking uniqueness and completeness of MCQs and questions...');
assert.equal(new Set(mcqs.map((q) => q.sourceItem)).size, mcqs.length, 'no duplicate source MCQ IDs');
assert.equal(
  new Set([...short, ...long].map((q) => q.sourceId)).size,
  short.length + long.length,
  'no duplicate written source IDs'
);

for (const [label, items] of [
  ['MCQ', mcqs],
  ['short', short],
  ['long', long],
  ['activity', activities],
  ['review', review]
]) {
  for (const [index, item] of items.entries()) {
    assert.ok((item.question ?? '').trim(), `${label} ${index + 1} has prompt`);
    if (item.choices) {
      assert.equal(item.choices.length, 4, `MCQ ${index + 1} has four choices`);
      assert.ok(
        item.correct >= 0 && item.correct < item.choices.length,
        `MCQ ${index + 1} answer key is valid`
      );
      assert.ok(item.explanation?.trim(), `MCQ ${index + 1} explanation exists`);
    }
    if (item.subparts) {
      assert.ok(item.subparts.length > 0, `${label} ${index + 1} has subparts`);
      for (const [partIndex, part] of item.subparts.entries()) {
        assert.ok(part.prompt.trim(), `${label} ${index + 1} part ${partIndex + 1} prompt exists`);
        assert.ok(part.answer.trim(), `${label} ${index + 1} part ${partIndex + 1} answer exists`);
      }
    } else {
      assert.ok((item.answer ?? item.explanation)?.trim(), `${label} ${index + 1} answer exists`);
    }
  }
}

console.log('5. Checking curriculum routes and hub wiring...');
assert.match(
  units,
  /number:\s*9,\s*title:\s*'Chemistry of Non-Metals'[\s\S]{0,300}route:\s*'\/subjects\/g11-sci-chem\/chapters\/g11-chem-c07'/i,
  'Unit 9 canonical route is registered in grade11ChemistryUnits.ts'
);
assert.match(
  registry,
  /id:\s*'g11-chem-c07'[\s\S]{0,300}unitNumber:\s*9/i,
  'Unit 9 chapter record exists in grade11ScienceCurriculum.ts'
);
assert.match(
  route,
  /chapterId === 'g11-chem-c07'[\s\S]*?ChemistryUnit9Hub/,
  'page.tsx renders ChemistryUnit9Hub for g11-chem-c07'
);

console.log('6. Checking visual animations and reduced motion...');
assert.match(visuals, /prefers-reduced-motion:\s*reduce/, 'Visuals respect prefers-reduced-motion');
assert.match(visuals, /kipps-apparatus/, "Kipp's apparatus interactive model is implemented");
assert.match(visuals, /carbon-allotropes/, 'Carbon allotropes interactive model is implemented');

console.log('7. Checking module structure and separation of activities...');
const notesModule = hub.slice(hub.indexOf("{active === 'notes' && ("), hub.indexOf("{active === 'numericals' && ("));
const exerciseModule = hub.slice(hub.indexOf("{active === 'exercises' && ("), hub.indexOf("{active === 'important' && ("));

assert.doesNotMatch(
  notesModule,
  /CHEMISTRY_UNIT9_ACTIVITY_ANSWERS|Activities &amp; Interactive Learning/,
  'activities are excluded from the Notes module'
);
assert.ok(
  exerciseModule.includes('Activities &amp; Interactive Learning') &&
    exerciseModule.includes('CHEMISTRY_UNIT9_ACTIVITY_ANSWERS.map'),
  'activities render in a separate Exercises & Practice subsection'
);

console.log('All Chemistry Unit 9 verifications PASSED successfully!');
