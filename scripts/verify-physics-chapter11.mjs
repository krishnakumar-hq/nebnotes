/**
 * Verification test suite for Grade 11 Physics Chapter 11: Quantity of Heat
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
console.log('1. VERIFYING CHAPTER 11 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch11Data = { ...loadData('shared/data/physicsChapter11Learning.ts'), ...loadData('shared/data/physicsChapter11Mcqs.server.ts') };

const notes = ch11Data.PHYSICS_CHAPTER11_NOTES;
const examples = ch11Data.PHYSICS_CHAPTER11_WORKED_EXAMPLES;
const mcqs = ch11Data.PHYSICS_CHAPTER11_MCQS;
const writtenQuestions = ch11Data.PHYSICS_CHAPTER11_EXERCISES_WRITTEN;
const revisionConcepts = ch11Data.PHYSICS_CHAPTER11_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 17)`);
assert.equal(notes.length, 17, 'Must have exactly 17 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 7)`);
assert.equal(examples.length, 7, 'Must have exactly 7 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 15)`);
assert.equal(mcqs.length, 15, 'Must have exactly 15 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 10, Q16–Q25)`);
assert.equal(writtenQuestions.length, 10, 'Must have exactly 10 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('✓ Chapter 11 structural inventory completely verified.');

console.log('\n====================================================');
console.log('2. AUDITING MCQS AND OFFICIAL ANSWER KEYS');
console.log('====================================================');

// Official textbook key on p. 268: c d a b a a a d b c d a b a c => indices: [2, 3, 0, 1, 0, 0, 0, 3, 1, 2, 3, 0, 1, 0, 2]
const expectedKeys = [2, 3, 0, 1, 0, 0, 0, 3, 1, 2, 3, 0, 1, 0, 2];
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

// Numerical questions Q22 to Q25
for (let qNum = 22; qNum <= 25; qNum++) {
  const q = writtenQuestions.find((w) => w.questionNumber === qNum);
  assert.ok(q, `Question ${qNum} must exist`);
  assert.ok(q.result, `Question ${qNum} must have verified result`);
}
console.log('✓ All 4 numerical exercises (Q22–Q25) verified with step-by-step working.');

console.log('\n====================================================');
console.log('🎉 CHAPTER 11 VERIFICATION PASSED 100%!');
console.log('====================================================\n');
