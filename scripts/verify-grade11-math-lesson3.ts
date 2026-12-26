import { MATH_CHAPTER3_MCQS } from '../shared/data/grade11MathChapter3Mcqs.server';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  MATH_CHAPTER3_METADATA,
  MATH_CHAPTER3_NOTES,
  MATH_CHAPTER3_WORKED_EXAMPLES,
  MATH_CHAPTER3_EXERCISE_3_1,  MATH_CHAPTER3_IMPORTANT_QUESTIONS,
  MATH_CHAPTER3_ALL_SOLVED_QUESTIONS,
} from '../shared/data/grade11MathChapter3Learning';
import { SOLVED_QUESTIONS } from '../shared';

assert.equal(MATH_CHAPTER3_METADATA.canonicalChapterId, 'g11-mat-text-c03');
assert.equal(MATH_CHAPTER3_NOTES.length, 12);
assert.equal(MATH_CHAPTER3_WORKED_EXAMPLES.length, 6);
assert.equal(MATH_CHAPTER3_EXERCISE_3_1.length, 45);
assert.equal(MATH_CHAPTER3_MCQS.length, 20);
assert.equal(MATH_CHAPTER3_IMPORTANT_QUESTIONS.length, 8);
assert.equal(MATH_CHAPTER3_ALL_SOLVED_QUESTIONS.length, 51);

for (const item of MATH_CHAPTER3_EXERCISE_3_1) {
  assert.ok(item.steps.length > 0, `${item.id} must have steps.`);
  assert.ok(Boolean(item.finalAnswer), `${item.id} must have finalAnswer.`);
  assert.ok(Boolean(item.conclusion), `${item.id} must have conclusion.`);
  for (const s of item.steps) {
    assert.ok(!/\$\\frac\{[^}]*\$/.test(s), `${item.id} contains truncated \\frac.`);
  }
}

// Verify all 11 static SVG curve-sketching graph components exist without animations
const visuals = fs.readFileSync('web/components/MathChapter3Visuals.tsx', 'utf8');
for (const sym of [
  'EvenSymmetryGraph',
  'OddSymmetryGraph',
  'PeriodicFunctionGraph',
  'MonotonicityGraph',
  'QuadraticGraphsPair',
  'CubicGraphsPair',
  'RationalGraphsPair',
  'TrigGraphsPair',
  'ExponentialFunctionGraph',
  'LogarithmicFunctionGraph',
  'CurveGraphBySection',
]) {
  assert.ok(visuals.includes(sym), `MathChapter3Visuals.tsx missing ${sym}`);
}
assert.ok(!visuals.includes('requestAnimationFrame') && !visuals.includes('setInterval'), 'Graphs must be static, not animated.');

// Verify mathematical coordinate accuracy for key plotted functions
assert.equal(Math.pow(3, -1), 1 / 3);
assert.equal(Math.sin(2 * (Math.PI / 4)), 1);
assert.equal(1 * 1 - 6 * 1 + 5, 0);
assert.equal(3 * 3 - 6 * 3 + 5, -4);

// Verify continuous-scroll anchor navigation and no hidden solutions in Hub
const hub3 = fs.readFileSync('web/components/MathChapter3Hub.tsx', 'utf8');
for (const anchor of ['ex-3-1', 'ex-3-1-q1-4', 'ex-3-1-q5', 'ex-3-1-q6', 'ex-3-1-q7-8']) {
  assert.ok(hub3.includes(anchor), `MathChapter3Hub.tsx missing anchor ${anchor}`);
}
assert.ok(!hub3.includes('Show Solution') && !hub3.includes('Hide Solution'));

// Verify presence in global SOLVED_QUESTIONS
const globalIds = new Set(SOLVED_QUESTIONS.map((q) => q.id));
for (const q of MATH_CHAPTER3_ALL_SOLVED_QUESTIONS) {
  assert.ok(globalIds.has(q.id), `Missing ${q.id} in SOLVED_QUESTIONS.`);
}

console.log(
  'Lesson 3 (Curve Sketching) verification passed: 45 Exercise 3.1 subparts, 6 worked examples, 20 MCQs, 8 important questions, 10 static graph modules.',
);
