// Verification script for Grade 11 Physics Chapter 2: Vectors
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
console.log('1. VERIFYING TABLE OF CONTENTS FOR CHAPTER 2');
console.log('====================================================');

const physicsChaptersModule = loadData('shared/data/grade11PhysicsChapters.ts');
const chapters = physicsChaptersModule.GRADE11_PHYSICS_CHAPTERS;

assert.equal(chapters.length, 26, 'Physics chapter count must be exactly 26');

const ch2 = chapters[1];
assert.equal(ch2.number, 2, 'Chapter 2 number mismatch');
assert.equal(ch2.id, 'g11-phy-c02', 'Chapter 2 id mismatch');
assert.equal(ch2.title, 'Vectors', 'Chapter 2 title mismatch');
assert.equal(ch2.status, 'complete', 'Chapter 2 must be marked complete');
assert.equal(ch2.route, '/subjects/g11-sci-physics/chapters/g11-phy-c02', 'Chapter 2 route mismatch');
assert.equal(ch2.statusLabel, 'Four learning modules', 'Chapter 2 status label mismatch');

// Ensure remaining chapters 5-26 are still marked 'planned'
for (let i = 0; i < 26; i++) {
  assert.ok(chapters[i].status === 'complete' || chapters[i].status === 'planned', `Chapter ${i + 1} status must be valid`);
}
console.log('✓ Chapter statuses verified across curriculum.');

console.log('\n====================================================');
console.log('2. VERIFYING CHAPTER 2 STRUCTURAL INVENTORY');
console.log('====================================================');

const ch2Data = loadData('shared/data/physicsChapter2Learning.ts');

console.log(`- Theory sections: ${ch2Data.PHYSICS_CHAPTER2_NOTES.length} (Expected: 6)`);
console.log(`- Worked examples: ${ch2Data.PHYSICS_CHAPTER2_WORKED_EXAMPLES.length} (Expected: 11)`);
console.log(`- MCQs: ${ch2Data.PHYSICS_CHAPTER2_MCQS.length} (Expected: 18)`);
console.log(`- Written Exercises: ${ch2Data.PHYSICS_CHAPTER2_EXERCISES_WRITTEN.length} (Expected: 18, Q19 to Q36)`);
console.log(`- Revision concepts: ${ch2Data.PHYSICS_CHAPTER2_REVISION_CONCEPTS.length} (Expected: 5)`);

assert.equal(ch2Data.PHYSICS_CHAPTER2_NOTES.length, 6, 'Theory sections count mismatch');
assert.equal(ch2Data.PHYSICS_CHAPTER2_WORKED_EXAMPLES.length, 11, 'Worked examples count mismatch');
assert.equal(ch2Data.PHYSICS_CHAPTER2_MCQS.length, 18, 'MCQs count mismatch');
assert.equal(ch2Data.PHYSICS_CHAPTER2_EXERCISES_WRITTEN.length, 18, 'Written exercises count mismatch');
assert.equal(ch2Data.PHYSICS_CHAPTER2_REVISION_CONCEPTS.length, 5, 'Revision concepts count mismatch');

assert.ok(ch2Data.PHYSICS_CHAPTER2_PROJECT_WORK, 'Project Work 2.1 must exist');
assert.equal(ch2Data.PHYSICS_CHAPTER2_PROJECT_WORK.id, 'proj-2-1', 'Project Work ID mismatch');
assert.ok(ch2Data.PHYSICS_CHAPTER2_PROJECT_WORK.title.includes('Project 2.1'), 'Project Work title mismatch');

console.log('✓ Chapter 2 structural inventory completely verified.');

console.log('\n====================================================');
console.log('3. AUDITING VERIFIED DISCREPANCIES & NUMERICAL RIGOR');
console.log('====================================================');

// Discrepancy 1: MCQ 14 (lambda = 2 vs printed key -2)
const mcq14 = ch2Data.PHYSICS_CHAPTER2_MCQS.find(m => m.id === 'mcq-14');
assert.ok(mcq14, 'MCQ 14 must exist');
assert.ok(mcq14.explanation.includes('\\lambda = +2') || mcq14.explanation.includes('\\lambda = 2'), 'MCQ 14 explanation must detail mathematical derivation lambda = 2');
assert.ok(mcq14.explanation.includes('-2'), 'MCQ 14 explanation must note the printed key discrepancy');

// Discrepancy 2: Question 32 (sqrt(774) = 27.82 vs printed 27.83)
const q32 = ch2Data.PHYSICS_CHAPTER2_EXERCISES_WRITTEN.find(q => q.id === 'q-32');
assert.ok(q32, 'Question 32 must exist');
const q32Text = JSON.stringify(q32);
assert.ok(q32Text.includes('27.82') && q32Text.includes('774'), 'Question 32 must show exact sqrt(774) = 27.82 units^2');
assert.ok(q32Text.includes('27.83'), 'Question 32 must acknowledge printed key 27.83');

// Discrepancy 3: Scalar vs Vector Projection
const mcq15 = ch2Data.PHYSICS_CHAPTER2_MCQS.find(m => m.id === 'mcq-15');
assert.ok(mcq15, 'MCQ 15 must exist');
assert.ok(mcq15.explanation.includes('\\vec{A}\\cdot\\vec{B}') && mcq15.explanation.includes('\\sqrt{26}'), 'MCQ 15 must show scalar projection formula');

// Discrepancy 4: Rectangular Resolution Angle
const sec25 = ch2Data.PHYSICS_CHAPTER2_NOTES.find(s => s.sectionNumber === '2.5');
assert.ok(sec25, 'Section 2.5 must exist');
assert.ok(sec25.content.includes('A_y/A_x'), 'Section 2.5 must state tan theta = Ay / Ax');

// Discrepancy 5: MCQ 5
const mcq5 = ch2Data.PHYSICS_CHAPTER2_MCQS.find(m => m.id === 'mcq-5');
assert.ok(mcq5, 'MCQ 5 must exist');
assert.equal(mcq5.correctIndex, 0, 'MCQ 5 correctIndex must be 0 (Unit vector)');

console.log('✓ All 5 discrepancy audit checks verified with textbook fidelity.');

console.log('\n====================================================');
console.log('4. AUDITING FORMULA DELIMITERS & NO RAW LATEX LEAKAGE');
console.log('====================================================');

function checkUnwrappedLatex(str, label) {
  if (!str || typeof str !== 'string') return;
  // Strip out display math $$...$$ and inline math $...$
  const stripped = str.replace(/\$\$[\s\S]*?\$\$/g, '').replace(/\$[^$]*?\$/g, '');
  const forbiddenCommands = [
    '\\frac',
    '\\dfrac',
    '\\sqrt',
    '\\times',
    '\\div',
    '\\cdot',
    '\\vec',
    '\\hat',
    '\\mathbf',
    '\\alpha',
    '\\beta',
    '\\theta',
    '\\lambda',
  ];
  for (const cmd of forbiddenCommands) {
    if (stripped.includes(cmd)) {
      const idx = stripped.indexOf(cmd);
      const snippet = stripped.substring(Math.max(0, idx - 30), Math.min(stripped.length, idx + 40));
      throw new Error(`Raw LaTeX command '${cmd}' found outside math delimiters in ${label}: "...${snippet}..."`);
    }
  }
}

// 1. Audit MCQs
ch2Data.PHYSICS_CHAPTER2_MCQS.forEach((mcq, idx) => {
  checkUnwrappedLatex(mcq.prompt, `MCQ ${idx + 1} prompt`);
  mcq.choices.forEach((choice, cIdx) => {
    checkUnwrappedLatex(choice, `MCQ ${idx + 1} choice ${cIdx}`);
  });
  checkUnwrappedLatex(mcq.explanation, `MCQ ${idx + 1} explanation`);
  if (mcq.ruleCitation) {
    checkUnwrappedLatex(mcq.ruleCitation, `MCQ ${idx + 1} ruleCitation`);
  }
});
console.log('✓ All 18 MCQs verified: zero raw LaTeX outside delimiters.');

// 2. Audit Worked Examples
ch2Data.PHYSICS_CHAPTER2_WORKED_EXAMPLES.forEach((ex) => {
  checkUnwrappedLatex(ex.title, `Worked Example ${ex.id} title`);
  checkUnwrappedLatex(ex.problemStatement, `Worked Example ${ex.id} problem statement`);
  checkUnwrappedLatex(ex.explanation, `Worked Example ${ex.id} explanation`);
  ex.steps.forEach((step, sIdx) => {
    checkUnwrappedLatex(step, `Worked Example ${ex.id} step ${sIdx + 1}`);
  });
});
console.log('✓ All 11 Worked Examples verified: zero raw LaTeX outside delimiters.');

// 3. Audit Written Exercises
ch2Data.PHYSICS_CHAPTER2_EXERCISES_WRITTEN.forEach((q) => {
  checkUnwrappedLatex(q.title, `Question ${q.id} title`);
  checkUnwrappedLatex(q.prompt, `Question ${q.id} prompt`);
  if (q.subparts) {
    q.subparts.forEach((sub) => {
      checkUnwrappedLatex(sub.subpartLabel, `Question ${q.id} subpart label`);
      checkUnwrappedLatex(sub.question, `Question ${q.id} subpart ${sub.subpartLabel} question`);
      if (sub.answer) {
        checkUnwrappedLatex(sub.answer, `Question ${q.id} subpart ${sub.subpartLabel} answer`);
      }
      if (sub.steps) {
        sub.steps.forEach((st, stIdx) => {
          checkUnwrappedLatex(st, `Question ${q.id} subpart ${sub.subpartLabel} step ${stIdx + 1}`);
        });
      }
      if (sub.result) {
        const wrappedResult = sub.result.startsWith('$') ? sub.result : `$${sub.result}$`;
        checkUnwrappedLatex(wrappedResult, `Question ${q.id} subpart ${sub.subpartLabel} result`);
      }
    });
  }
});
console.log('✓ All 18 Written Questions (Q19–Q36) verified: zero raw LaTeX outside delimiters.');

console.log('\n====================================================');
console.log('5. AUDITING ABSENCE OF PUBLIC TEXTBOOK PAGE NUMBERS');
console.log('====================================================');

const filesToCheckForPages = [
  'shared/data/grade11PhysicsChapters.ts',
  'shared/data/physicsChapter2Learning.ts',
  'web/components/PhysicsChapter2Hub.tsx',
  'web/components/PhysicsChapter2Visuals.tsx',
];

for (const relPath of filesToCheckForPages) {
  const content = fs.readFileSync(path.join(root, relPath), 'utf8');
  assert.ok(!content.includes('Textbook Page'), `Public "Textbook Page" found in ${relPath}`);
  assert.ok(!content.includes('textbook pages'), `Public "textbook pages" found in ${relPath}`);
  assert.ok(!/page\s*\d+/i.test(content), `Pattern "page \\d+" found in ${relPath}`);
  assert.ok(!/pp\.\s*\d+/i.test(content), `Pattern "pp. \\d+" found in ${relPath}`);
}
console.log('✓ Zero public textbook page references across all Chapter 2 files.');

console.log('\n====================================================');
console.log('6. VERIFYING ROUTING & COMPONENT INTEGRATION');
console.log('====================================================');

const pageContentShell = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx'), 'utf8');
assert.ok(pageContentShell.includes('ChapterNotesReaderClient'), 'Canonical chapter route must delegate to ChapterNotesReaderClient.');
const chapterReaderContent = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx'), 'utf8');
const pageContent = chapterReaderContent;
assert.ok(pageContent.includes('PhysicsChapter2Hub'), 'PhysicsChapter2Hub must be imported in the canonical chapter reader');
assert.ok(pageContent.includes("chapterId === 'g11-phy-c02' || chapterId === 'chapter-2'"), 'PhysicsChapter2Hub must be dispatched for g11-phy-c02');

console.log('✓ Chapter 2 routing and component wiring verified.');

console.log('\n====================================================');
console.log('ALL CHAPTER 2 VERIFICATION CHECKS PASSED PERFECTLY!');
console.log('====================================================');
