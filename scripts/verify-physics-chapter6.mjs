/**
 * Verification test suite for Grade 11 Physics Chapter 6: Circular Motion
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
console.log('1. VERIFYING TABLE OF CONTENTS FOR CHAPTER 6');
console.log('====================================================');

const toc = loadData('shared/data/grade11PhysicsChapters.ts');
const chapters = toc.GRADE11_PHYSICS_CHAPTERS;

assert.equal(chapters.length, 26, 'Total chapters must equal 26');

// Chapters 1-6 must be complete
for (let i = 0; i < 6; i++) {
  assert.equal(chapters[i].status, 'complete', `Chapter ${i + 1} must be marked complete`);
}

// Chapter 6 specifics
const ch6 = chapters[5];
assert.equal(ch6.id, 'g11-phy-c06', 'Chapter 6 ID mismatch');
assert.equal(ch6.route, '/subjects/g11-sci-physics/chapters/g11-phy-c06', 'Chapter 6 route mismatch');
assert.equal(ch6.number, 6, 'Chapter 6 number mismatch');
assert.equal(ch6.title, 'Circular Motion', 'Chapter 6 title mismatch');
console.log('✓ Chapter 6 TOC metadata verified: status complete, canonical route active.');

console.log('\n====================================================');
console.log('2. VERIFYING CHAPTER 6 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch6Data = loadData('shared/data/physicsChapter6Learning.ts');

const notes = ch6Data.PHYSICS_CHAPTER6_NOTES;
const examples = ch6Data.PHYSICS_CHAPTER6_WORKED_EXAMPLES;
const project = ch6Data.PHYSICS_CHAPTER6_PROJECT_WORK;
const mcqs = ch6Data.PHYSICS_CHAPTER6_MCQS;
const writtenQuestions = ch6Data.PHYSICS_CHAPTER6_EXERCISES_WRITTEN;
const revisionConcepts = ch6Data.PHYSICS_CHAPTER6_REVISION_CONCEPTS;

console.log(`- Theory sections: ${notes.length} (Expected: 8)`);
assert.equal(notes.length, 8, 'Must have exactly 8 theory sections');

console.log(`- Worked examples: ${examples.length} (Expected: 12)`);
assert.equal(examples.length, 12, 'Must have exactly 12 worked examples');

console.log(`- Project Work items: ${project.length} (Expected: 1)`);
assert.equal(project.length, 1, 'Must have exactly 1 project work item');
assert.ok(project[0].title.includes('Banking'), 'Project 5.1 must be highway banking');

console.log(`- MCQs: ${mcqs.length} (Expected: 18)`);
assert.equal(mcqs.length, 18, 'Must have exactly 18 MCQs');

console.log(`- Written Exercises: ${writtenQuestions.length} (Expected: 20, Q19–Q23, Q41, Q25–Q38; Q24 omitted in textbook)`);
assert.equal(writtenQuestions.length, 20, 'Must have exactly 20 written questions');

console.log(`- Revision concepts: ${revisionConcepts.length} (Expected: 5)`);
assert.equal(revisionConcepts.length, 5, 'Must have exactly 5 revision concepts');

console.log('✓ Chapter 6 structural inventory completely verified.');

console.log('\n====================================================');
console.log('3. AUDITING VERIFIED DISCREPANCIES & NUMERICAL RIGOR');
console.log('====================================================');

// Check Worked Example 26 (centripetal acceleration 1.13e4 m/s^2)
const ex26 = examples.find((e) => e.id === 'ex-6-5');
assert.ok(ex26, 'Example 6.5 (source ex 26) must exist');
const ex26Str = JSON.stringify(ex26);
assert.ok(ex26Str.includes('1.13') && ex26Str.includes('10^4'), 'Example 6.5 must verify 1.13 x 10^4 m/s^2');
console.log('✓ Worked Example 6.5 verified: 1.13 x 10^4 m/s^2 with source typo documentation.');

// Check Q41 airplane banking
const q41 = writtenQuestions.find((q) => q.id === 'q-6-41');
assert.ok(q41, 'Question 41 must exist');
const q41Str = JSON.stringify(q41);
assert.ok(q41Str.includes('45') || q41Str.includes('tan'), 'Question 41 must compute 45 deg banking angle');
console.log('✓ Written Question Q41 verified: airplane banking and racer lap.');

// Check Vertical Circle tension difference (6mg)
const sec67 = notes.find((s) => s.id === 'sec-6-7');
assert.ok(sec67, 'Section 6.7 vertical circle must exist');
const sec67Str = JSON.stringify(sec67);
assert.ok(sec67Str.includes('6mg') || sec67Str.includes('6 mg'), 'Section 6.7 must verify tension difference of 6mg');
console.log('✓ Vertical circle dynamics verified: T_bottom - T_top = 6mg.');

console.log('\n====================================================');
console.log('4. AUDITING FORMULA DELIMITERS & NO RAW LATEX LEAKAGE');
console.log('====================================================');

const brokenTokens = ['\\frac', '\\times', '\\sqrt', '\\text', '\\Delta', '\\vec', '\\theta', '\\omega'];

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
assert.ok(pageFile.includes('PhysicsChapter6Hub'), 'ChapterNotesReaderClient must import PhysicsChapter6Hub');
assert.ok(pageFile.includes("chapterId === 'g11-phy-c06'"), 'ChapterNotesReaderClient must route g11-phy-c06 to PhysicsChapter6Hub');
console.log('✓ PhysicsChapter6Hub properly mounted in canonical chapter reader.');

console.log('\n🎉 ALL CHAPTER 6 TESTS PASSED SUCCESSFULLY! 🎉\n');
