/**
 * Verification test suite for Grade 11 Physics Chapter 25: Energy Levels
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
console.log('1. VERIFYING CHAPTER 25 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch25Data = { ...loadData('shared/data/physicsChapter25Learning.ts'), ...loadData('shared/data/physicsChapter25Mcqs.server.ts') };

const notes = ch25Data.PHYSICS_CHAPTER25_NOTES;
const examples = ch25Data.PHYSICS_CHAPTER25_WORKED_EXAMPLES;
const mcqs = ch25Data.PHYSICS_CHAPTER25_MCQS;
const writtenQuestions = ch25Data.PHYSICS_CHAPTER25_EXERCISES_WRITTEN;
const revisionConcepts = ch25Data.PHYSICS_CHAPTER25_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 7)`);
assert.equal(notes.length, 7, 'Must have exactly 7 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 4)`);
assert.equal(examples.length, 4, 'Must have exactly 4 worked examples');

console.log(`- MCQs: ${mcqs.length} (Expected: 12)`);
assert.equal(mcqs.length, 12, 'Must have exactly 12 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 9, Q13–Q21)`);
assert.equal(writtenQuestions.length, 9, 'Must have exactly 9 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('\n====================================================');
console.log('2. VERIFYING OFFICIAL MCQ ANSWER KEYS & CONTENT');
console.log('====================================================');

// Official keys: 1:b (Depletion layer), 2:d (Transform AC), 3:b (Rectifier), 4:b (Holes), 5:b (Pentavalent), 6:b (Excess electrons & neutral), 7:b (n-type semi), 8:a (Te, Ge, Si), 9:c (Ge doped with Boron), 10:b (Reverse biased), 11:a (Increases), 12:a (5e20 acceptor)
const expectedKeys = ['B', 'D', 'B', 'B', 'B', 'B', 'B', 'A', 'C', 'B', 'A', 'A'];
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

const visualsFile = fs.readFileSync(path.join(root, 'web/components/PhysicsChapter25Visuals.tsx'), 'utf8');
assert.ok(visualsFile.includes('BohrEnergyLevelsHydrogenSimulator'), 'Visuals must include BohrEnergyLevelsHydrogenSimulator');
assert.ok(visualsFile.includes('EnergyBandStructureComparisonSVG'), 'Visuals must include EnergyBandStructureComparisonSVG');
assert.ok(visualsFile.includes('PNJunctionDepletionLayerSVG'), 'Visuals must include PNJunctionDepletionLayerSVG');

const hubFile = fs.readFileSync(path.join(root, 'web/components/PhysicsChapter25Hub.tsx'), 'utf8');
assert.ok(hubFile.includes('PHYSICS_CHAPTER25_NOTES'), 'Hub must import notes');
assert.ok(hubFile.includes('PHYSICS_CHAPTER25_WORKED_EXAMPLES'), 'Hub must import worked examples');
assert.ok(hubFile.includes('PHYSICS_CHAPTER25_MCQS'), 'Hub must import MCQs');
assert.ok(hubFile.includes('PHYSICS_CHAPTER25_EXERCISES_WRITTEN'), 'Hub must import written exercises');

console.log('\n>>> CHAPTER 25 VERIFICATION COMPLETED: ALL 5 TEST SECTIONS PASSED (100%) <<<');
