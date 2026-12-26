import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SOLVED_QUESTIONS } from '../shared';
import {
  MATH_CHAPTER19_WORKED_EXAMPLES,
  MATH_CHAPTER19_EXERCISE_19_1,
  MATH_CHAPTER19_EXERCISE_19_2,
} from '../shared/data/grade11MathChapter19Learning';
import {
  MATH_CHAPTER20_WORKED_EXAMPLES,
  MATH_CHAPTER20_EXERCISE_20_1,
  MATH_CHAPTER20_EXERCISE_20_2,
} from '../shared/data/grade11MathChapter20Learning';

// 1. Ensure NO Show Solution / Hide Solution / Expand All / Collapse All toggles remain in Math Hubs
for (const hubFile of [
  'web/components/MathChapter1Hub.tsx',
  'web/components/MathChapter2Hub.tsx',
  'web/components/MathChapter3Hub.tsx',
  'web/components/MathChapter15Hub.tsx',
  'web/components/MathChapter17Hub.tsx',
  'web/components/MathChapter19Hub.tsx',
  'web/components/MathChapter20Hub.tsx',
]) {
  const src = fs.readFileSync(hubFile, 'utf8');
  assert.ok(!src.includes('Hide Solution'), `${hubFile} must not contain 'Hide Solution' toggle.`);
  assert.ok(!src.includes('Show Solution'), `${hubFile} must not contain 'Show Solution' toggle.`);
  assert.ok(!src.includes('Expand All') && !src.includes('Expand all'), `${hubFile} must not contain Expand All button.`);
  assert.ok(!src.includes('Collapse All') && !src.includes('Collapse all'), `${hubFile} must not contain Collapse All button.`);
}

// 2. Ensure MathSolutionLayout supports structured steps, tables, and conclusions
const layoutSrc = fs.readFileSync('web/components/MathSolutionLayout.tsx', 'utf8');
const newlineNormalizationSrc = fs.readFileSync('web/lib/latexNormalization.ts', 'utf8');
assert.ok(layoutSrc.includes('export interface SolutionStep'), 'MathSolutionLayout must export SolutionStep.');
assert.ok(layoutSrc.includes('export interface WorkedSolution'), 'MathSolutionLayout must export WorkedSolution.');
assert.ok(layoutSrc.includes('<table'), 'MathSolutionLayout must render HTML tables.');
assert.ok(layoutSrc.includes('Conclusion:'), 'MathSolutionLayout must render Conclusion.');
assert.ok(layoutSrc.includes('normalizeLegacyEscapedNewlines'), 'MathSolutionLayout must use the shared newline normalizer.');
assert.ok(newlineNormalizationSrc.includes('otin'), 'Shared newline normalization must preserve \\notin.');

for (const [hubPath, anchor] of [
  ['web/components/MathChapter1Hub.tsx', 'ex-1-1'],
  ['web/components/MathChapter2Hub.tsx', 'ex-2-1'],
  ['web/components/MathChapter3Hub.tsx', 'ex-3-1'],
]) {
  const hubSrc = fs.readFileSync(hubPath, 'utf8');
  assert.ok(hubSrc.includes(anchor), `${hubPath} must expose continuous exercise anchor ${anchor}.`);
}

// 3. Screenshot regression fixture: Lesson 20 Worked Example 6
const we6 = MATH_CHAPTER20_WORKED_EXAMPLES.find((w) => w.id === 'we-20-6');
assert.ok(we6, 'Lesson 20 Worked Example 6 must exist.');
assert.ok(we6.steps.length >= 7, 'Worked Example 6 must separate derivatives, M_2, and inequality into >= 7 steps.');
assert.ok(we6.steps.some((s) => s.includes('M_2 = \\max')), 'Worked Example 6 must explicitly show M_2 step.');
assert.ok(Boolean(we6.conclusion), 'Worked Example 6 must include a conclusion.');

// 4. Screenshot regression fixture: Lesson 20 Ex 20.1 Q3(a) ordinate table
const q20_3a = MATH_CHAPTER20_EXERCISE_20_1.find((q) => q.id === 'ex20-1-q3a');
assert.ok(q20_3a, 'Ex 20.1 Q3(a) must exist.');
assert.ok(q20_3a.steps.some((s) => s.includes('| $i$ | $y_i = f(x_i)$ |')), 'Ex 20.1 Q3(a) must format ordinates as a table.');

// 5. All Lesson 19 & 20 items must have steps, finalAnswer, and conclusion
for (const item of [
  ...MATH_CHAPTER19_WORKED_EXAMPLES,
  ...MATH_CHAPTER19_EXERCISE_19_1,
  ...MATH_CHAPTER19_EXERCISE_19_2,
  ...MATH_CHAPTER20_WORKED_EXAMPLES,
  ...MATH_CHAPTER20_EXERCISE_20_1,
  ...MATH_CHAPTER20_EXERCISE_20_2,
]) {
  assert.ok(item.steps.length > 0, `${item.id} must have non-empty steps.`);
  assert.ok(Boolean(item.finalAnswer), `${item.id} must have finalAnswer.`);
  assert.ok(Boolean(item.conclusion), `${item.id} must have conclusion.`);
  for (const step of item.steps) {
    assert.ok(!/\$\\frac\{[^}]*\$/.test(step), `${item.id} contains truncated \\frac inside step.`);
  }
}

// 6. All 324 Grade 11 Math SolvedQuestions must have intermediateSteps and finalAnswer
const mathQs = SOLVED_QUESTIONS.filter((q) => q.subjectId === 'g11-sci-math');
assert.equal(mathQs.length, 595, `Expected 595 Grade 11 Math questions, found ${mathQs.length}.`);
for (const q of mathQs) {
  assert.ok(Array.isArray(q.intermediateSteps) && q.intermediateSteps.length > 0, `${q.id} missing intermediateSteps.`);
  assert.ok(Boolean(q.finalAnswer), `${q.id} missing finalAnswer.`);
}

console.log(`Mathematics textbook standard & regression checks passed (${mathQs.length} questions, 5 hubs, screenshot fixtures).`);
