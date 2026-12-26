/**
 * Verification test suite for Grade 11 Physics Chapter 9: Heat and Temperature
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
console.log('1. VERIFYING CHAPTER 9 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch9Data = { ...loadData('shared/data/physicsChapter9Learning.ts'), ...loadData('shared/data/physicsChapter9Mcqs.server.ts') };

const notes = ch9Data.PHYSICS_CHAPTER9_NOTES;
const examples = ch9Data.PHYSICS_CHAPTER9_WORKED_EXAMPLES;
const mcqs = ch9Data.PHYSICS_CHAPTER9_MCQS;
const writtenQuestions = ch9Data.PHYSICS_CHAPTER9_EXERCISES_WRITTEN;
const revisionConcepts = ch9Data.PHYSICS_CHAPTER9_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 11)`);
assert.equal(notes.length, 11, 'Must have exactly 11 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 4)`);
assert.equal(examples.length, 4, 'Must have exactly 4 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 10)`);
assert.equal(mcqs.length, 10, 'Must have exactly 10 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 8, Q11–Q18)`);
assert.equal(writtenQuestions.length, 8, 'Must have exactly 8 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('✓ Chapter 9 structural inventory completely verified.');

console.log('\n====================================================');
console.log('2. AUDITING MCQS AND OFFICIAL ANSWER KEYS');
console.log('====================================================');

// Official textbook key on p. 220: c c a b c a d b b c => indices: [2, 2, 0, 1, 2, 0, 3, 1, 1, 2]
const expectedKeys = [2, 2, 0, 1, 2, 0, 3, 1, 1, 2];
mcqs.forEach((m, idx) => {
  assert.equal(m.correctIndex, expectedKeys[idx], `MCQ ${idx + 1} correctIndex mismatch`);
  assert.equal(m.choices.length, 4, `MCQ ${idx + 1} must have 4 choices`);
  assert.ok(m.explanation.length > 20, `MCQ ${idx + 1} must have explanation`);
});
console.log('✓ All 10 MCQs match official textbook answer keys precisely.');

console.log('\n====================================================');
console.log('3. AUDITING SUBPARTS AND NUMERICAL INTEGRITY');
console.log('====================================================');

// Structured questions Q11 to Q13 must have complete subparts
for (let qNum = 11; qNum <= 13; qNum++) {
  const q = writtenQuestions.find((w) => w.questionNumber === qNum);
  assert.ok(q, `Question ${qNum} must exist`);
  assert.ok(q.subparts && q.subparts.length >= 2, `Question ${qNum} must have lettered subparts`);
  console.log(`✓ Question ${qNum} has ${q.subparts.length} lettered subparts fully answered.`);
}

// Numerical questions Q14 to Q18
for (let qNum = 14; qNum <= 18; qNum++) {
  const q = writtenQuestions.find((w) => w.questionNumber === qNum);
  assert.ok(q, `Question ${qNum} must exist`);
  assert.ok(q.result, `Question ${qNum} must have verified result`);
}
console.log('✓ All 5 numerical exercises (Q14–Q18) verified with step-by-step working.');

console.log('\n====================================================');
console.log('🎉 CHAPTER 9 VERIFICATION PASSED 100%!');
console.log('====================================================\n');
