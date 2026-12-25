import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const lessons = [
  {
    path: 'web/components/MathChapter1Hub.tsx',
    notes: '/* MODULE 1: NOTES & CONCEPTS */',
    worked: '/* MODULE 2: WORKED EXAMPLES */',
    exercises: '/* MODULE 3: TEXTBOOK EXERCISES (1.1, 1.2, 1.3 — ALL VISIBLE) */',
    mcqs: '/* MODULE 4: INTERACTIVE MCQS */',
    anchors: ['ex-1-1', 'ex-1-2', 'ex-1-3'],
  },
  {
    path: 'web/components/MathChapter2Hub.tsx',
    notes: '/* MODULE 1: NOTES & CONCEPTS */',
    worked: '/* MODULE 2: WORKED EXAMPLES */',
    exercises: '/* MODULE 3: TEXTBOOK EXERCISES (ALL SECTIONS CONTINUOUSLY VISIBLE WITH IN-PAGE ANCHORS) */',
    mcqs: '/* MODULE 4: INTERACTIVE MCQS */',
    anchors: ['ex-2-1', 'ex-2-2', 'ex-2-3', 'ex-additional'],
  },
  {
    path: 'web/components/MathChapter3Hub.tsx',
    notes: '/* MODULE 1: NOTES & CONCEPTS WITH INLINE STATIC GRAPHS */',
    worked: '/* MODULE 2: WORKED EXAMPLES */',
    exercises: '/* MODULE 3: TEXTBOOK EXERCISES (ALL SECTIONS CONTINUOUSLY VISIBLE WITH IN-PAGE ANCHORS) */',
    mcqs: '/* MODULE 4: INTERACTIVE MCQS */',
    anchors: ['ex-3-1', 'ex-3-1-q1-4', 'ex-3-1-q5', 'ex-3-1-q6', 'ex-3-1-q7-8'],
  },
];

for (const lesson of lessons) {
  const source = readFileSync(lesson.path, 'utf8');
  const exerciseIndex = source.indexOf(lesson.exercises);
  const notesIndex = source.indexOf(lesson.notes);
  const workedIndex = source.indexOf(lesson.worked);
  const mcqIndex = source.indexOf(lesson.mcqs);

  assert.ok(exerciseIndex >= 0, lesson.path + ': solved textbook exercise module is missing.');
  assert.ok(notesIndex >= 0, lesson.path + ': notes module is missing.');
  assert.ok(workedIndex >= 0, lesson.path + ': worked-example module is missing.');
  assert.ok(mcqIndex >= 0, lesson.path + ': MCQ module is missing.');
  assert.ok(
    exerciseIndex < notesIndex && notesIndex < workedIndex && workedIndex < mcqIndex,
    lesson.path + ': required order is solved exercises, notes/theory, worked examples, then MCQs.'
  );

  for (const anchor of lesson.anchors) {
    assert.ok(source.includes(anchor), lesson.path + ': existing exercise anchor ' + anchor + ' must remain.');
  }
}

console.log('PASS: Grade 11 Mathematics Lessons 1–3 show solved textbook exercises first, followed by notes/theory and the original worked-example and MCQ sections.');
