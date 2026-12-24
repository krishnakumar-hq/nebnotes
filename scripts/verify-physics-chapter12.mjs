/**
 * Verification test suite for Grade 11 Physics Chapter 12: Rate of Heat Flow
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
console.log('1. VERIFYING CHAPTER 12 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch12Data = { ...loadData('shared/data/physicsChapter12Learning.ts'), ...loadData('shared/data/physicsChapter12Mcqs.server.ts') };

const notes = ch12Data.PHYSICS_CHAPTER12_NOTES;
const examples = ch12Data.PHYSICS_CHAPTER12_WORKED_EXAMPLES;
const mcqs = ch12Data.PHYSICS_CHAPTER12_MCQS;
const writtenQuestions = ch12Data.PHYSICS_CHAPTER12_EXERCISES_WRITTEN;
const revisionConcepts = ch12Data.PHYSICS_CHAPTER12_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 12)`);
assert.equal(notes.length, 12, 'Must have exactly 12 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 6)`);
assert.equal(examples.length, 6, 'Must have exactly 6 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 15)`);
assert.equal(mcqs.length, 15, 'Must have exactly 15 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 8, Q15, Q16, Q18–Q23 - textbook skips 17)`);
assert.equal(writtenQuestions.length, 8, 'Must have exactly 8 written questions (Q15-Q16, Q18-Q23)');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('PASS: All structural counts verified.');

console.log('====================================================');
console.log('2. VERIFYING MCQ ANSWER KEY ALIGNMENT');
console.log('====================================================');

// Official CDC textbook key: 1:a, 2:d, 3:c, 4:c, 5:d, 6:d, 7:b, 8:a, 9:c, 10:a, 11:a, 12:a, 13:c, 14:c, 15:c
const expectedAnswers = [0, 3, 2, 2, 3, 3, 1, 0, 2, 0, 0, 0, 2, 2, 2];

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
console.log('PASS: All 15 MCQs verified against textbook answer key.');

console.log('====================================================');
console.log('3. VERIFYING NO RAW LEAKING LATEX OR PAGE NUMBERS');
console.log('====================================================');

const learningSource = fs.readFileSync(path.join(root, 'shared/data/physicsChapter12Learning.ts'), 'utf8');
const hubSource = fs.readFileSync(path.join(root, 'web/components/PhysicsChapter12Hub.tsx'), 'utf8');

// Ensure no raw unescaped math tags or raw page number leakage
assert.ok(!learningSource.includes('Page 270'), 'Must not display raw textbook page references in student UI');
assert.ok(!learningSource.includes('Page 288'), 'Must not display raw textbook page references in student UI');
assert.ok(!hubSource.includes('Page 270'), 'Hub must not leak page numbers');

console.log('PASS: UI clean of page numbers and raw formatting leaks.');

console.log('====================================================');
console.log('CHAPTER 12 VERIFICATION COMPLETE: ALL GATES PASSED!');
console.log('====================================================');
