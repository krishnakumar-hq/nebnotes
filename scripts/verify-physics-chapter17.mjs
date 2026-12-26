/**
 * Verification test suite for Grade 11 Physics Chapter 17: Lens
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
console.log('1. VERIFYING CHAPTER 17 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch17Data = { ...loadData('shared/data/physicsChapter17Learning.ts'), ...loadData('shared/data/physicsChapter17Mcqs.server.ts') };

const notes = ch17Data.PHYSICS_CHAPTER17_NOTES;
const examples = ch17Data.PHYSICS_CHAPTER17_WORKED_EXAMPLES;
const mcqs = ch17Data.PHYSICS_CHAPTER17_MCQS;
const writtenQuestions = ch17Data.PHYSICS_CHAPTER17_EXERCISES_WRITTEN;
const revisionConcepts = ch17Data.PHYSICS_CHAPTER17_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 8)`);
assert.equal(notes.length, 8, 'Must have exactly 8 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 5)`);
assert.equal(examples.length, 5, 'Must have exactly 5 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 11)`);
assert.equal(mcqs.length, 11, 'Must have exactly 11 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 9, Q12–Q20)`);
assert.equal(writtenQuestions.length, 9, 'Must have exactly 9 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('PASS: All structural counts verified.');

console.log('====================================================');
console.log('2. VERIFYING MCQ ANSWER KEY ALIGNMENT');
console.log('====================================================');

// Official textbook key for Chapter 17 (p. 363):
// 1: b, 2: a, 3: d, 4: a, 5: a, 6: c, 7: d, 8: b, 9: b, 10: b, 11: a
const expectedOfficialKeys = ['b', 'a', 'd', 'a', 'a', 'c', 'd', 'b', 'b', 'b', 'a'];

mcqs.forEach((mcq, idx) => {
  const chosenLetter = String.fromCharCode(97 + mcq.correctIndex); // 'a', 'b', 'c', 'd'
  const expectedLetter = expectedOfficialKeys[idx];
  console.log(`MCQ ${mcq.questionNumber}: Selected (${chosenLetter}) vs Expected (${expectedLetter})`);
  assert.equal(chosenLetter, expectedLetter, `MCQ ${mcq.questionNumber} answer letter mismatch`);
  assert.ok(mcq.question.length > 10, `MCQ ${mcq.questionNumber} prompt too short`);
  assert.equal(mcq.choices.length, 4, `MCQ ${mcq.questionNumber} must have 4 choices`);
  assert.ok(mcq.explanation.length > 20, `MCQ ${mcq.questionNumber} missing explanation`);
});
console.log('PASS: All MCQs strictly match official answer keys.');

console.log('====================================================');
console.log('3. VERIFYING WRITTEN QUESTIONS SUBPARTS & INTEGRITY');
console.log('====================================================');

const expectedQuestionNumbers = [12, 13, 14, 15, 16, 17, 18, 19, 20];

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
console.log('PASS: All 5 worked examples are complete.');

console.log('====================================================');
console.log('ALL CHAPTER 17 VERIFICATION CHECKS PASSED (100%)');
console.log('====================================================');
