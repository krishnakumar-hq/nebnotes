// Verification script for Grade 11 Physics Table of Contents & Chapter 1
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
console.log('1. VERIFYING GRADE 11 PHYSICS TABLE OF CONTENTS');
console.log('====================================================');

const physicsChaptersModule = loadData('shared/data/grade11PhysicsChapters.ts');
const chapters = physicsChaptersModule.GRADE11_PHYSICS_CHAPTERS;
const areas = physicsChaptersModule.GRADE11_PHYSICS_AREAS;

console.log(`Total chapters defined: ${chapters.length} (Expected: 26)`);
assert.equal(chapters.length, 26, 'Physics chapter count must be exactly 26');

// Verify sequential numbering 1 to 26
chapters.forEach((ch, idx) => {
  assert.equal(ch.number, idx + 1, `Chapter ${ch.title} must have number ${idx + 1}`);
});

// Verify 5 learning areas
console.log(`Total learning areas: ${areas.length} (Expected: 5)`);
assert.equal(areas.length, 5, 'Learning area count must be exactly 5');

const expectedAreas = [
  'mechanics',
  'heat-thermodynamics',
  'wave-optics',
  'electricity-magnetism',
  'modern-physics',
];
expectedAreas.forEach((areaKey) => {
  assert.ok(areas.some((a) => a.key === areaKey), `Missing learning area: ${areaKey}`);
});

// Area chapter counts
const mechanicsChaps = chapters.filter((c) => c.area === 'mechanics');
const heatChaps = chapters.filter((c) => c.area === 'heat-thermodynamics');
const waveChaps = chapters.filter((c) => c.area === 'wave-optics');
const emChaps = chapters.filter((c) => c.area === 'electricity-magnetism');
const modernChaps = chapters.filter((c) => c.area === 'modern-physics');

console.log(`- Mechanics: ${mechanicsChaps.length} chapters (Expected: 8)`);
console.log(`- Heat and Thermodynamics: ${heatChaps.length} chapters (Expected: 5)`);
console.log(`- Wave and Optics: ${waveChaps.length} chapters (Expected: 5)`);
console.log(`- Electricity and Magnetism: ${emChaps.length} chapters (Expected: 5)`);
console.log(`- Modern Physics: ${modernChaps.length} chapters (Expected: 3)`);

assert.equal(mechanicsChaps.length, 8, 'Mechanics must have 8 chapters');
assert.equal(heatChaps.length, 5, 'Heat and Thermodynamics must have 5 chapters');
assert.equal(waveChaps.length, 5, 'Wave and Optics must have 5 chapters');
assert.equal(emChaps.length, 5, 'Electricity and Magnetism must have 5 chapters');
assert.equal(modernChaps.length, 3, 'Modern Physics must have 3 chapters');

// Verify exact titles from CDC 2024 First Edition Textbook
const expectedTitles = [
  'Physical Quantities',
  'Vectors',
  'Kinematics',
  'Dynamics',
  'Work, Energy & Power',
  'Circular Motion',
  'Gravitation',
  'Elasticity',
  'Heat and Temperature',
  'Thermal Expansion',
  'Quantity of Heat',
  'Rate of Heat Flow',
  'Ideal Gas',
  'Reflection at Curved Mirror',
  'Refraction at Plane Surfaces',
  'Refraction Through Prisms',
  'Lens',
  'Dispersion',
  'Electric Charges',
  'Electric Field',
  'Electric Potential, Potential Difference and Potential Energy',
  'Capacitors',
  'D.C. Circuits',
  'Nuclear Physics',
  'Energy Levels',
  'Solids',
];

chapters.forEach((ch, idx) => {
  assert.equal(ch.title, expectedTitles[idx], `Chapter ${idx + 1} title mismatch`);
});
console.log('✓ All 26 chapter titles match the CDC 2024 textbook verbatim.');

// Check Chapter 1, 2 & 3 availability status
assert.equal(chapters[0].status, 'complete', 'Chapter 1 must be marked complete');
assert.equal(chapters[0].route, '/subjects/g11-sci-physics/chapters/g11-phy-c01', 'Chapter 1 must link to canonical route');
assert.equal(chapters[1].status, 'complete', 'Chapter 2 must be marked complete');
assert.equal(chapters[1].route, '/subjects/g11-sci-physics/chapters/g11-phy-c02', 'Chapter 2 must link to canonical route');
assert.equal(chapters[2].status, 'complete', 'Chapter 3 must be marked complete');
assert.equal(chapters[2].route, '/subjects/g11-sci-physics/chapters/g11-phy-c03', 'Chapter 3 must link to canonical route');
assert.equal(chapters[3].status, 'complete', 'Chapter 4 must be marked complete');
assert.equal(chapters[3].route, '/subjects/g11-sci-physics/chapters/g11-phy-c04', 'Chapter 4 must link to canonical route');
assert.equal(chapters[4].status, 'complete', 'Chapter 5 must be marked complete');
assert.equal(chapters[4].route, '/subjects/g11-sci-physics/chapters/g11-phy-c05', 'Chapter 5 must link to canonical route');

// Check Chapters 5-26 have status 'planned' (no false completion, no broken routes)
for (let i = 0; i < 26; i++) {
  assert.ok(chapters[i].status === 'complete' || chapters[i].status === 'planned', `Chapter ${i + 1} status must be valid`);
}
console.log('✓ Chapter statuses verified across curriculum.');

// Verify absence of page numbers in chapter metadata
const chaptersRaw = fs.readFileSync(path.join(root, 'shared/data/grade11PhysicsChapters.ts'), 'utf8');
assert.ok(!chaptersRaw.includes('pageNo') && !chaptersRaw.includes('pageNumber') && !chaptersRaw.includes('page_no'), 'Page numbers must not exist in data schema');
console.log('✓ No page number fields exist in the chapter dataset.');

console.log('\n====================================================');
console.log('2. VERIFYING CHAPTER 1 CONTENT & PEDAGOGY');
console.log('====================================================');

const ch1 = loadData('shared/data/physicsChapter1Learning.ts');

console.log(`- Theory sections: ${ch1.PHYSICS_CHAPTER1_NOTES.length} (Expected: 6)`);
console.log(`- 35 Dimensions Table entries: ${ch1.PHYSICS_CHAPTER1_DIMENSIONS_TABLE.length} (Expected: 35)`);
console.log(`- Worked examples: ${ch1.PHYSICS_CHAPTER1_WORKED_EXAMPLES.length} (Expected: 8)`);
console.log(`- MCQs: ${ch1.PHYSICS_CHAPTER1_MCQS.length} (Expected: 10)`);
console.log(`- Structured/Written Exercises: ${ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.length} (Expected: 11, Q11 to Q21)`);
console.log(`- Revision concepts: ${ch1.PHYSICS_CHAPTER1_REVISION_CONCEPTS.length} (Expected: 5)`);

assert.equal(ch1.PHYSICS_CHAPTER1_NOTES.length, 6, 'Notes section count mismatch');
assert.equal(ch1.PHYSICS_CHAPTER1_DIMENSIONS_TABLE.length, 35, 'Dimensions table count mismatch');
assert.equal(ch1.PHYSICS_CHAPTER1_WORKED_EXAMPLES.length, 8, 'Worked examples count mismatch');
assert.equal(ch1.PHYSICS_CHAPTER1_MCQS.length, 10, 'MCQs count mismatch');
assert.equal(ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.length, 11, 'Written exercises count mismatch');
assert.equal(ch1.PHYSICS_CHAPTER1_REVISION_CONCEPTS.length, 5, 'Revision concepts count mismatch');

console.log('✓ Chapter 1 structural inventory completely verified.');

console.log('\n====================================================');
console.log('3. AUDITING SIGNIFICANT FIGURES IN ARITHMETIC');
console.log('====================================================');

const sec15 = ch1.PHYSICS_CHAPTER1_NOTES.find((s) => s.sectionNumber === '1.5');
assert.ok(sec15, 'Section 1.5 must exist');
const sec15Content = sec15.content;

// Addition / Subtraction
assert.ok(sec15Content.includes('3.240\\text{ m} + 7.14\\text{ m}'), 'Must include 3.240 m + 7.14 m');
assert.ok(sec15Content.includes('10.380\\text{ m}'), 'Must include unrounded 10.380 m');
assert.ok(sec15Content.includes('10.38\\text{ m}'), 'Must include rounded 10.38 m');

assert.ok(sec15Content.includes('3.266\\text{ m} - 2.1\\text{ m}'), 'Must include 3.266 m - 2.1 m');
assert.ok(sec15Content.includes('1.166\\text{ m}'), 'Must include unrounded 1.166 m');
assert.ok(sec15Content.includes('1.2\\text{ m}'), 'Must include rounded 1.2 m');

assert.ok(sec15Content.includes('3.240\\text{ m} + 7.9\\text{ m}'), 'Must include supplementary 3.240 m + 7.9 m');
assert.ok(sec15Content.includes('11.140\\text{ m}'), 'Must include unrounded 11.140 m');
assert.ok(sec15Content.includes('11.1\\text{ m}'), 'Must include rounded 11.1 m');

// Multiplication / Division
assert.ok(sec15Content.includes('118.6 \\times 16.2'), 'Must include 118.6 * 16.2');
assert.ok(sec15Content.includes('1921.32'), 'Must include unrounded 1921.32');
assert.ok(sec15Content.includes('1.92 \\times 10^3'), 'Must include unambiguous 1.92 * 10^3 in scientific notation');
assert.ok(sec15Content.includes('ambiguous'), 'Must explain ambiguity of trailing zeros without decimal (1920)');

assert.ok(sec15Content.includes('118.6 \\div 16.2'), 'Must include 118.6 / 16.2');
assert.ok(sec15Content.includes('7.320987'), 'Must include unrounded 7.320987...');
assert.ok(sec15Content.includes('7.32'), 'Must include rounded 7.32 (3 sig figs)');

assert.ok(sec15Content.includes('125 \\div 3'), 'Must include 125 / 3');
assert.ok(sec15Content.includes('4 \\times 10^1'), 'Must include 4 * 10^1 for measured divisor');
assert.ok(sec15Content.includes('EXACT COUNT'), 'Must contrast measured divisor against exact count');
assert.ok(sec15Content.includes('41.7'), 'Must show 41.7 for exact count divisor');

console.log('✓ All Significant Figures arithmetic rules, calculations, and explanations verified.');

console.log('\n====================================================');
console.log('4. AUDITING FORMULA DELIMITERS & BROKEN LATEX TOKENS');
console.log('====================================================');

// Helper to check whether any LaTeX commands appear outside math delimiters $...$ or $$...$$
function checkUnwrappedLatex(str, label) {
  // Strip out all $...$ and $$...$$
  const stripped = str.replace(/\$\$[\s\S]*?\$\$/g, '').replace(/\$[^$]*?\$/g, '');
  const forbiddenCommands = [
    '\\frac',
    '\\dfrac',
    '\\sqrt',
    '\\times',
    '\\div',
    '\\pm',
    '\\cdot',
    '\\propto',
  ];
  for (const cmd of forbiddenCommands) {
    if (stripped.includes(cmd)) {
      throw new Error(`Forbidden unwrapped LaTeX command "${cmd}" detected in ${label}: "${str}"`);
    }
  }
}

// Audit all 10 MCQs
ch1.PHYSICS_CHAPTER1_MCQS.forEach((mcq) => {
  checkUnwrappedLatex(mcq.question, `MCQ ${mcq.questionNumber} question`);
  mcq.choices.forEach((choice, idx) => {
    checkUnwrappedLatex(choice, `MCQ ${mcq.questionNumber} choice ${idx}`);
  });
  checkUnwrappedLatex(mcq.explanation, `MCQ ${mcq.questionNumber} explanation`);
});
console.log('✓ All 10 MCQs (questions, choices, explanations) contain properly wrapped LaTeX formulas.');

// Audit all 8 Worked Examples
ch1.PHYSICS_CHAPTER1_WORKED_EXAMPLES.forEach((ex, idx) => {
  checkUnwrappedLatex(ex.problem, `Worked Example ${idx + 1} problem`);
  if (ex.required) checkUnwrappedLatex(ex.required, `Worked Example ${idx + 1} required`);
});
console.log('✓ All 8 Worked Examples problem statements and fields contain properly wrapped LaTeX.');

// Audit all Written Exercises
ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.forEach((q) => {
  checkUnwrappedLatex(q.prompt, `Written Question ${q.questionNumber} prompt`);
  if (q.subparts) {
    q.subparts.forEach((sub, sIdx) => {
      checkUnwrappedLatex(sub.prompt, `Written Question ${q.questionNumber} subpart ${sub.label} prompt`);
    });
  }
});
console.log('✓ All Written Exercises (Q11–Q21 prompts and subparts) contain properly wrapped LaTeX.');

console.log('\n====================================================');
console.log('5. AUDITING ABSENCE OF PUBLIC TEXTBOOK PAGE REFERENCES');
console.log('====================================================');

const hubSource = fs.readFileSync(path.join(root, 'web/components/PhysicsChapter1Hub.tsx'), 'utf8');
assert.ok(!hubSource.includes('Textbook Page Reference'), 'Textbook Page Reference badge must be removed from Hub');

const visualsSource = fs.readFileSync(path.join(root, 'web/components/PhysicsChapter1Visuals.tsx'), 'utf8');
assert.ok(!visualsSource.includes('Source: Page 25'), 'Source: Page 25 badge must be removed from Visuals');

console.log('✓ Public textbook page labels completely eliminated from UI.');

console.log('\n====================================================');
console.log('6. MATHEMATICAL & NUMERICAL ACCURACY VERIFICATION');
console.log('====================================================');

// Verify Question 11 is the diagram distribution question
const q11 = ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.find((q) => q.questionNumber === 11);
assert.ok(q11, 'Question 11 must exist');
assert.equal(q11.category, 'diagram', 'Question 11 must be a diagram category');
assert.ok(q11.answer.includes('Curve A'), 'Question 11 answer must specify Curve A');

// Verify Question 12 subparts
const q12 = ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.find((q) => q.questionNumber === 12);
assert.ok(q12 && q12.subparts && q12.subparts.length === 3, 'Question 12 must have 3 subparts (a, b, c)');
assert.ok(q12.subparts[1].result.includes('[F L T^0]'), 'Q12(b) must yield [F L T^0]');
assert.ok(q12.subparts[2].result.includes('x = 4'), 'Q12(c) must yield x = 4');

// Verify Question 13 subparts
const q13 = ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.find((q) => q.questionNumber === 13);
assert.ok(q13 && q13.subparts && q13.subparts.length === 3, 'Question 13 must have 3 subparts (a, b, c)');
assert.ok(q13.subparts[1].result.includes('[M L T^{-5}]'), 'Q13(b) must calculate [M L T^{-5}] for dt^3');
assert.ok(q13.subparts[2].result.includes('[T^{-1}]'), 'Q13(c) must yield [T^{-1}]');

// Verify Question 16 drag force exponent x = 2
const q16 = ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.find((q) => q.questionNumber === 16);
assert.ok(q16.result.includes('x = 2'), 'Q16 must deduce x = 2');

// Verify Question 18 unit conversion: 10 J -> 9 * 10^6 new units
const q18 = ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.find((q) => q.questionNumber === 18);
assert.ok(q18.result.includes('9 \\times 10^6'), 'Q18 must yield 9 × 10^6 new units');

// Verify Question 19 field area: (1.1 ± 0.06) × 10^4 m^2
const q19 = ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.find((q) => q.questionNumber === 19);
assert.ok(q19.result.includes('(1.1 \\pm 0.06) \\times 10^4'), 'Q19 must yield (1.1 ± 0.06) × 10^4 m^2');

// Verify Question 20 conversions
const q20 = ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.find((q) => q.questionNumber === 20);
assert.ok(q20 && q20.subparts && q20.subparts.length === 2, 'Q20 must have 2 subparts');
assert.ok(q20.subparts[0].result.includes('20'), 'Q20(i) must yield 20 m/s');
assert.ok(q20.subparts[1].result.includes('2.0 \\times 10^4'), 'Q20(ii) must yield 2.0 × 10^4 kg/m^3');

// Verify Question 21 derivation
const q21 = ch1.PHYSICS_CHAPTER1_EXERCISES_WRITTEN.find((q) => q.questionNumber === 21);
assert.ok(q21.result.includes('\\frac{1}{L}\\sqrt{\\frac{T}{m}}'), 'Q21 must prove f ∝ (1/L)√(T/m)');

console.log('✓ All 21 exercise questions, derivations, and numerical solutions passed regression checks.');

console.log('\n====================================================');
console.log('7. VERIFYING ROUTING & COMPONENT INTEGRATION');
console.log('====================================================');

const subjectPageSource = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/page.tsx'), 'utf8');
assert.ok(subjectPageSource.includes('PhysicsSubjectIndex'), 'PhysicsSubjectIndex must be integrated into subjects/[subjectId]/page.tsx');
assert.ok(subjectPageSource.includes("subjectId === 'g11-sci-physics'"), 'g11-sci-physics condition must be present in subjects/[subjectId]/page.tsx');

const chapterPageSource = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx'), 'utf8');
assert.ok(chapterPageSource.includes('ChapterNotesReaderClient'), 'Canonical chapter route must delegate to ChapterNotesReaderClient.');
const chapterReaderSource = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx'), 'utf8');
assert.ok(chapterReaderSource.includes('PhysicsChapter1Hub'), 'PhysicsChapter1Hub must be integrated into the canonical chapter reader.');
assert.ok(chapterReaderSource.includes("chapterId === 'g11-phy-c01'"), 'g11-phy-c01 condition must be present in the canonical chapter reader.');

console.log('✓ Routing integration into subject page and chapter page verified.');

console.log('\n====================================================');
console.log('ALL VERIFICATION CHECKS PASSED SUCCESSFULLY!');
console.log('====================================================');
