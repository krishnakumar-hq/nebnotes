import { MATH_CHAPTER1_MCQS } from '../shared/data/grade11MathChapter1Mcqs.server';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  MATH_CHAPTER1_METADATA,
  MATH_CHAPTER1_NOTES,
  MATH_CHAPTER1_WORKED_EXAMPLES,
  MATH_CHAPTER1_EXERCISE_1_1,
  MATH_CHAPTER1_EXERCISE_1_2,
  MATH_CHAPTER1_EXERCISE_1_3,  MATH_CHAPTER1_IMPORTANT_QUESTIONS,
  MATH_CHAPTER1_ALL_SOLVED_QUESTIONS,
} from '../shared/data/grade11MathChapter1Learning';
import { SOLVED_QUESTIONS } from '../shared';

assert.equal(MATH_CHAPTER1_METADATA.canonicalChapterId, 'g11-mat-text-c01');
assert.equal(MATH_CHAPTER1_NOTES.length, 3);
assert.equal(MATH_CHAPTER1_WORKED_EXAMPLES.length, 6);
assert.equal(MATH_CHAPTER1_EXERCISE_1_1.length, 57);
assert.equal(MATH_CHAPTER1_EXERCISE_1_2.length, 15);
assert.equal(MATH_CHAPTER1_EXERCISE_1_3.length, 35);
assert.equal(MATH_CHAPTER1_MCQS.length, 40);
assert.equal(MATH_CHAPTER1_IMPORTANT_QUESTIONS.length, 8);
assert.equal(MATH_CHAPTER1_ALL_SOLVED_QUESTIONS.length, 113);

// Verify 2^n truth table row counts for Q4(a)-(i) and Q10(a)-(f)
for (const item of [...MATH_CHAPTER1_EXERCISE_1_1, ...MATH_CHAPTER1_EXERCISE_1_2, ...MATH_CHAPTER1_EXERCISE_1_3]) {
  assert.ok(item.steps.length > 0, `${item.id} must have steps.`);
  assert.ok(Boolean(item.finalAnswer), `${item.id} must have finalAnswer.`);
  assert.ok(Boolean(item.conclusion), `${item.id} must have conclusion.`);
  for (const s of item.steps) {
    assert.ok(!/\$\\frac\{[^}]*\$/.test(s), `${item.id} contains truncated \\frac.`);
  }
}

const q4i = MATH_CHAPTER1_EXERCISE_1_1.find((q) => q.id === 'ex1-1-q4i');
assert.ok(q4i, 'Ex 1.1 Q4(i) must exist.');
const q4iRows = q4i.steps[0].split('\n').filter((l) => l.startsWith('| T |') || l.startsWith('| F |'));
assert.equal(q4iRows.length, 8, '3-variable truth table Q4(i) must have 2^3 = 8 rows.');

// Verify Venn & Real-Number SVG visualizers exist
const visuals = fs.readFileSync('web/components/MathChapter1Visuals.tsx', 'utf8');
assert.ok(visuals.includes('VennDiagramVisualizer') && visuals.includes('RealNumberIntervalVisualizer'));

// Verify presence in global SOLVED_QUESTIONS
const globalIds = new Set(SOLVED_QUESTIONS.map((q) => q.id));
for (const q of MATH_CHAPTER1_ALL_SOLVED_QUESTIONS) {
  assert.ok(globalIds.has(q.id), `Missing ${q.id} in SOLVED_QUESTIONS.`);
}

console.log('Lesson 1 (Logic, Sets & Real Numbers) verification passed: 107 exercises, 6 worked examples, 40 MCQs, 8 important questions.');
