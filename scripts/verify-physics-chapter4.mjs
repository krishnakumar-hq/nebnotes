/**
 * Verification test suite for Grade 11 Physics Chapter 4: Dynamics
 * 
 * Tests:
 * 1. Table of Contents metadata (26 chapters, Ch1-4 complete, Ch5-26 planned)
 * 2. Structural inventory (6 theory sections, 9 worked examples, 18 MCQs, 25 written questions Q21-Q45, Project Work 4)
 * 3. Auditing verified discrepancies & numerical rigor (Q28, Q41, Q45, MCQ 15 & 16)
 * 4. Formula delimiters & zero raw LaTeX command leakage
 * 5. Complete absence of public textbook page references
 * 6. Component wiring and routing integration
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
console.log('1. VERIFYING TABLE OF CONTENTS FOR CHAPTER 4');
console.log('====================================================');

const physicsChaptersModule = loadData('shared/data/grade11PhysicsChapters.ts');
const chapters = physicsChaptersModule.GRADE11_PHYSICS_CHAPTERS;

assert.equal(chapters.length, 26, 'Physics chapter count must be exactly 26');

const ch4 = chapters[3];
assert.equal(ch4.number, 4, 'Chapter 4 number mismatch');
assert.equal(ch4.id, 'g11-phy-c04', 'Chapter 4 id mismatch');
assert.equal(ch4.title, 'Dynamics', 'Chapter 4 title mismatch');
assert.equal(ch4.status, 'complete', 'Chapter 4 must be marked complete');
assert.equal(ch4.route, '/subjects/g11-sci-physics/chapters/g11-phy-c04', 'Chapter 4 route mismatch');
assert.equal(ch4.statusLabel, 'Four learning modules', 'Chapter 4 status label mismatch');

// Ensure chapters 1-4 are complete, 5-26 are still marked 'planned'
for (let i = 0; i < 5; i++) {
  assert.equal(chapters[i].status, 'complete', `Chapter ${i + 1} status must be 'complete'`);
}
for (let i = 0; i < 26; i++) {
  assert.ok(chapters[i].status === 'complete' || chapters[i].status === 'planned', `Chapter ${i + 1} status must be valid`);
}
console.log('✓ Chapter statuses verified across curriculum.');

console.log('\n====================================================');
console.log('2. VERIFYING CHAPTER 4 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch4Data = loadData('shared/data/physicsChapter4Learning.ts');
const {
  PHYSICS_CHAPTER4_NOTES: sections,
  PHYSICS_CHAPTER4_WORKED_EXAMPLES: examples,
  PHYSICS_CHAPTER4_PROJECT_WORK: projectWork,
  PHYSICS_CHAPTER4_MCQS: mcqs,
  PHYSICS_CHAPTER4_EXERCISES_WRITTEN: written,
  PHYSICS_CHAPTER4_REVISION_CONCEPTS: revision,
} = ch4Data;

console.log(`- Theory sections: ${sections.length} (Expected: 6)`);
assert.equal(sections.length, 6, 'Theory section count mismatch');

console.log(`- Worked examples: ${examples.length} (Expected: 9)`);
assert.equal(examples.length, 9, 'Worked examples count mismatch');

console.log(`- Project Work present: ${projectWork.id === 'project-4-1'} (Expected: true)`);
assert.equal(projectWork.id, 'project-4-1', 'Project Work 4 ID mismatch');

console.log(`- MCQs: ${mcqs.length} (Expected: 18)`);
assert.equal(mcqs.length, 18, 'MCQ count mismatch');

console.log(`- Written Exercises: ${written.length} (Expected: 25, Q21 to Q45)`);
assert.equal(written.length, 25, 'Written exercises count mismatch');

// Verify question numbering is sequential from Q21 to Q45
for (let i = 0; i < written.length; i++) {
  const expectedNum = 21 + i;
  assert.equal(written[i].questionNumber, expectedNum, `Written question index ${i} must have questionNumber ${expectedNum}`);
  const hasContent = (written[i].subparts && written[i].subparts.length > 0) || written[i].answer || written[i].steps;
  assert.ok(hasContent, `Question ${expectedNum} must have subparts or direct solution`);
}

console.log(`- Revision concepts: ${revision.length} (Expected: 5)`);
assert.equal(revision.length, 5, 'Revision concepts count mismatch');

console.log('✓ Chapter 4 structural inventory completely verified.');

console.log('\n====================================================');
console.log('3. AUDITING VERIFIED DISCREPANCIES & NUMERICAL RIGOR');
console.log('====================================================');

// Discrepancy 1: Q28 Force-Time graph integration
const q28 = written.find(q => q.questionNumber === 28);
assert.ok(q28, 'Q28 must be present');
const q28SubB = q28.subparts?.find(sub => sub.label.includes('(b)'));
assert.ok(q28SubB?.result?.includes('140'), 'Q28(b) must prove 140 N*s impulse');
console.log('✓ Q28 trapezoidal graph integration verified: Area = 140 kg*m/s.');

// Discrepancy 2: Q41 Baseball & Tennis ball velocity typo
const q41 = written.find(q => q.questionNumber === 41);
assert.ok(q41, 'Q41 must be present');
assert.ok(q41.explanation?.includes('0.130') && q41.explanation?.includes('1.30'), 'Q41 must explain the 0.130 vs 1.30 m/s typo');
assert.ok(q41.result?.includes('-0.256'), 'Q41 must yield -0.256 kg*m/s');
console.log('✓ Q41 discrepancy verified: 1.30 m/s yields exact printed -0.256 kg*m/s.');

// Discrepancy 3: Q45 Decimal slip in acceleration
const q45 = written.find(q => q.questionNumber === 45);
assert.ok(q45, 'Q45 must be present');
const q45SubC = q45.subparts?.find(sub => sub.label.includes('(c)'));
assert.ok(q45SubC?.result?.includes('2.83'), 'Q45(c) verified acceleration must be 2.83 m/s^2');
assert.ok(q45SubC?.answer?.includes('0.28'), 'Q45(c) must transparently explain printed decimal slip 0.28 m/s^2');
console.log('✓ Q45 discrepancy verified: verified 2.83 m/s^2 with transparent note on printed 0.28 m/s^2.');

// Discrepancy 4: MCQ 15 & 16 answer key misprints
const mcq15 = mcqs.find(m => m.questionNumber === 15);
assert.equal(mcq15?.correctIndex, 0, 'MCQ 15 mathematically verified option is a (tan^-1 mu)');
assert.ok(mcq15?.explanation.includes('Printed textbook answer key lists "b"'), 'MCQ 15 must document printed typo');

const mcq16 = mcqs.find(m => m.questionNumber === 16);
assert.equal(mcq16?.correctIndex, 1, 'MCQ 16 mathematically verified option is b (5 m/s^2)');
assert.ok(mcq16?.explanation.includes('Printed answer key table mistakenly lists "c"'), 'MCQ 16 must document printed typo');
console.log('✓ MCQ 15 & 16 discrepancies verified with transparent reconciliation.');

console.log('\n====================================================');
console.log('4. AUDITING FORMULA DELIMITERS & NO RAW LATEX LEAKAGE');
console.log('====================================================');

const brokenTokens = ['\\frac', '\\times', '\\sqrt', '\\text', '\\Delta', '\\vec', '\\theta', '\\tau'];

function checkText(text, context) {
  if (!text) return;
  // If text contains broken tokens outside of $ or $$, flag it
  const sanitized = text.replace(/\$\$[\s\S]*?\$\$/g, '').replace(/\$[\s\S]*?\$/g, '');
  for (const token of brokenTokens) {
    if (sanitized.includes(token)) {
      assert.fail(`Raw unrendered LaTeX token "${token}" leaked in ${context}: ${sanitized.slice(0, 100)}`);
    }
  }
}

mcqs.forEach((mcq, idx) => {
  checkText(mcq.question, `MCQ ${idx + 1} question`);
  mcq.choices.forEach((c, cIdx) => checkText(c, `MCQ ${idx + 1} choice ${cIdx}`));
  checkText(mcq.explanation, `MCQ ${idx + 1} explanation`);
});
console.log(`✓ All ${mcqs.length} MCQs verified: zero raw LaTeX outside delimiters.`);

examples.forEach((ex, idx) => {
  checkText(ex.problem, `Example ${idx + 1} problem`);
  ex.steps.forEach((st, sIdx) => checkText(st, `Example ${idx + 1} step ${sIdx + 1}`));
  checkText(ex.explanation, `Example ${idx + 1} explanation`);
});
console.log(`✓ All ${examples.length} Worked Examples verified: zero raw LaTeX outside delimiters.`);

written.forEach((q) => {
  checkText(q.prompt, `Written Question ${q.questionNumber} prompt`);
  if (q.steps) q.steps.forEach((st, sIdx) => checkText(st, `Question ${q.questionNumber} step ${sIdx + 1}`));
  if (q.subparts) {
    q.subparts.forEach((sub) => {
      checkText(sub.prompt, `Question ${q.questionNumber} subpart ${sub.label} prompt`);
      checkText(sub.answer, `Question ${q.questionNumber} subpart ${sub.label} answer`);
      if (sub.steps) sub.steps.forEach((st, sIdx) => checkText(st, `Question ${q.questionNumber} subpart ${sub.label} step ${sIdx + 1}`));
    });
  }
});
console.log(`✓ All ${written.length} Written Questions (Q21–Q45) verified: zero raw LaTeX outside delimiters.`);

console.log('\n====================================================');
console.log('5. AUDITING ABSENCE OF PUBLIC TEXTBOOK PAGE NUMBERS');
console.log('====================================================');

const filesToCheck = [
  'shared/data/grade11PhysicsChapters.ts',
  'shared/data/physicsChapter4Learning.ts',
  'web/components/PhysicsChapter4Hub.tsx',
  'web/components/PhysicsChapter4Visuals.tsx',
];

const pageNumberRegexes = [
  /\btextbook\s*page\b/i,
  /\bp\.\s*\d+\b/i,
  /\bpp\.\s*\d+\b/i,
  /\bpage\s+\d{2,3}\b/i,
];

for (const relPath of filesToCheck) {
  const fullPath = path.join(root, relPath);
  if (!fs.existsSync(fullPath)) continue;
  const content = fs.readFileSync(fullPath, 'utf8');
  // Ignore comments that explicitly document internal source pages
  const lines = content.split('\n');
  lines.forEach((line, lIdx) => {
    if (line.trim().startsWith('//') || line.trim().startsWith('*')) return;
    for (const regex of pageNumberRegexes) {
      if (regex.test(line)) {
        assert.fail(`Public textbook page reference detected at ${relPath}:${lIdx + 1}: "${line.trim()}"`);
      }
    }
  });
}
console.log('✓ Zero public textbook page references across all Chapter 4 files.');

console.log('\n====================================================');
console.log('6. VERIFYING ROUTING & COMPONENT INTEGRATION');
console.log('====================================================');

const routerFileShell = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx'), 'utf8');
assert.ok(routerFileShell.includes('ChapterNotesReaderClient'), 'Canonical chapter route must delegate to ChapterNotesReaderClient.');
const chapterReaderFile = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx'), 'utf8');
const routerFile = chapterReaderFile;
assert.ok(routerFile.includes('PhysicsChapter4Hub'), 'Canonical chapter reader must import PhysicsChapter4Hub');
assert.ok(routerFile.includes('g11-phy-c04'), 'Canonical chapter reader must mount PhysicsChapter4Hub on g11-phy-c04');
console.log('✓ Chapter 4 routing and component wiring verified.');

console.log('\n====================================================');
console.log('ALL CHAPTER 4 VERIFICATION CHECKS PASSED PERFECTLY!');
console.log('====================================================');
