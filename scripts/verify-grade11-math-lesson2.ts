import { MATH_CHAPTER2_MCQS } from '../shared/data/grade11MathChapter2Mcqs.server';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  MATH_CHAPTER2_METADATA,
  MATH_CHAPTER2_NOTES,
  MATH_CHAPTER2_WORKED_EXAMPLES,
  MATH_CHAPTER2_EXERCISE_2_1,
  MATH_CHAPTER2_EXERCISE_2_2,
  MATH_CHAPTER2_EXERCISE_2_3,
  MATH_CHAPTER2_ADDITIONAL,  MATH_CHAPTER2_IMPORTANT_QUESTIONS,
  MATH_CHAPTER2_ALL_SOLVED_QUESTIONS,
} from '../shared/data/grade11MathChapter2Learning';
import { SOLVED_QUESTIONS } from '../shared';

assert.equal(MATH_CHAPTER2_METADATA.canonicalChapterId, 'g11-mat-text-c02');
assert.equal(MATH_CHAPTER2_NOTES.length, 5);
assert.equal(MATH_CHAPTER2_WORKED_EXAMPLES.length, 6);
assert.equal(MATH_CHAPTER2_EXERCISE_2_1.length, 35);
assert.equal(MATH_CHAPTER2_EXERCISE_2_2.length, 41);
assert.equal(MATH_CHAPTER2_EXERCISE_2_3.length, 14);
assert.equal(MATH_CHAPTER2_ADDITIONAL.length, 11);
assert.equal(MATH_CHAPTER2_MCQS.length, 30);
assert.equal(MATH_CHAPTER2_IMPORTANT_QUESTIONS.length, 8);
assert.equal(MATH_CHAPTER2_ALL_SOLVED_QUESTIONS.length, 107);

for (const item of [
  ...MATH_CHAPTER2_EXERCISE_2_1,
  ...MATH_CHAPTER2_EXERCISE_2_2,
  ...MATH_CHAPTER2_EXERCISE_2_3,
  ...MATH_CHAPTER2_ADDITIONAL,
]) {
  assert.ok(item.steps.length > 0, `${item.id} must have steps.`);
  assert.ok(Boolean(item.finalAnswer), `${item.id} must have finalAnswer.`);
  assert.ok(Boolean(item.conclusion), `${item.id} must have conclusion.`);
  for (const s of item.steps) {
    assert.ok(!/\$\\frac\{[^}]*\$/.test(s), `${item.id} contains truncated \\frac.`);
  }
}

// Verify static SVG visuals exist
const visuals = fs.readFileSync('web/components/MathChapter2Visuals.tsx', 'utf8');
assert.ok(visuals.includes('FunctionMappingVisualizer') && visuals.includes('FunctionGraphsGrid'));

// Verify continuous-scroll anchor navigation in Lesson 1 and Lesson 2 hubs
const hub1 = fs.readFileSync('web/components/MathChapter1Hub.tsx', 'utf8');
assert.ok(hub1.includes('ex-1-1') && hub1.includes('ex-1-2') && hub1.includes('ex-1-3'));
assert.ok(!hub1.includes('activeExercise'), 'Lesson 1 must keep all exercises visible without tab hiding.');

const hub2 = fs.readFileSync('web/components/MathChapter2Hub.tsx', 'utf8');
assert.ok(
  hub2.includes('ex-2-1') &&
    hub2.includes('ex-2-2') &&
    hub2.includes('ex-2-3') &&
    hub2.includes('ex-additional'),
);

// Verify presence in global SOLVED_QUESTIONS
const globalIds = new Set(SOLVED_QUESTIONS.map((q) => q.id));
for (const q of MATH_CHAPTER2_ALL_SOLVED_QUESTIONS) {
  assert.ok(globalIds.has(q.id), `Missing ${q.id} in SOLVED_QUESTIONS.`);
}

console.log(
  'Lesson 2 (Functions) verification passed: 101 exercises, 6 worked examples, 30 MCQs, 8 important questions.',
);
