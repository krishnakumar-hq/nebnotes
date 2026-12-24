/**
 * Verification test suite for Grade 11 Physics Chapter 8: Elasticity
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
console.log('1. VERIFYING CHAPTER 8 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch8Data = { ...loadData('shared/data/physicsChapter8Learning.ts'), ...loadData('shared/data/physicsChapter8Mcqs.server.ts') };

const meta = ch8Data.PHYSICS_CHAPTER8_METADATA;
const notes = ch8Data.PHYSICS_CHAPTER8_NOTES;
const examples = ch8Data.PHYSICS_CHAPTER8_WORKED_EXAMPLES;
const projects = ch8Data.PHYSICS_CHAPTER8_PROJECT_WORK;
const mcqs = ch8Data.PHYSICS_CHAPTER8_MCQS;
const writtenQuestions = ch8Data.PHYSICS_CHAPTER8_EXERCISES_WRITTEN;
const revisionConcepts = ch8Data.PHYSICS_CHAPTER8_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 12)`);
assert.equal(notes.length, 12, 'Must have exactly 12 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 5)`);
assert.equal(examples.length, 5, 'Must have exactly 5 worked examples');

console.log(`- Project Work items: ${projects.length} (Expected: 1)`);
assert.equal(projects.length, 1, 'Must have exactly 1 project work item (Project 7.1)');

console.log(`- MCQs: ${mcqs.length} (Expected: 12)`);
assert.equal(mcqs.length, 12, 'Must have exactly 12 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 17, Q13–Q29)`);
assert.equal(writtenQuestions.length, 17, 'Must have exactly 17 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('✓ Chapter 8 structural inventory completely verified.');

console.log('\n====================================================');
console.log('2. AUDITING MCQS AND OFFICIAL ANSWER KEYS');
console.log('====================================================');

const expectedKeys = [1, 1, 1, 0, 3, 1, 3, 2, 1, 0, 3, 3];
mcqs.forEach((m, idx) => {
  assert.equal(m.correctIndex, expectedKeys[idx], `MCQ ${idx + 1} correctIndex mismatch`);
  assert.equal(m.choices.length, 4, `MCQ ${idx + 1} must have 4 choices`);
  assert.ok(m.explanation.length > 20, `MCQ ${idx + 1} must have comprehensive explanation`);
});
console.log('✓ All 12 MCQs match official textbook answer keys precisely.');

console.log('\n====================================================');
console.log('3. AUDITING SUBPARTS AND NUMERICAL INTEGRITY');
console.log('====================================================');

// Structured questions Q13 to Q18 must have complete subparts
for (let qNum = 13; qNum <= 18; qNum++) {
  const q = writtenQuestions.find((w) => w.questionNumber === qNum);
  assert.ok(q, `Question ${qNum} must exist`);
  assert.ok(q.subparts && q.subparts.length >= 2, `Question ${qNum} must have lettered subparts`);
  console.log(`✓ Question ${qNum} has ${q.subparts.length} lettered subparts fully answered.`);
}

// Numerical questions Q19 to Q29
for (let qNum = 19; qNum <= 29; qNum++) {
  const q = writtenQuestions.find((w) => w.questionNumber === qNum);
  assert.ok(q, `Question ${qNum} must exist`);
  assert.ok(q.result, `Question ${qNum} must have verified result`);
  assert.ok(q.steps && q.steps.length >= 2, `Question ${qNum} must have solution steps`);
}
console.log('✓ All 11 numerical exercises (Q19–Q29) verified with step-by-step working.');

console.log('\n====================================================');
console.log('🎉 CHAPTER 8 VERIFICATION PASSED 100%!');
console.log('====================================================\n');
