import { readChemistryLearning } from './chemistry-verification-source.mjs';
// Verification script for Grade 11 Chemistry Unit 16: Fundamentals of Applied Chemistry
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

console.log('--- Verifying Chemistry Unit 16 Data ---');
const u16 = loadData('shared/data/chemistryUnit16Learning.ts');

console.log('Notes count:', u16.CHEMISTRY_UNIT16_NOTES.length, '(Expected 9)');
console.log('Worked examples count:', u16.CHEMISTRY_UNIT16_WORKED.length, '(Expected 4)');
console.log('MCQs count:', u16.CHEMISTRY_UNIT16_MCQS.length, '(Expected 13)');
console.log('Short questions count:', u16.CHEMISTRY_UNIT16_SHORT.length, '(Expected 8)');
console.log('Long questions count:', u16.CHEMISTRY_UNIT16_LONG.length, '(Expected 6)');
console.log('Activities count:', u16.CHEMISTRY_UNIT16_ACTIVITIES.length, '(Expected 2)');
console.log('Important questions count:', u16.CHEMISTRY_UNIT16_IMPORTANT.length, '(Expected 6)');

assert.equal(u16.CHEMISTRY_UNIT16_NOTES.length, 9, 'Notes count mismatch');
assert.equal(u16.CHEMISTRY_UNIT16_WORKED.length, 4, 'Worked examples count mismatch');
assert.equal(u16.CHEMISTRY_UNIT16_MCQS.length, 13, 'MCQ count mismatch');
assert.equal(u16.CHEMISTRY_UNIT16_SHORT.length, 8, 'Short questions count mismatch');
assert.equal(u16.CHEMISTRY_UNIT16_LONG.length, 6, 'Long questions count mismatch');
assert.equal(u16.CHEMISTRY_UNIT16_ACTIVITIES.length, 2, 'Activities count mismatch');
assert.equal(u16.CHEMISTRY_UNIT16_IMPORTANT.length, 6, 'Important questions count mismatch');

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
    if ('answer' in item && item.answer) {
      assert.ok(item.answer.length > 5, `Empty answer in ${key}`);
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
checkItems(u16.CHEMISTRY_UNIT16_WORKED, 'WORKED');
checkItems(u16.CHEMISTRY_UNIT16_MCQS, 'MCQS');
checkItems(u16.CHEMISTRY_UNIT16_SHORT, 'SHORT');
checkItems(u16.CHEMISTRY_UNIT16_LONG, 'LONG');
checkItems(u16.CHEMISTRY_UNIT16_ACTIVITIES, 'ACTIVITIES');
checkItems(u16.CHEMISTRY_UNIT16_IMPORTANT, 'IMPORTANT');
console.log(`Total verified unique items: ${allIds.size}`);

console.log('--- Verifying Hub and Visual Components Exist ---');
assert.ok(fs.existsSync('web/components/ChemistryUnit16Hub.tsx'), 'ChemistryUnit16Hub.tsx missing');
assert.ok(fs.existsSync('web/components/ChemistryUnit16Visuals.tsx'), 'ChemistryUnit16Visuals.tsx missing');
console.log('Hub and Visual component files confirmed!');

console.log('--- Verifying Chemistry Units Registry ---');
const chemUnits = loadData('shared/data/grade11ChemistryUnits.ts');
const regU16 = chemUnits.GRADE11_CHEMISTRY_UNITS.find((u) => u.number === 16);
console.log('Unit 16 registry status:', regU16?.status, 'route:', regU16?.route);
assert.equal(regU16?.status, 'complete', 'Unit 16 status is not complete');
assert.equal(regU16?.route, '/subjects/g11-sci-chem/chapters/g11-chem-c14', 'Unit 16 route mismatch');

console.log('--- Verifying Science Curriculum Registry ---');
const scienceCurrSource = fs.readFileSync('shared/data/grade11ScienceCurriculum.ts', 'utf8');
assert.ok(scienceCurrSource.includes("id: 'g11-chem-c14'"), "g11-chem-c14 not found in grade11ScienceCurriculum.ts");
console.log('Curriculum entry g11-chem-c14 verified successfully!');

console.log('--- Verifying Router Dispatch in page.tsx ---');
const pageSource = fs.readFileSync('web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx', 'utf8');
assert.ok(pageSource.includes("ChemistryUnit16Hub"), "ChemistryUnit16Hub import missing in page.tsx");
assert.ok(pageSource.includes("chapterId === 'g11-chem-c14'"), "g11-chem-c14 router check missing in page.tsx");
assert.ok(pageSource.includes("<ChemistryUnit16Hub previewItem={previewItem} />"), "ChemistryUnit16Hub component missing in page.tsx");
console.log('Router dispatch for g11-chem-c14 verified successfully!');
