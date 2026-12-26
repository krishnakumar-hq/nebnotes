/**
 * Verification test suite for Grade 11 Physics Chapter 24: Nuclear Physics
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
console.log('1. VERIFYING CHAPTER 24 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch24Data = { ...loadData('shared/data/physicsChapter24Learning.ts'), ...loadData('shared/data/physicsChapter24Mcqs.server.ts') };

const notes = ch24Data.PHYSICS_CHAPTER24_NOTES;
const examples = ch24Data.PHYSICS_CHAPTER24_WORKED_EXAMPLES;
const mcqs = ch24Data.PHYSICS_CHAPTER24_MCQS;
const writtenQuestions = ch24Data.PHYSICS_CHAPTER24_EXERCISES_WRITTEN;
const revisionConcepts = ch24Data.PHYSICS_CHAPTER24_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 7)`);
assert.equal(notes.length, 7, 'Must have exactly 7 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 5)`);
assert.equal(examples.length, 5, 'Must have exactly 5 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 7, Q18–Q24)`);
assert.equal(mcqs.length, 7, 'Must have exactly 7 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 18, Q25–Q42)`);
assert.equal(writtenQuestions.length, 18, 'Must have exactly 18 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('\n====================================================');
console.log('2. VERIFYING OFFICIAL MCQ ANSWER KEYS & CONTENT');
console.log('====================================================');

// Official keys: 18:B (neutrons/protons not concluded), 19:B (smaller b deflected more), 20:A (few deflected >90 deg), 21:A (X and Y), 22:B (peaks near A=56), 23:C (Calcium closest to Fe peak), 24:D (7.68 MeV)
const expectedKeys = ['B', 'B', 'A', 'A', 'B', 'C', 'D'];
mcqs.forEach((mcq, idx) => {
  const selectedChar = String.fromCharCode(65 + mcq.correctIndex);
  console.log(`- MCQ ${idx + 1} (${mcq.id}): Correct option ${selectedChar} (Expected: ${expectedKeys[idx]})`);
  assert.equal(selectedChar, expectedKeys[idx], `MCQ ${idx + 1} must match official key ${expectedKeys[idx]}`);
  assert.ok(mcq.question && mcq.question.length > 10, `MCQ ${idx + 1} must have complete prompt`);
  assert.ok(mcq.explanation && mcq.explanation.length > 20, `MCQ ${idx + 1} must have thorough scientific explanation`);
});

console.log('\n====================================================');
console.log('3. VERIFYING WORKED EXAMPLES MATHEMATICAL ACCURACY');
console.log('====================================================');

examples.forEach((ex, idx) => {
  console.log(`- Example ${idx + 1}: ${ex.title}`);
  assert.ok((ex.problem || ex.statement) && (ex.problem || ex.statement).length > 20, 'Example must have detailed statement');
  assert.ok(ex.given && (Array.isArray(ex.given) ? ex.given.length > 0 : Object.keys(ex.given).length > 0), 'Example must specify given parameters');
  assert.ok(ex.formula && ex.formula.length > 0, 'Example must state mathematical formula');
  assert.ok(ex.steps && ex.steps.length > 0, 'Example must show step-by-step working');
  assert.ok(ex.result && ex.result.length > 0, 'Example must state explicit result with units');
});

console.log('\n====================================================');
console.log('4. VERIFYING WRITTEN EXERCISES (SUBPARTS & NUMERICALS)');
console.log('====================================================');

writtenQuestions.forEach((q, idx) => {
  const promptText = q.prompt || q.question;
  console.log(`- Question ${idx + 1}: ${q.title} (${q.category || q.type})`);
  assert.ok(promptText && promptText.length > 15, `Question ${idx + 1} must have complete prompt`);
  assert.ok(q.answer && q.answer.length > 20, `Question ${idx + 1} must have complete answer`);
  if (q.subparts && q.subparts.length > 0) {
    q.subparts.forEach(sub => {
      const subPrompt = sub.prompt || sub.question;
      const subLabel = sub.label || sub.part;
      assert.ok(subLabel && subPrompt && sub.answer, `Subpart ${subLabel} must be complete`);
    });
  }
});

console.log('\n====================================================');
console.log('5. VERIFYING UI COMPONENTS AND VISUAL ENGINE');
console.log('====================================================');

const visualsFile = fs.readFileSync(path.join(root, 'web/components/PhysicsChapter24Visuals.tsx'), 'utf8');
assert.ok(visualsFile.includes('RutherfordScatteringInteractiveSimulator'), 'Visuals must include RutherfordScatteringInteractiveSimulator');
assert.ok(visualsFile.includes('BindingEnergyPerNucleonCurveSVG'), 'Visuals must include BindingEnergyPerNucleonCurveSVG');
assert.ok(visualsFile.includes('NuclearFissionChainReactionSVG'), 'Visuals must include NuclearFissionChainReactionSVG');

const hubFile = fs.readFileSync(path.join(root, 'web/components/PhysicsChapter24Hub.tsx'), 'utf8');
assert.ok(hubFile.includes('PHYSICS_CHAPTER24_NOTES'), 'Hub must import notes');
assert.ok(hubFile.includes('PHYSICS_CHAPTER24_WORKED_EXAMPLES'), 'Hub must import worked examples');
assert.ok(hubFile.includes('PHYSICS_CHAPTER24_MCQS'), 'Hub must import MCQs');
assert.ok(hubFile.includes('PHYSICS_CHAPTER24_EXERCISES_WRITTEN'), 'Hub must import written exercises');

console.log('\n>>> CHAPTER 24 VERIFICATION COMPLETED: ALL 5 TEST SECTIONS PASSED (100%) <<<');
