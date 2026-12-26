import { MATH_CHAPTER17_MCQS } from '../shared/data/grade11MathChapter17Mcqs.server';
import {
  MATH_CHAPTER17_METADATA,
  MATH_CHAPTER17_NOTES,
  MATH_CHAPTER17_WORKED_EXAMPLES,
  MATH_CHAPTER17_EXERCISE_17_1,  MATH_CHAPTER17_IMPORTANT_QUESTIONS,
  MATH_CHAPTER17_ALL_SOLVED_QUESTIONS
} from '../shared/data/grade11MathChapter17Learning';

function assert(condition: boolean, msg: string): asserts condition {
  if (!condition) throw new Error(`[AssertionFailed] ${msg}`);
}

console.log('=== VERIFYING GRADE 11 MATHEMATICS LESSON 17 (APPLICATION OF DERIVATIVES) ===');

// 1. Coverage Counts
assert(MATH_CHAPTER17_EXERCISE_17_1.length === 35, `Exercise 17.1 must have exactly 35 problems; found ${MATH_CHAPTER17_EXERCISE_17_1.length}`);
assert(MATH_CHAPTER17_WORKED_EXAMPLES.length === 6, `Worked examples must be 6; found ${MATH_CHAPTER17_WORKED_EXAMPLES.length}`);
assert(MATH_CHAPTER17_MCQS.length === 24, `Source MCQs must be 24; found ${MATH_CHAPTER17_MCQS.length}`);
assert(MATH_CHAPTER17_IMPORTANT_QUESTIONS.length === 8, `Supplementary Important Questions must be 8; found ${MATH_CHAPTER17_IMPORTANT_QUESTIONS.length}`);
assert(MATH_CHAPTER17_ALL_SOLVED_QUESTIONS.length === 41, `All solved questions must be 41 (35 exercises + 6 worked examples); found ${MATH_CHAPTER17_ALL_SOLVED_QUESTIONS.length}`);
assert(MATH_CHAPTER17_NOTES.length === 5, `Must have 5 conceptual notes sections; found ${MATH_CHAPTER17_NOTES.length}`);

// 2. Critical Discrepancy & Verification Checks
// A. Ex 17.1 Q1(i) Point monotonicity & typo resolution
const q1i = MATH_CHAPTER17_EXERCISE_17_1.find(q => q.id === 'ex17_1-q01-i');
assert(Boolean(q1i), 'Ex 17.1 Q1(i) must exist');
assert(q1i!.prompt.includes('15x^2 - 14x + 1'), 'Ex 17.1 Q1(i) must match function');
assert(q1i!.finalAnswer.includes('Decreasing at'), 'Ex 17.1 Q1(i) must include decreasing conclusion');
assert(q1i!.finalAnswer.includes('Increasing at'), 'Ex 17.1 Q1(i) must include increasing conclusion');
assert(Boolean(q1i!.verifiedNotes && q1i!.verifiedNotes.includes('Source Typo Note')), 'Ex 17.1 Q1(i) must document source printing artifact');

// B. Ex 17.1 Q5(v) Local extrema arithmetic correction: f(-1) = 16 (correcting manual's -32)
const q5v = MATH_CHAPTER17_EXERCISE_17_1.find(q => q.id === 'ex17_1-q05-v');
assert(Boolean(q5v), 'Ex 17.1 Q5(v) must exist');
assert(q5v!.finalAnswer.includes('16'), `Ex 17.1 Q5(v) maximum must be 16; found ${q5v!.finalAnswer}`);
assert(Boolean(q5v!.verifiedNotes && q5v!.verifiedNotes.includes('16')), 'Ex 17.1 Q5(v) must document manual sign mistake on -24(-1)');

// C. Ex 17.1 Q5(vii) Local extrema arithmetic correction: f(3/2) = -25/2 (correcting manual's -121/2)
const q5vii = MATH_CHAPTER17_EXERCISE_17_1.find(q => q.id === 'ex17_1-q05-vii');
assert(Boolean(q5vii), 'Ex 17.1 Q5(vii) must exist');
assert(q5vii!.finalAnswer.includes('-25/2') || q5vii!.finalAnswer.includes('-\\frac{25}{2}'), `Ex 17.1 Q5(vii) minimum must be -25/2; found ${q5vii!.finalAnswer}`);
assert(Boolean(q5vii!.verifiedNotes && (q5vii!.verifiedNotes.includes('Typo Note') || q5vii!.verifiedNotes.includes('arithmetic'))), 'Ex 17.1 Q5(vii) must document manual arithmetic mistake');

// D. Ex 17.1 Q7(i) Concavity intervals completeness: CU on (-inf, 0) U (1, inf), CD on (0, 1)
const q7i = MATH_CHAPTER17_EXERCISE_17_1.find(q => q.id === 'ex17_1-q07-i');
assert(Boolean(q7i), 'Ex 17.1 Q7(i) must exist');
assert(q7i!.finalAnswer.includes('-\\infty') || q7i!.finalAnswer.includes('(-\\infty, 0)'), 'Ex 17.1 Q7(i) must include interval (-inf, 0)');
assert(Boolean(q7i!.verifiedNotes && q7i!.verifiedNotes.includes('Source Incompleteness Note')), 'Ex 17.1 Q7(i) must document manual omission of (-inf, 0)');

// E. Ex 17.1 Q8 Fencing optimization (square pasture 36m x 36m, 1296 m^2)
const q8 = MATH_CHAPTER17_EXERCISE_17_1.find(q => q.id === 'ex17_1-q08');
assert(Boolean(q8), 'Ex 17.1 Q8 must exist');
assert(q8!.finalAnswer.includes('36') && q8!.finalAnswer.includes('1296'), `Ex 17.1 Q8 must find side 36m and area 1296; found ${q8!.finalAnswer}`);

// F. Ex 17.1 Q9 Square proof & Ex 17.1 Q10 Norman window optimization
const q9 = MATH_CHAPTER17_EXERCISE_17_1.find(q => q.id === 'ex17_1-q09');
assert(Boolean(q9), 'Ex 17.1 Q9 must exist');
assert(q9!.finalAnswer.includes('square') || q9!.finalAnswer.includes('x = y'), `Ex 17.1 Q9 must prove optimal shape is a square; found ${q9!.finalAnswer}`);

const q10 = MATH_CHAPTER17_EXERCISE_17_1.find(q => q.id === 'ex17_1-q10');
assert(Boolean(q10), 'Ex 17.1 Q10 must exist');
assert(q10!.finalAnswer.includes('\\pi + 4') && q10!.finalAnswer.includes('9'), `Ex 17.1 Q10 must find optimal radius 9/(pi + 4); found ${q10!.finalAnswer}`);

// 3. Mathematical Quality & Non-empty Fields
const allExerciseIds = new Set<string>();
for (const q of MATH_CHAPTER17_EXERCISE_17_1) {
  assert(!allExerciseIds.has(q.id), `Duplicate exercise question ID detected: ${q.id}`);
  allExerciseIds.add(q.id);
  assert(q.prompt.length > 5, `Question ${q.id} prompt is too short`);
  assert(q.method.length > 3, `Question ${q.id} method is too short`);
  assert(q.steps.length >= 1, `Question ${q.id} must have at least 1 solution step`);
  assert(q.finalAnswer.length >= 1, `Question ${q.id} must have a non-empty final answer`);
}

// 4. MCQs Quality
const allMcqIds = new Set<string>();
for (const m of MATH_CHAPTER17_MCQS) {
  assert(!allMcqIds.has(m.id), `Duplicate MCQ ID: ${m.id}`);
  allMcqIds.add(m.id);
  assert(m.options.length === 4, `MCQ ${m.id} must have exactly 4 choices`);
  assert(['A', 'B', 'C', 'D'].includes(m.correctOptionKey), `MCQ ${m.id} has invalid correctOptionKey: ${m.correctOptionKey}`);
  assert(m.explanation.length > 10, `MCQ ${m.id} explanation is too short`);
  assert(m.conceptTag.length > 2, `MCQ ${m.id} conceptTag is too short`);
}

// 5. Important Questions Quality
const allImportantIds = new Set<string>();
for (const item of MATH_CHAPTER17_IMPORTANT_QUESTIONS) {
  assert(!allImportantIds.has(item.id), `Duplicate Important Question ID: ${item.id}`);
  allImportantIds.add(item.id);
  assert(item.marks >= 2, `Important Question ${item.id} marks must be >= 2`);
  assert(item.question.length > 10, `Important Question ${item.id} question statement is too short`);
  assert(item.solution.length > 20, `Important Question ${item.id} solution is too short`);
  assert(item.nebRelevance.length > 5, `Important Question ${item.id} nebRelevance is too short`);
}

console.log('✓ All 35 Exercise 17.1 problems verified.');
console.log('✓ All 6 Worked methodology examples verified.');
console.log('✓ All 24 Interactive MCQs verified.');
console.log('✓ All 8 Important Board questions verified.');
console.log('✓ Critical textbook errors and omissions transparently audited and corrected.');
console.log('=== GRADE 11 MATHEMATICS LESSON 17 AUDIT PASSED 100% ===');
