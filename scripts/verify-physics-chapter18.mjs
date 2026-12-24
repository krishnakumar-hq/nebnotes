/**
 * Verification test suite for Grade 11 Physics Chapter 18: Dispersion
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
console.log('1. VERIFYING CHAPTER 18 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch18Data = { ...loadData('shared/data/physicsChapter18Learning.ts'), ...loadData('shared/data/physicsChapter18Mcqs.server.ts') };

const notes = ch18Data.PHYSICS_CHAPTER18_NOTES;
const examples = ch18Data.PHYSICS_CHAPTER18_WORKED_EXAMPLES;
const mcqs = ch18Data.PHYSICS_CHAPTER18_MCQS;
const writtenQuestions = ch18Data.PHYSICS_CHAPTER18_EXERCISES_WRITTEN;
const revisionConcepts = ch18Data.PHYSICS_CHAPTER18_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 8)`);
assert.equal(notes.length, 8, 'Must have exactly 8 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 4)`);
assert.equal(examples.length, 4, 'Must have exactly 4 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 8)`);
assert.equal(mcqs.length, 8, 'Must have exactly 8 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 13, Q9–Q21)`);
assert.equal(writtenQuestions.length, 13, 'Must have exactly 13 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('PASS: All structural counts verified.');

console.log('====================================================');
console.log('2. VERIFYING MCQ ANSWER KEY ALIGNMENT');
console.log('====================================================');

// Official textbook key for Chapter 18 (p. 376):
// 1: b, 2: c, 3: d, 4: b, 5: b, 6: b, 7: c, 8: c
const expectedOfficialKeys = ['b', 'c', 'd', 'b', 'b', 'b', 'c', 'c'];

mcqs.forEach((mcq, idx) => {
  const chosenLetter = String.fromCharCode(97 + mcq.correctIndex); // 'a', 'b', 'c', 'd'
  const expectedLetter = expectedOfficialKeys[idx];
  console.log(`MCQ ${mcq.questionNumber}: Selected (${chosenLetter}) vs Expected (${expectedLetter})`);
  assert.equal(chosenLetter, expectedLetter, `MCQ ${mcq.questionNumber} answer letter mismatch`);
  assert.ok(mcq.question.length > 10, `MCQ ${mcq.questionNumber} question prompt too short`);
  assert.equal(mcq.choices.length, 4, `MCQ ${mcq.questionNumber} must have 4 choices`);
  assert.ok(mcq.explanation.length > 20, `MCQ ${mcq.questionNumber} missing explanation`);
});
console.log('PASS: All MCQs strictly match official answer keys.');

console.log('====================================================');
console.log('3. VERIFYING WRITTEN QUESTIONS SUBPARTS & INTEGRITY');
console.log('====================================================');

const expectedQuestionNumbers = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];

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
console.log('PASS: All 4 worked examples are complete.');

console.log('====================================================');
console.log('ALL CHAPTER 18 VERIFICATION CHECKS PASSED (100%)');
console.log('====================================================');
