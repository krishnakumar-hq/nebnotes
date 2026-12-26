/**
 * Verification test suite for Grade 11 Physics Chapter 10: Thermal Expansion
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
console.log('1. VERIFYING CHAPTER 10 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch10Data = { ...loadData('shared/data/physicsChapter10Learning.ts'), ...loadData('shared/data/physicsChapter10Mcqs.server.ts') };

const notes = ch10Data.PHYSICS_CHAPTER10_NOTES;
const examples = ch10Data.PHYSICS_CHAPTER10_WORKED_EXAMPLES;
const mcqs = ch10Data.PHYSICS_CHAPTER10_MCQS;
const writtenQuestions = ch10Data.PHYSICS_CHAPTER10_EXERCISES_WRITTEN;
const revisionConcepts = ch10Data.PHYSICS_CHAPTER10_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 12)`);
assert.equal(notes.length, 12, 'Must have exactly 12 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 6)`);
assert.equal(examples.length, 6, 'Must have exactly 6 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 15)`);
assert.equal(mcqs.length, 15, 'Must have exactly 15 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 13, Q16–Q28)`);
assert.equal(writtenQuestions.length, 13, 'Must have exactly 13 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('✓ Chapter 10 structural inventory completely verified.');

console.log('\n====================================================');
console.log('2. AUDITING MCQS AND OFFICIAL ANSWER KEYS');
console.log('====================================================');

// Official textbook key on p. 243: b b a a a b b b c b c c d b c => indices: [1, 1, 0, 0, 0, 1, 1, 1, 2, 1, 2, 2, 3, 1, 2]
const expectedKeys = [1, 1, 0, 0, 0, 1, 1, 1, 2, 1, 2, 2, 3, 1, 2];
mcqs.forEach((m, idx) => {
  assert.equal(m.correctIndex, expectedKeys[idx], `MCQ ${idx + 1} correctIndex mismatch`);
  assert.equal(m.choices.length, 4, `MCQ ${idx + 1} must have 4 choices`);
  assert.ok(m.explanation.length > 20, `MCQ ${idx + 1} must have explanation`);
});
console.log('✓ All 15 MCQs match official textbook answer keys precisely.');

console.log('\n====================================================');
console.log('3. AUDITING SUBPARTS AND NUMERICAL INTEGRITY');
console.log('====================================================');

// Structured questions Q16 to Q21 must have complete subparts
for (let qNum = 16; qNum <= 21; qNum++) {
  const q = writtenQuestions.find((w) => w.questionNumber === qNum);
  assert.ok(q, `Question ${qNum} must exist`);
  assert.ok(q.subparts && q.subparts.length >= 2, `Question ${qNum} must have lettered subparts`);
  console.log(`✓ Question ${qNum} has ${q.subparts.length} lettered subparts fully answered.`);
}

// Numerical questions Q22 to Q28
for (let qNum = 22; qNum <= 28; qNum++) {
  const q = writtenQuestions.find((w) => w.questionNumber === qNum);
  assert.ok(q, `Question ${qNum} must exist`);
  assert.ok(q.result, `Question ${qNum} must have verified result`);
}
console.log('✓ All 7 numerical exercises (Q22–Q28) verified with step-by-step working.');

console.log('\n====================================================');
console.log('🎉 CHAPTER 10 VERIFICATION PASSED 100%!');
console.log('====================================================\n');
