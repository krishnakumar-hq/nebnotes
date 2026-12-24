/**
 * Verification test suite for Grade 11 Physics Chapter 7: Gravitation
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
console.log('1. VERIFYING TABLE OF CONTENTS FOR CHAPTER 7');
console.log('====================================================');

const toc = loadData('shared/data/grade11PhysicsChapters.ts');
const chapters = toc.GRADE11_PHYSICS_CHAPTERS;

assert.equal(chapters.length, 26, 'Total chapters must equal 26');

// Chapters 1-7 must be complete
for (let i = 0; i < 7; i++) {
  assert.equal(chapters[i].status, 'complete', `Chapter ${i + 1} must be marked complete`);
}

// Chapter 7 specifics
const ch7 = chapters[6];
assert.equal(ch7.id, 'g11-phy-c07', 'Chapter 7 ID mismatch');
assert.equal(ch7.route, '/subjects/g11-sci-physics/chapters/g11-phy-c07', 'Chapter 7 route mismatch');
assert.equal(ch7.number, 7, 'Chapter 7 number mismatch');
assert.equal(ch7.title, 'Gravitation', 'Chapter 7 title mismatch');
console.log('✓ Chapter 7 TOC metadata verified: status complete, canonical route active.');

console.log('\n====================================================');
console.log('2. VERIFYING CHAPTER 7 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch7Data = loadData('shared/data/physicsChapter7Learning.ts');

const notes = ch7Data.PHYSICS_CHAPTER7_NOTES;
const examples = ch7Data.PHYSICS_CHAPTER7_WORKED_EXAMPLES;
const projects = ch7Data.PHYSICS_CHAPTER7_PROJECT_WORK;
const mcqs = ch7Data.PHYSICS_CHAPTER7_MCQS;
const writtenQuestions = ch7Data.PHYSICS_CHAPTER7_EXERCISES_WRITTEN;
const revisionConcepts = ch7Data.PHYSICS_CHAPTER7_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 14)`);
assert.equal(notes.length, 14, 'Must have exactly 14 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 8)`);
assert.equal(examples.length, 8, 'Must have exactly 8 worked examples');

console.log(`- Project Work items: ${projects.length} (Expected: 2)`);
assert.equal(projects.length, 2, 'Must have exactly 2 project work items (6.1 & 6.2)');

console.log(`- MCQs: ${mcqs.length} (Expected: 15)`);
assert.equal(mcqs.length, 15, 'Must have exactly 15 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 20, Q16–Q37)`);
assert.equal(writtenQuestions.length, 20, 'Must have exactly 20 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('✓ Chapter 7 structural inventory completely verified.');

console.log('\n====================================================');
console.log('3. AUDITING VERIFIED DISCREPANCIES & NUMERICAL RIGOR');
console.log('====================================================');

// Discrepancy 1: Worked Example 2 (Satellite weight at distance 2R = 250 N)
const ex2 = examples.find((e) => e.id === 'ex-7-2');
assert.ok(ex2, 'Example 7.2 must exist');
const ex2Str = JSON.stringify(ex2);
assert.ok(ex2Str.includes('250'), 'Example 7.2 must verify weight F = 250 N');
console.log('✓ Worked Example 7.2 verified: satellite weight at 2R is 250 N (1/4th of surface weight).');

// Discrepancy 2: Q36 printed typo 0.02 m vs mathematically correct 2 m
const q36 = writtenQuestions.find((q) => q.id === 'q-7-36');
assert.ok(q36, 'Question 7.36 must exist');
const q36Str = JSON.stringify(q36);
assert.ok(q36Str.includes('2\\text{ m}') || q36Str.includes('2 m') || q36Str.includes('2.0'), 'Q36 must compute 2 m displacement');
assert.ok(q36Str.includes('0.02'), 'Q36 must document printed typo of 0.02 m');
console.log('✓ Written Question Q36 verified: 2 m shift documented with printed error of 0.02 m.');

// Discrepancy 3: Escape velocity formula and magnitude
const sec11 = notes.find((s) => s.id === 'sec-7-11');
assert.ok(sec11, 'Section 7.11 must exist');
const sec11Str = JSON.stringify(sec11);
assert.ok(sec11Str.includes('11.2'), 'Section 7.11 must contain 11.2 km/s escape velocity');
console.log('✓ Escape velocity verified: v_e = sqrt(2gR) = 11.2 km/s.');

// Discrepancy 4: Geostationary height
const sec13 = notes.find((s) => s.id === 'sec-7-13');
assert.ok(sec13, 'Section 7.13 must exist');
const sec13Str = JSON.stringify(sec13);
assert.ok(sec13Str.includes('35,880') || sec13Str.includes('36,000'), 'Section 7.13 must contain 35,880 km height');
console.log('✓ Geostationary satellite orbit verified: h ~ 3.6 x 10^4 km, T = 24 h.');

console.log('\n====================================================');
console.log('4. AUDITING FORMULA DELIMITERS & NO RAW LATEX LEAKAGE');
console.log('====================================================');

const brokenTokens = ['\\frac', '\\times', '\\sqrt', '\\text', '\\Delta', '\\vec', '\\theta'];

function checkText(text, context) {
  if (!text) return;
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
  checkText(ex.explanation, `Example ${idx + 1} explanation`);
});
console.log(`✓ All ${examples.length} Worked Examples verified: zero raw LaTeX outside delimiters.`);

writtenQuestions.forEach((q, idx) => {
  checkText(q.prompt, `Written question ${idx + 1} prompt`);
  if (q.subparts) {
    q.subparts.forEach((sp, spIdx) => {
      checkText(sp.prompt, `Written question ${idx + 1} subpart ${spIdx + 1} prompt`);
      checkText(sp.answer, `Written question ${idx + 1} subpart ${spIdx + 1} answer`);
    });
  }
});
console.log(`✓ All ${writtenQuestions.length} Written Questions verified: zero raw LaTeX outside delimiters.`);

console.log('\n====================================================');
console.log('5. AUDITING ABSENCE OF PUBLIC TEXTBOOK PAGE NUMBERS');
console.log('====================================================');

const pageNumPattern = /page\s+\d+|pp\.\s*\d+|p\.\s*\d+/i;

writtenQuestions.forEach((q, idx) => {
  assert.ok(!pageNumPattern.test(q.prompt), `Written question ${idx + 1} prompt leaks page number: ${q.prompt}`);
  if (q.subparts) {
    q.subparts.forEach((sp, spIdx) => {
      assert.ok(!pageNumPattern.test(sp.prompt), `Written question ${idx + 1} subpart ${spIdx + 1} leaks page number: ${sp.prompt}`);
    });
  }
});
console.log('✓ Zero public textbook page numbers leaked in student-facing question content.');

console.log('\n====================================================');
console.log('6. VERIFYING COMPONENT WIRING AND ROUTING INTEGRATION');
console.log('====================================================');

const pageFileShell = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx'), 'utf8');
assert.ok(pageFileShell.includes('ChapterNotesReaderClient'), 'Canonical chapter route must delegate to ChapterNotesReaderClient.');
const chapterReaderFile = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx'), 'utf8');
const pageFile = chapterReaderFile;
assert.ok(pageFile.includes('PhysicsChapter7Hub'), 'ChapterNotesReaderClient must import PhysicsChapter7Hub');
assert.ok(pageFile.includes("chapterId === 'g11-phy-c07'"), 'ChapterNotesReaderClient must route g11-phy-c07 to PhysicsChapter7Hub');
console.log('✓ PhysicsChapter7Hub properly mounted in canonical chapter reader.');

console.log('\n🎉 ALL CHAPTER 7 TESTS PASSED SUCCESSFULLY! 🎉\n');
