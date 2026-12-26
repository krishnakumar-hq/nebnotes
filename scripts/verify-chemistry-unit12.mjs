import { readChemistryLearning } from './chemistry-verification-source.mjs';
// Verification script for Grade 11 Chemistry Unit 12: Basic Concept of Organic Chemistry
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

console.log('--- Verifying Chemistry Unit 12 Data ---');
const u12 = loadData('shared/data/chemistryUnit12Learning.ts');

console.log('Notes count:', u12.CHEMISTRY_UNIT12_NOTES.length, '(Expected 7)');
console.log('Worked examples count:', u12.CHEMISTRY_UNIT12_WORKED.length, '(Expected 4)');
console.log('MCQs count:', u12.CHEMISTRY_UNIT12_MCQS.length, '(Expected 15)');
console.log('Short questions count:', u12.CHEMISTRY_UNIT12_SHORT.length, '(Expected 16)');
console.log('Long questions count:', u12.CHEMISTRY_UNIT12_LONG.length, '(Expected 8)');
console.log('Activities count:', u12.CHEMISTRY_UNIT12_ACTIVITIES.length, '(Expected 4)');
console.log('Important questions count:', u12.CHEMISTRY_UNIT12_IMPORTANT.length, '(Expected 6)');

assert.equal(u12.CHEMISTRY_UNIT12_NOTES.length, 7, 'Notes count mismatch');
assert.equal(u12.CHEMISTRY_UNIT12_WORKED.length, 4, 'Worked examples count mismatch');
assert.equal(u12.CHEMISTRY_UNIT12_MCQS.length, 15, 'MCQ count mismatch');
assert.equal(u12.CHEMISTRY_UNIT12_SHORT.length, 16, 'Short questions count mismatch');
assert.equal(u12.CHEMISTRY_UNIT12_LONG.length, 8, 'Long questions count mismatch');
assert.equal(u12.CHEMISTRY_UNIT12_ACTIVITIES.length, 4, 'Activities count mismatch');
assert.equal(u12.CHEMISTRY_UNIT12_IMPORTANT.length, 6, 'Important questions count mismatch');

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
checkItems(u12.CHEMISTRY_UNIT12_WORKED, 'WORKED');
checkItems(u12.CHEMISTRY_UNIT12_MCQS, 'MCQS');
checkItems(u12.CHEMISTRY_UNIT12_SHORT, 'SHORT');
checkItems(u12.CHEMISTRY_UNIT12_LONG, 'LONG');
checkItems(u12.CHEMISTRY_UNIT12_ACTIVITIES, 'ACTIVITIES');
checkItems(u12.CHEMISTRY_UNIT12_IMPORTANT, 'IMPORTANT');
console.log(`Total verified unique items: ${allIds.size}`);

console.log('--- Verifying Hub and Visual Components Exist ---');
assert.ok(fs.existsSync('web/components/ChemistryUnit12Hub.tsx'), 'ChemistryUnit12Hub.tsx missing');
assert.ok(fs.existsSync('web/components/ChemistryUnit12Visuals.tsx'), 'ChemistryUnit12Visuals.tsx missing');
console.log('Hub and Visual component files confirmed!');

console.log('--- Verifying Chemistry Units Registry ---');
const chemUnits = loadData('shared/data/grade11ChemistryUnits.ts');
const regU12 = chemUnits.GRADE11_CHEMISTRY_UNITS.find((u) => u.number === 12);
console.log('Unit 12 registry status:', regU12?.status, 'route:', regU12?.route);
assert.equal(regU12?.status, 'complete', 'Unit 12 status is not complete');
assert.equal(regU12?.route, '/subjects/g11-sci-chem/chapters/g11-chem-c10', 'Unit 12 route mismatch');

console.log('--- Verifying Science Curriculum Registry ---');
const scienceCurrSource = fs.readFileSync('shared/data/grade11ScienceCurriculum.ts', 'utf8');
assert.ok(scienceCurrSource.includes("id: 'g11-chem-c10'"), "g11-chem-c10 not found in grade11ScienceCurriculum.ts");
assert.ok(scienceCurrSource.includes("unitTitle: 'Basic Concept of Organic Chemistry'"), "Unit 12 unitTitle not found in curriculum");
console.log('Curriculum entry g11-chem-c10 verified successfully!');

console.log('--- Verifying Router Dispatch in page.tsx ---');
const pageSource = fs.readFileSync('web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx', 'utf8');
assert.ok(pageSource.includes("ChemistryUnit12Hub"), "ChemistryUnit12Hub import missing in page.tsx");
assert.ok(pageSource.includes("chapterId === 'g11-chem-c10'"), "g11-chem-c10 router check missing in page.tsx");
assert.ok(pageSource.includes("<ChemistryUnit12Hub previewItem={previewItem} />"), "ChemistryUnit12Hub component missing in page.tsx");
console.log('Router dispatch for g11-chem-c10 verified successfully!');

console.log('\nAll Chemistry Unit 12 verification checks PASSED successfully! [OK]');
