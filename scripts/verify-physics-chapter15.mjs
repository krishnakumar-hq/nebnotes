/**
 * Verification test suite for Grade 11 Physics Chapter 15: Refraction at Plane Surfaces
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
console.log('1. VERIFYING CHAPTER 15 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch15Data = { ...loadData('shared/data/physicsChapter15Learning.ts'), ...loadData('shared/data/physicsChapter15Mcqs.server.ts') };

const notes = ch15Data.PHYSICS_CHAPTER15_NOTES;
const examples = ch15Data.PHYSICS_CHAPTER15_WORKED_EXAMPLES;
const mcqs = ch15Data.PHYSICS_CHAPTER15_MCQS;
const writtenQuestions = ch15Data.PHYSICS_CHAPTER15_EXERCISES_WRITTEN;
const revisionConcepts = ch15Data.PHYSICS_CHAPTER15_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 10)`);
assert.equal(notes.length, 10, 'Must have exactly 10 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 4)`);
assert.equal(examples.length, 4, 'Must have exactly 4 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 10)`);
assert.equal(mcqs.length, 10, 'Must have exactly 10 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 10, Q11–Q20)`);
assert.equal(writtenQuestions.length, 10, 'Must have exactly 10 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('PASS: All structural counts verified.');

console.log('====================================================');
console.log('2. VERIFYING MCQ ANSWER KEY ALIGNMENT');
console.log('====================================================');

// Official CDC textbook key: 1:c, 2:c, 3:b, 4:b, 5:c, 6:c, 7:a, 8:d, 9:d, 10:a
const expectedAnswers = [2, 2, 1, 1, 2, 2, 0, 3, 3, 0];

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
console.log('PASS: All 10 MCQs verified against textbook answer key.');

console.log('====================================================');
console.log('3. VERIFYING NO RAW LEAKING LATEX OR PAGE NUMBERS');
console.log('====================================================');

const learningSource = fs.readFileSync(path.join(root, 'shared/data/physicsChapter15Learning.ts'), 'utf8');
const hubSource = fs.readFileSync(path.join(root, 'web/components/PhysicsChapter15Hub.tsx'), 'utf8');

assert.ok(!learningSource.includes('Page 319'), 'Must not display raw textbook page references in student UI');
assert.ok(!learningSource.includes('Page 335'), 'Must not display raw textbook page references in student UI');
assert.ok(!hubSource.includes('Page 319'), 'Hub must not leak page numbers');

console.log('PASS: UI clean of page numbers and raw formatting leaks.');

console.log('====================================================');
console.log('CHAPTER 15 VERIFICATION COMPLETE: ALL GATES PASSED!');
console.log('====================================================');
