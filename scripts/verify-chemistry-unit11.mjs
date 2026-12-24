import { readChemistryLearning } from './chemistry-verification-source.mjs';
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

console.log('--- Verifying Chemistry Unit 11 Data ---');
const u11 = loadData('shared/data/chemistryUnit11Learning.ts');

console.log('Source Audit:', u11.CHEMISTRY_UNIT11_SOURCE_AUDIT.source);
console.log('Notes count:', u11.CHEMISTRY_UNIT11_NOTES.length, '(Expected 5)');
console.log('Worked examples count:', u11.CHEMISTRY_UNIT11_WORKED.length, '(Expected 4)');
console.log('MCQs count:', u11.CHEMISTRY_UNIT11_MCQS.length, '(Expected 11)');
console.log('Short questions count:', u11.CHEMISTRY_UNIT11_SHORT.length, '(Expected 13)');
console.log('Activities count:', u11.CHEMISTRY_UNIT11_ACTIVITIES.length, '(Expected 11)');
console.log('Important questions count:', u11.CHEMISTRY_UNIT11_IMPORTANT.length, '(Expected 6)');

assert.equal(u11.CHEMISTRY_UNIT11_NOTES.length, 5, 'Notes count mismatch');
assert.equal(u11.CHEMISTRY_UNIT11_WORKED.length, 4, 'Worked examples count mismatch');
assert.equal(u11.CHEMISTRY_UNIT11_MCQS.length, 11, 'MCQ count mismatch');
assert.equal(u11.CHEMISTRY_UNIT11_SHORT.length, 13, 'Short questions count mismatch');
assert.equal(u11.CHEMISTRY_UNIT11_ACTIVITIES.length, 11, 'Activities count mismatch');
assert.equal(u11.CHEMISTRY_UNIT11_IMPORTANT.length, 6, 'Important questions count mismatch');

console.log('--- Verifying Chemistry Units Registry ---');
const chemUnits = loadData('shared/data/grade11ChemistryUnits.ts');
const regU11 = chemUnits.GRADE11_CHEMISTRY_UNITS.find((u) => u.number === 11);
console.log('Unit 11 registry status:', regU11?.status, 'route:', regU11?.route);
assert.equal(regU11?.status, 'complete', 'Unit 11 status is not complete');
assert.equal(regU11?.route, '/subjects/g11-sci-chem/chapters/g11-chem-c09', 'Unit 11 route mismatch');

console.log('--- Verifying Science Curriculum Registry ---');
const scienceCurrSource = fs.readFileSync('shared/data/grade11ScienceCurriculum.ts', 'utf8');
assert.ok(scienceCurrSource.includes("id: 'g11-chem-c09'"), "g11-chem-c09 not found in grade11ScienceCurriculum.ts");
assert.ok(scienceCurrSource.includes("unitTitle: 'Bio-inorganic Chemistry'"), "Bio-inorganic Chemistry unitTitle not found");
console.log('Curriculum entry g11-chem-c09 verified successfully!');

console.log('--- Verifying Unit 10 Ores Table ---');
const u10Text = fs.readFileSync('shared/data/chemistryUnit10Learning.ts', 'utf8');
const tableLines = u10Text.split('\n').filter((l) => l.trim().startsWith('| Iron') || l.trim().startsWith('| Copper') || l.trim().startsWith('| Zinc') || l.trim().startsWith('| Lead') || l.trim().startsWith('| Silver'));
console.log('Found Unit 10 Ores table rows:', tableLines.length, '(Expected 15)');
assert.equal(tableLines.length, 15, 'Unit 10 Ores table row count mismatch');

console.log('--- Verifying Router Dispatch in page.tsx ---');
const routerSource = fs.readFileSync('web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx', 'utf8');
assert.ok(routerSource.includes("chapterId === 'g11-chem-c09'"), 'g11-chem-c09 dispatch missing in page.tsx');
assert.ok(routerSource.includes('<ChemistryUnit11Hub previewItem={previewItem} />'), 'ChemistryUnit11Hub component missing in page.tsx');

console.log('\nAll Chemistry Unit 10 & 11 verification checks PASSED successfully! [OK]');
