import { MATH_CHAPTER15_MCQS } from '../shared/data/grade11MathChapter15Mcqs.server';
import {
  MATH_CHAPTER15_METADATA,
  MATH_CHAPTER15_NOTES,
  MATH_CHAPTER15_WORKED_EXAMPLES,
  MATH_CHAPTER15_EXERCISE_15_1,
  MATH_CHAPTER15_EXERCISE_15_2,
  MATH_CHAPTER15_EXERCISE_15_3,  MATH_CHAPTER15_IMPORTANT_QUESTIONS,
  MATH_CHAPTER15_ALL_SOLVED_QUESTIONS
} from '../shared/data/grade11MathChapter15Learning';

function assert(condition: boolean, msg: string): asserts condition {
  if (!condition) throw new Error(`[AssertionFailed] ${msg}`);
}

console.log('=== VERIFYING GRADE 11 MATHEMATICS LESSON 15 (LIMITS & CONTINUITY) ===');

// 1. Coverage Counts
assert(MATH_CHAPTER15_EXERCISE_15_1.length === 27, `Exercise 15.1 must have exactly 27 problems; found ${MATH_CHAPTER15_EXERCISE_15_1.length}`);
assert(MATH_CHAPTER15_EXERCISE_15_2.length === 34, `Exercise 15.2 must have exactly 34 problems; found ${MATH_CHAPTER15_EXERCISE_15_2.length}`);
assert(MATH_CHAPTER15_EXERCISE_15_3.length === 20, `Exercise 15.3 must have exactly 20 problems; found ${MATH_CHAPTER15_EXERCISE_15_3.length}`);
const totalExerciseProblems = MATH_CHAPTER15_EXERCISE_15_1.length + MATH_CHAPTER15_EXERCISE_15_2.length + MATH_CHAPTER15_EXERCISE_15_3.length;
assert(totalExerciseProblems === 81, `Total exercise problems must be 81; found ${totalExerciseProblems}`);

assert(MATH_CHAPTER15_WORKED_EXAMPLES.length === 6, `Worked examples must be 6; found ${MATH_CHAPTER15_WORKED_EXAMPLES.length}`);
assert(MATH_CHAPTER15_MCQS.length === 36, `Source MCQs must be 36; found ${MATH_CHAPTER15_MCQS.length}`);
assert(MATH_CHAPTER15_IMPORTANT_QUESTIONS.length === 8, `Supplementary Important Questions must be 8; found ${MATH_CHAPTER15_IMPORTANT_QUESTIONS.length}`);
assert(MATH_CHAPTER15_ALL_SOLVED_QUESTIONS.length === 87, `All solved questions must be 87 (81 exercises + 6 worked examples); found ${MATH_CHAPTER15_ALL_SOLVED_QUESTIONS.length}`);

// 2. Critical Discrepancy Checks
// A. Ex 15.3 Q2(iv) evaluated at x = 1 (removable discontinuity)
const q2iv = MATH_CHAPTER15_EXERCISE_15_3.find(q => q.id === 'ex15_3-q02-iv');
assert(Boolean(q2iv), 'Ex 15.3 Q2(iv) must exist');
assert(q2iv!.prompt.includes('x = 1'), 'Ex 15.3 Q2(iv) must evaluate at x = 1');
assert(q2iv!.finalAnswer.includes('Discontinuous at $x = 1$'), 'Ex 15.3 Q2(iv) final answer must state discontinuity at x = 1');
assert(Boolean(q2iv!.verifiedNotes && q2iv!.verifiedNotes.includes('Source Typo Note')), 'Ex 15.3 Q2(iv) must document the source manual typo');

// B. Ex 15.3 Q4(ii) evaluated at x = 3 (k = 12)
const q4ii = MATH_CHAPTER15_EXERCISE_15_3.find(q => q.id === 'ex15_3-q04-ii');
assert(Boolean(q4ii), 'Ex 15.3 Q4(ii) must exist');
assert(q4ii!.prompt.includes('x = 3'), 'Ex 15.3 Q4(ii) must evaluate at x = 3');
assert(q4ii!.finalAnswer === '$k = 12$', `Ex 15.3 Q4(ii) final answer must be $k = 12$; found ${q4ii!.finalAnswer}`);
assert(Boolean(q4ii!.verifiedNotes && q4ii!.verifiedNotes.includes('Source Typo Note')), 'Ex 15.3 Q4(ii) must document the source manual typo');

// C. Ex 15.2 Q28 radical limit
const q28 = MATH_CHAPTER15_EXERCISE_15_2.find(q => q.id === 'ex15_2-q28');
assert(Boolean(q28), 'Ex 15.2 Q28 must exist');
assert(q28!.prompt.includes('\\sqrt{x} - \\sqrt{c}'), 'Ex 15.2 Q28 prompt must include radical difference in numerator');
assert(q28!.finalAnswer === '$\\frac{\\sec c}{2\\sqrt{c}}$', `Ex 15.2 Q28 final answer must be sec(c)/(2*sqrt(c)); found ${q28!.finalAnswer}`);
assert(Boolean(q28!.verifiedNotes && q28!.verifiedNotes.includes('Source Discrepancy Note')), 'Ex 15.2 Q28 must document the source discrepancy between printed header and working');

// 3. Mathematical Quality & Non-empty fields
const allQuestions = [...MATH_CHAPTER15_EXERCISE_15_1, ...MATH_CHAPTER15_EXERCISE_15_2, ...MATH_CHAPTER15_EXERCISE_15_3];
const allIds = new Set<string>();
for (const q of allQuestions) {
  assert(!allIds.has(q.id), `Duplicate question ID detected: ${q.id}`);
  allIds.add(q.id);
  assert(q.prompt.length > 5, `Question ${q.id} prompt is too short`);
  assert(q.method.length > 3, `Question ${q.id} method is too short`);
  assert(q.steps.length >= 1, `Question ${q.id} must have at least 1 solution step`);
  assert(q.finalAnswer.length >= 1, `Question ${q.id} must have a non-empty final answer`);
}

// 4. MCQs Quality
const allMcqIds = new Set<string>();
for (const m of MATH_CHAPTER15_MCQS) {
  assert(!allMcqIds.has(m.id), `Duplicate MCQ ID: ${m.id}`);
  allMcqIds.add(m.id);
  assert(m.options.length === 4, `MCQ ${m.id} must have exactly 4 choices`);
  assert(['A', 'B', 'C', 'D'].includes(m.correctOptionKey), `MCQ ${m.id} must have valid key A-D`);
  assert(m.explanation.length > 10, `MCQ ${m.id} explanation must be descriptive`);
}

// 5. Notes Quality
assert(MATH_CHAPTER15_NOTES.length === 4, 'Must have 4 conceptual notes modules');

console.log('✅ ALL GRADE 11 MATHEMATICS LESSON 15 ASSERTIONS PASSED (100%)');
