import { MATH_CHAPTER19_MCQS } from '../shared/data/grade11MathChapter19Mcqs.server';
import { MATH_CHAPTER20_MCQS } from '../shared/data/grade11MathChapter20Mcqs.server';
import assert from 'node:assert/strict';
import {
  MATH_CHAPTER19_METADATA,
  MATH_CHAPTER19_NOTES,
  MATH_CHAPTER19_WORKED_EXAMPLES,
  MATH_CHAPTER19_EXERCISE_19_1,
  MATH_CHAPTER19_EXERCISE_19_2,  MATH_CHAPTER19_IMPORTANT_QUESTIONS,
  MATH_CHAPTER19_ALL_SOLVED_QUESTIONS,
} from '../shared/data/grade11MathChapter19Learning';
import {
  MATH_CHAPTER20_METADATA,
  MATH_CHAPTER20_NOTES,
  MATH_CHAPTER20_WORKED_EXAMPLES,
  MATH_CHAPTER20_EXERCISE_20_1,
  MATH_CHAPTER20_EXERCISE_20_2,  MATH_CHAPTER20_IMPORTANT_QUESTIONS,
  MATH_CHAPTER20_ALL_SOLVED_QUESTIONS,
} from '../shared/data/grade11MathChapter20Learning';
import { SOLVED_QUESTIONS } from '../shared';

// Lesson 19 assertions
assert.equal(MATH_CHAPTER19_METADATA.canonicalChapterId, 'g11-mat-text-c19');
assert.equal(MATH_CHAPTER19_NOTES.length, 4);
assert.equal(MATH_CHAPTER19_EXERCISE_19_1.length, 20);
assert.equal(MATH_CHAPTER19_EXERCISE_19_2.length, 19);
assert.equal(MATH_CHAPTER19_WORKED_EXAMPLES.length, 6);
assert.equal(MATH_CHAPTER19_MCQS.length, 20);
assert.equal(MATH_CHAPTER19_IMPORTANT_QUESTIONS.length, 8);
assert.equal(MATH_CHAPTER19_ALL_SOLVED_QUESTIONS.length, 45);

// Lesson 20 assertions
assert.equal(MATH_CHAPTER20_METADATA.canonicalChapterId, 'g11-mat-text-c20');
assert.equal(MATH_CHAPTER20_NOTES.length, 4);
assert.equal(MATH_CHAPTER20_EXERCISE_20_1.length, 18);
assert.equal(MATH_CHAPTER20_EXERCISE_20_2.length, 21);
assert.equal(MATH_CHAPTER20_WORKED_EXAMPLES.length, 6);
assert.equal(MATH_CHAPTER20_MCQS.length, 17);
assert.equal(MATH_CHAPTER20_IMPORTANT_QUESTIONS.length, 8);
assert.equal(MATH_CHAPTER20_ALL_SOLVED_QUESTIONS.length, 45);

// Verify unique IDs across both chapters
const allUnit7Ids = [
  ...MATH_CHAPTER19_ALL_SOLVED_QUESTIONS.map((q) => q.id),
  ...MATH_CHAPTER20_ALL_SOLVED_QUESTIONS.map((q) => q.id),
];
assert.equal(new Set(allUnit7Ids).size, 90, 'All 90 Unit 7 solved question IDs must be unique.');

// Verify presence in global SOLVED_QUESTIONS
const globalIds = new Set(SOLVED_QUESTIONS.map((q) => q.id));
for (const id of allUnit7Ids) {
  assert.ok(globalIds.has(id), `Missing ${id} in SOLVED_QUESTIONS.`);
}

console.log('Unit 7 (Lessons 19 & 20) verification passed: 90 solved items, 37 MCQs, 16 important questions.');
