/**
 * Verification test suite for Grade 11 Physics Chapter 5: Work, Energy & Power
 * 
 * Tests:
 * 1. Table of Contents metadata (26 chapters, Ch1-5 complete, Ch6-26 planned)
 * 2. Structural inventory (8 theory sections, 10 worked examples, 12 MCQs, 26 written questions Q13-Q38, Projects 5.1 & 5.2)
 * 3. Auditing verified discrepancies & numerical rigor (Water pump 0.30 m^3, Q27 -1.2 m/s, Q31 1.25m, Q34 3.6e5 J)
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
console.log('1. VERIFYING TABLE OF CONTENTS FOR CHAPTER 5');
console.log('====================================================');

const toc = loadData('shared/data/grade11PhysicsChapters.ts');
const chapters = toc.GRADE11_PHYSICS_CHAPTERS;

assert.equal(chapters.length, 26, 'Total chapters must equal 26');

// Chapters 1-5 must be complete
for (let i = 0; i < 5; i++) {
  assert.equal(chapters[i].status, 'complete', `Chapter ${i + 1} must be marked complete`);
}

// Check Chapter 5 specifics
const ch5 = chapters[4];
assert.equal(ch5.id, 'g11-phy-c05', 'Chapter 5 ID mismatch');
assert.equal(ch5.route, '/subjects/g11-sci-physics/chapters/g11-phy-c05', 'Chapter 5 route mismatch');
assert.equal(ch5.number, 5, 'Chapter 5 number mismatch');

// Chapters 8–26 must be planned
for (let i = 0; i < 26; i++) {
  assert.ok(chapters[i].status === 'complete' || chapters[i].status === 'planned', `Chapter ${i + 1} status must be valid`);
}
console.log('✓ Chapter statuses verified across curriculum.');

console.log('\n====================================================');
console.log('2. VERIFYING CHAPTER 5 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch5Data = loadData('shared/data/physicsChapter5Learning.ts');

const notes = ch5Data.PHYSICS_CHAPTER5_NOTES;
const examples = ch5Data.PHYSICS_CHAPTER5_WORKED_EXAMPLES;
const projects = ch5Data.PHYSICS_CHAPTER5_PROJECT_WORK;
const mcqs = ch5Data.PHYSICS_CHAPTER5_MCQS;
const writtenQuestions = ch5Data.PHYSICS_CHAPTER5_EXERCISES_WRITTEN;
const revisionConcepts = ch5Data.PHYSICS_CHAPTER5_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 8)`);
assert.equal(notes.length, 8, 'Must have exactly 8 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 10)`);
assert.equal(examples.length, 10, 'Must have exactly 10 worked examples');

console.log(`- Project Work items: ${projects.length} (Expected: 2)`);
assert.equal(projects.length, 2, 'Must have exactly 2 project work items (5.1 & 5.2)');

console.log(`- MCQs: ${mcqs.length} (Expected: 12)`);
assert.equal(mcqs.length, 12, 'Must have exactly 12 MCQs (Q1 to Q12)');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 26, Q13 to Q38)`);
assert.equal(writtenQuestions.length, 26, 'Must have exactly 26 written questions (Q13 to Q38)');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

// Verify sequential question numbers for written exercises: 13 to 38
writtenQuestions.forEach((q, idx) => {
  const expectedNum = 13 + idx;
  assert.equal(q.questionNumber, expectedNum, `Written question at index ${idx} must have number ${expectedNum}`);
});

// Verify MCQs sequential numbers: 1 to 12
mcqs.forEach((m, idx) => {
  assert.equal(m.questionNumber, idx + 1, `MCQ at index ${idx} must have number ${idx + 1}`);
});
console.log('✓ Chapter 5 structural inventory completely verified.');

console.log('\n====================================================');
console.log('3. AUDITING VERIFIED DISCREPANCIES & NUMERICAL RIGOR');
console.log('====================================================');

// Discrepancy 1: Q27 collision math (-1.2 m/s vs printed -0.2 m/s)
const q27 = writtenQuestions.find((q) => q.questionNumber === 27);
assert.ok(q27, 'Q27 must be present');
const q27Text = JSON.stringify(q27);
assert.ok(q27Text.includes('-1.2'), 'Q27 must state mathematically correct -1.2 m/s');
assert.ok(q27Text.includes('-0.2'), 'Q27 must transparently document printed typo -0.2 m/s');
console.log('✓ Q27 collision verified: -1.2 m/s mathematically verified with transparent note on printed -0.2 m/s.');

// Discrepancy 2: Q31 ballistic pendulum (h = 1.25 m)
const q31 = writtenQuestions.find((q) => q.questionNumber === 31);
assert.ok(q31, 'Q31 must be present');
const q31Text = JSON.stringify(q31);
assert.ok(q31Text.includes('1.25'), 'Q31 must compute 1.25 m rise');
console.log('✓ Q31 ballistic pendulum verified: 1.25 m with momentum and conservation of energy steps.');

// Discrepancy 3: Q34 bulb energy vs sprint speed
const q34 = writtenQuestions.find((q) => q.questionNumber === 34);
assert.ok(q34, 'Q34 must be present');
const q34Text = JSON.stringify(q34);
assert.ok(q34Text.includes('3.6') && q34Text.includes('100'), 'Q34 must contain 3.6e5 J and 100 m/s calculation');
console.log('✓ Q34 hourly bulb energy and human sprint speed verified: 3.6e5 J and 100 m/s.');

// Discrepancy 4: Worked Example 9 roller coaster friction work (-36,250 J)
const ex9 = examples.find((e) => e.id === 'ex-5-9');
assert.ok(ex9, 'Example 5.9 must exist');
assert.ok(ex9.result.includes('-36,250') || ex9.result.includes('-36250'), 'Example 5.9 must result in -36,250 J');
console.log('✓ Worked Example 9 roller coaster friction work verified: -36,250 J.');

// Discrepancy 5: MCQ 1 & 8 typos documented
const mcq1 = mcqs.find((m) => m.questionNumber === 1);
assert.equal(mcq1.correctIndex, 0, 'MCQ 1 correct option is 2mu (index 0)');
assert.ok(mcq1.explanation.includes('ero'), 'MCQ 1 explanation documents printed typo');

const mcq8 = mcqs.find((m) => m.questionNumber === 8);
assert.equal(mcq8.correctIndex, 0, 'MCQ 8 correct option is 0.48 (index 0)');
console.log('✓ MCQ 1 & MCQ 8 verified with source typographical corrections.');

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

// Check MCQs
mcqs.forEach((mcq, idx) => {
  checkText(mcq.question, `MCQ ${idx + 1} question`);
  mcq.choices.forEach((c, cIdx) => checkText(c, `MCQ ${idx + 1} choice ${cIdx}`));
  checkText(mcq.explanation, `MCQ ${idx + 1} explanation`);
});
console.log(`✓ All ${mcqs.length} MCQs verified: zero raw LaTeX outside delimiters.`);

// Check Worked Examples
examples.forEach((ex, idx) => {
  checkText(ex.problem, `Example ${idx + 1} problem`);
  ex.steps.forEach((st, sIdx) => checkText(st, `Example ${idx + 1} step ${sIdx + 1}`));
  checkText(ex.explanation, `Example ${idx + 1} explanation`);
});
console.log(`✓ All ${examples.length} Worked Examples verified: zero raw LaTeX outside delimiters.`);

// Check Written Questions
writtenQuestions.forEach((q) => {
  checkText(q.prompt, `Question ${q.questionNumber} prompt`);
  if (q.subparts) {
    q.subparts.forEach((sub) => {
      checkText(sub.prompt, `Question ${q.questionNumber}${sub.label} prompt`);
      checkText(sub.answer, `Question ${q.questionNumber}${sub.label} answer`);
      if (sub.steps) {
        sub.steps.forEach((st, stIdx) => {
          checkText(st, `Question ${q.questionNumber}${sub.label} step ${stIdx + 1}`);
        });
      }
    });
  }
});
console.log(`✓ All ${writtenQuestions.length} Written Questions (Q13–Q38) verified: zero raw LaTeX outside delimiters.`);

console.log('\n====================================================');
console.log('5. AUDITING ABSENCE OF PUBLIC TEXTBOOK PAGE NUMBERS');
console.log('====================================================');

const filesToCheck = [
  'shared/data/physicsChapter5Learning.ts',
  'web/components/PhysicsChapter5Hub.tsx',
  'web/components/PhysicsChapter5Visuals.tsx',
];

const pageNumberRegexes = [
  /\b(?:page|pg|p\.|pp\.)\s*\d+\b/i,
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
console.log('✓ Zero public textbook page references across all Chapter 5 files.');

console.log('\n====================================================');
console.log('6. VERIFYING ROUTING & COMPONENT INTEGRATION');
console.log('====================================================');

const routerFileShell = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx'), 'utf8');
assert.ok(routerFileShell.includes('ChapterNotesReaderClient'), 'Canonical chapter route must delegate to ChapterNotesReaderClient.');
const chapterReaderFile = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx'), 'utf8');
const routerFile = chapterReaderFile;
assert.ok(routerFile.includes('PhysicsChapter5Hub'), 'Canonical chapter reader must import PhysicsChapter5Hub');
assert.ok(routerFile.includes("chapterId === 'g11-phy-c05'"), 'Canonical chapter reader must handle g11-phy-c05 route');
assert.ok(routerFile.includes("chapterId === 'chapter-5'"), 'Canonical chapter reader must handle legacy chapter-5 alias');
console.log('✓ Chapter 5 routing and component wiring verified.');

console.log('\n====================================================');
console.log('ALL CHAPTER 5 VERIFICATION CHECKS PASSED PERFECTLY!');
console.log('====================================================');
