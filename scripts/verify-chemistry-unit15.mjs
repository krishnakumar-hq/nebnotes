import { readChemistryLearning } from './chemistry-verification-source.mjs';
// Verification script for Grade 11 Chemistry Unit 15: Aromatic Hydrocarbons
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const root = process.cwd();
const require = createRequire(import.meta.url);
const ts = require('typescript');

function loadData(relativePath) {
  const filename = path.join(root, relativePath);
  const fileRequire = createRequire(filename);
  const source = readChemistryLearning(filename);
  const js = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 });
  const exports = {};
  vm.runInNewContext(`(function(exports, require, module) { ${js}\n})`, { console }, { filename })(exports, fileRequire, { exports });
  return exports;
}

console.log('--- Verifying Chemistry Unit 15 Data ---');
const u15 = loadData('shared/data/chemistryUnit15Learning.ts');

console.log('Notes count:', u15.CHEMISTRY_UNIT15_NOTES.length, '(Expected 7)');
console.log('Worked examples count:', u15.CHEMISTRY_UNIT15_WORKED.length, '(Expected 6)');
console.log('MCQs count:', u15.CHEMISTRY_UNIT15_MCQS.length, '(Expected 10)');
console.log('Short questions count:', u15.CHEMISTRY_UNIT15_SHORT.length, '(Expected 5)');
console.log('Long questions count:', u15.CHEMISTRY_UNIT15_LONG.length, '(Expected 6)');
console.log('Activities count:', u15.CHEMISTRY_UNIT15_ACTIVITIES.length, '(Expected 2)');
console.log('Important questions count:', u15.CHEMISTRY_UNIT15_IMPORTANT.length, '(Expected 6)');

assert.equal(u15.CHEMISTRY_UNIT15_NOTES.length, 7, 'Notes count mismatch');
assert.equal(u15.CHEMISTRY_UNIT15_WORKED.length, 6, 'Worked examples count mismatch');
assert.equal(u15.CHEMISTRY_UNIT15_MCQS.length, 10, 'MCQ count mismatch');
assert.equal(u15.CHEMISTRY_UNIT15_SHORT.length, 5, 'Short questions count mismatch');
assert.equal(u15.CHEMISTRY_UNIT15_LONG.length, 6, 'Long questions count mismatch');
assert.equal(u15.CHEMISTRY_UNIT15_ACTIVITIES.length, 2, 'Activities count mismatch');
assert.equal(u15.CHEMISTRY_UNIT15_IMPORTANT.length, 6, 'Important questions count mismatch');

console.log('--- Verifying Data Integrity & No Duplicate IDs ---');
const allIds = new Set();
function checkItems(items, label) {
  for (const item of items) {
    const key = item.id || item.sourceId || `${label}-${item.number}`;
    assert.ok(key, `Missing identifier in ${label}`);
    assert.ok(!allIds.has(key), `Duplicate identifier ${key} in ${label}`);
    allIds.add(key);
    if ('problem' in item) {
      assert.ok(item.problem && item.problem.length > 5, `Empty problem in ${key}`);
      assert.ok(Array.isArray(item.steps) && item.steps.length > 0, `Empty steps in ${key}`);
      assert.ok(item.result && item.result.length > 2, `Empty result in ${key}`);
    }
    if ('question' in item) {
      assert.ok(item.question && item.question.length > 5, `Empty question in ${key}`);
    }
    if ('answer' in item) {
      assert.ok(item.answer && item.answer.length > 5, `Empty answer in ${key}`);
    }
    if ('subparts' in item) {
      assert.ok(Array.isArray(item.subparts) && item.subparts.length > 0, `Empty subparts in ${key}`);
      for (const sp of item.subparts) {
        assert.ok(sp.prompt && sp.prompt.length > 2, `Empty subpart prompt in ${key}`);
        assert.ok(sp.answer && sp.answer.length > 2, `Empty subpart answer in ${key}`);
      }
    }
  }
}
checkItems(u15.CHEMISTRY_UNIT15_WORKED, 'WORKED');
checkItems(u15.CHEMISTRY_UNIT15_MCQS, 'MCQS');
checkItems(u15.CHEMISTRY_UNIT15_SHORT, 'SHORT');
checkItems(u15.CHEMISTRY_UNIT15_LONG, 'LONG');
checkItems(u15.CHEMISTRY_UNIT15_ACTIVITIES, 'ACTIVITIES');
checkItems(u15.CHEMISTRY_UNIT15_IMPORTANT, 'IMPORTANT');
console.log(`Total verified unique items: ${allIds.size}`);

console.log('--- Verifying Hub and Visual Components Exist ---');
assert.ok(fs.existsSync('web/components/ChemistryUnit15Hub.tsx'), 'ChemistryUnit15Hub.tsx missing');
assert.ok(fs.existsSync('web/components/ChemistryUnit15Visuals.tsx'), 'ChemistryUnit15Visuals.tsx missing');
console.log('Hub and Visual component files confirmed!');

console.log('--- Verifying Chemistry Units Registry ---');
const chemUnits = loadData('shared/data/grade11ChemistryUnits.ts');
const regU15 = chemUnits.GRADE11_CHEMISTRY_UNITS.find((u) => u.number === 15);
console.log('Unit 15 registry status:', regU15?.status, 'route:', regU15?.route);
assert.equal(regU15?.status, 'complete', 'Unit 15 status is not complete');
assert.equal(regU15?.route, '/subjects/g11-sci-chem/chapters/g11-chem-c13', 'Unit 15 route mismatch');

console.log('--- Verifying Science Curriculum Registry ---');
const scienceCurrSource = fs.readFileSync('shared/data/grade11ScienceCurriculum.ts', 'utf8');
assert.ok(scienceCurrSource.includes("id: 'g11-chem-c13'"), "g11-chem-c13 not found in grade11ScienceCurriculum.ts");
console.log('Curriculum entry g11-chem-c13 verified successfully!');

console.log('--- Verifying Router Dispatch in page.tsx ---');
const pageSource = fs.readFileSync('web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx', 'utf8');
assert.ok(pageSource.includes("ChemistryUnit15Hub"), "ChemistryUnit15Hub import missing in page.tsx");
assert.ok(pageSource.includes("chapterId === 'g11-chem-c13'"), "g11-chem-c13 router check missing in page.tsx");
assert.ok(pageSource.includes("<ChemistryUnit15Hub previewItem={previewItem} />"), "ChemistryUnit15Hub component missing in page.tsx");
console.log('Router dispatch for g11-chem-c13 verified successfully!');

console.log('\n=== ALL UNIT 15 VERIFICATIONS PASSED SUCCESSFULLY ===');
