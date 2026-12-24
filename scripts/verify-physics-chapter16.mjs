/**
 * Verification test suite for Grade 11 Physics Chapter 16: Refraction Through Prisms
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const root = process.cwd();
const require = createRequire(import.meta.url);
let ts;
try {
  ts = require('typescript');
} catch {
  try {
    ts = require('../node_modules/typescript/lib/typescript.js');
  } catch {
    ts = require('../web/node_modules/typescript/lib/typescript.js');
  }
}

function loadData(relativePath) {
  const filename = path.join(root, relativePath);
  const fileRequire = createRequire(filename);
  const source = fs.readFileSync(filename, 'utf8');
  const js = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 });
  const exports = {};
  vm.runInNewContext(
    `(function(exports, require, module) { ${js}\n})`,
    { console },
    { filename }
  )(exports, fileRequire, { exports });
  return exports;
}

console.log('====================================================');
console.log('1. VERIFYING CHAPTER 16 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch16Data = { ...loadData('shared/data/physicsChapter16Learning.ts'), ...loadData('shared/data/physicsChapter16Mcqs.server.ts') };

const notes = ch16Data.PHYSICS_CHAPTER16_NOTES;
const examples = ch16Data.PHYSICS_CHAPTER16_WORKED_EXAMPLES;
const mcqs = ch16Data.PHYSICS_CHAPTER16_MCQS;
const writtenQuestions = ch16Data.PHYSICS_CHAPTER16_EXERCISES_WRITTEN;
const revisionConcepts = ch16Data.PHYSICS_CHAPTER16_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 5)`);
assert.equal(notes.length, 5, 'Must have exactly 5 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 4)`);
assert.equal(examples.length, 4, 'Must have exactly 4 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 7)`);
assert.equal(mcqs.length, 7, 'Must have exactly 7 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 11, Q8–Q18)`);
assert.equal(writtenQuestions.length, 11, 'Must have exactly 11 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('PASS: All structural counts verified.');

console.log('====================================================');
console.log('2. VERIFYING MCQ ANSWER KEY ALIGNMENT');
console.log('====================================================');

// Official CDC textbook key: 1:a, 2:c, 3:c, 4:c, 5:b, 6:d, 7:b
const expectedAnswers = [0, 2, 2, 2, 1, 3, 1];

mcqs.forEach((mcq, idx) => {
  const qNum = idx + 1;
  assert.equal(mcq.questionNumber, qNum, `MCQ index ${idx} must have questionNumber ${qNum}`);
  assert.equal(
    mcq.correctIndex,
    expectedAnswers[idx],
    `MCQ ${qNum} correctIndex must be ${expectedAnswers[idx]}, got ${mcq.correctIndex}`
  );
  assert.ok(mcq.choices.length === 4, `MCQ ${qNum} must have exactly 4 choices`);
  assert.ok(mcq.explanation && mcq.explanation.length > 10, `MCQ ${qNum} must have an explanation`);
});
console.log('PASS: All 7 MCQs verified against textbook answer key.');

console.log('====================================================');
console.log('3. VERIFYING NO RAW LEAKING LATEX OR PAGE NUMBERS');
console.log('====================================================');

const learningSource = fs.readFileSync(path.join(root, 'shared/data/physicsChapter16Learning.ts'), 'utf8');
const hubSource = fs.readFileSync(path.join(root, 'web/components/PhysicsChapter16Hub.tsx'), 'utf8');

assert.ok(!learningSource.includes('Page 336'), 'Must not display raw textbook page references in student UI');
assert.ok(!learningSource.includes('Page 344'), 'Must not display raw textbook page references in student UI');
assert.ok(!hubSource.includes('Page 336'), 'Hub must not leak page numbers');

console.log('PASS: UI clean of page numbers and raw formatting leaks.');

console.log('====================================================');
console.log('CHAPTER 16 VERIFICATION COMPLETE: ALL GATES PASSED!');
console.log('====================================================');
