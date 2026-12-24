/**
 * Verification test suite for Grade 11 Physics Chapter 19: Electric Charges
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
console.log('1. VERIFYING CHAPTER 19 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch19Data = { ...loadData('shared/data/physicsChapter19Learning.ts'), ...loadData('shared/data/physicsChapter19Mcqs.server.ts') };

const notes = ch19Data.PHYSICS_CHAPTER19_NOTES;
const examples = ch19Data.PHYSICS_CHAPTER19_WORKED_EXAMPLES;
const mcqs = ch19Data.PHYSICS_CHAPTER19_MCQS;
const writtenQuestions = ch19Data.PHYSICS_CHAPTER19_EXERCISES_WRITTEN;
const revisionConcepts = ch19Data.PHYSICS_CHAPTER19_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 7)`);
assert.equal(notes.length, 7, 'Must have exactly 7 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 3)`);
assert.equal(examples.length, 3, 'Must have exactly 3 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 6)`);
assert.equal(mcqs.length, 6, 'Must have exactly 6 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 5, Q1–Q5)`);
assert.equal(writtenQuestions.length, 5, 'Must have exactly 5 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('PASS: All structural counts verified.');

console.log('====================================================');
console.log('2. VERIFYING MCQ ANSWER INTEGRITY');
console.log('====================================================');

mcqs.forEach((mcq) => {
  assert.ok(mcq.question.length > 10, `MCQ ${mcq.questionNumber} question prompt too short`);
  assert.equal(mcq.choices.length, 4, `MCQ ${mcq.questionNumber} must have 4 choices`);
  assert.ok(mcq.correctIndex >= 0 && mcq.correctIndex < 4, `MCQ ${mcq.questionNumber} invalid correctIndex`);
  assert.ok(mcq.explanation.length > 20, `MCQ ${mcq.questionNumber} missing explanation`);
  console.log(`MCQ ${mcq.questionNumber}: OK (Key: ${String.fromCharCode(65 + mcq.correctIndex)})`);
});
console.log('PASS: All MCQs verified.');

console.log('====================================================');
console.log('3. VERIFYING WRITTEN QUESTIONS SUBPARTS & INTEGRITY');
console.log('====================================================');

const expectedQuestionNumbers = [1, 2, 3, 4, 5];

writtenQuestions.forEach((q, idx) => {
  assert.equal(q.questionNumber, expectedQuestionNumbers[idx], `Question number mismatch at index ${idx}`);
  if (q.subparts) {
    assert.ok(q.subparts.length >= 1, `Question ${q.questionNumber} must have subparts`);
    q.subparts.forEach((sub) => {
      assert.ok(sub.label && sub.label.length > 0, `Subpart missing label in Q${q.questionNumber}`);
      assert.ok(sub.prompt && sub.prompt.length > 5, `Subpart missing prompt in Q${q.questionNumber}`);
      assert.ok(sub.answer && sub.answer.length > 10, `Subpart missing answer in Q${q.questionNumber}`);
    });
    console.log(`Question ${q.questionNumber}: OK (${q.subparts.length} subparts: ${q.subparts.map(s => s.label).join(', ')})`);
  } else {
    assert.ok(q.prompt && q.prompt.length > 10, `Question ${q.questionNumber} missing prompt`);
    assert.ok((q.answer && q.answer.length > 10) || (q.steps && q.steps.length > 0), `Question ${q.questionNumber} missing solution`);
    console.log(`Question ${q.questionNumber}: OK (Numerical Problem with detailed steps)`);
  }
});
console.log('PASS: All written questions and subparts verified.');

console.log('====================================================');
console.log('4. VERIFYING WORKED EXAMPLES MATHEMATICAL COMPLETENESS');
console.log('====================================================');

examples.forEach((ex, idx) => {
  console.log(`Verifying Example ${idx + 1}: ${ex.title}...`);
  assert.ok(ex.problem.length > 15, `Example ${idx + 1} problem statement too short`);
  assert.ok(ex.steps.length > 0, `Example ${idx + 1} must show steps`);
  assert.ok(ex.result.length > 0, `Example ${idx + 1} must have final result`);
  assert.ok(ex.explanation.length > 0, `Example ${idx + 1} must have explanation`);
});
console.log('PASS: All 3 worked examples are complete.');

console.log('====================================================');
console.log('ALL CHAPTER 19 VERIFICATION CHECKS PASSED (100%)');
console.log('====================================================');
