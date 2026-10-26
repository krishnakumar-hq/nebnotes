import {
  GRADE11_MATH_LEGACY_CHAPTERS,
  GRADE11_MATH_TEXTBOOK_CHAPTERS,
  GRADE11_MATH_TEXTBOOK_EXERCISES,
  CHAPTERS,
  SOLVED_QUESTIONS,
  getGrade11MathExerciseHref,
  getGrade11MathTextbookChapterForRecord,
  getGrade11MathTextbookChapterId,
  isGrade11MathLegacyExerciseRoute,
} from '../shared';

const expectedTitles = [
  'Logic, Sets and Real Number System',
  'Functions',
  'Curve Sketching',
  'Sequence and Series',
  'Matrices and Determinants',
  'Quadratic Equations',
  'Complex Numbers',
  'Inverse Circular Functions and Trigonometric Equations',
  'Analytic Geometry',
  'Pair of Straight Lines',
  'Coordinates in Space',
  'Vectors',
  'Measures of Dispersion',
  'Probability',
  'Limits and Continuity',
  'The Derivatives',
  'Application of Derivatives',
  'Antiderivatives',
  'Numerical Computation',
  'Numerical Integration',
  'Statics',
  'Dynamics',
];

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

assert(GRADE11_MATH_TEXTBOOK_CHAPTERS.length === 22, 'Expected exactly 22 canonical Mathematics chapters.');
const activeMathChapters = CHAPTERS.filter((chapter) => chapter.subjectId === 'g11-sci-math');
assert(activeMathChapters.length === 22, 'The active Mathematics chapter registry must contain exactly 22 canonical chapters.');
assert(activeMathChapters.every((chapter) => chapter.id.startsWith('g11-mat-text-c')), 'Obsolete chapter IDs must not be active canonical entries.');
GRADE11_MATH_TEXTBOOK_CHAPTERS.forEach((chapter, index) => {
  assert(chapter.id === getGrade11MathTextbookChapterId(index + 1), `Unexpected chapter ID at position ${index + 1}.`);
  assert(chapter.number === index + 1, `Unexpected chapter number at position ${index + 1}.`);
  assert(chapter.title === expectedTitles[index], `Unexpected title for chapter ${index + 1}.`);
});

const mathQuestions = SOLVED_QUESTIONS.filter((question) => question.subjectId === 'g11-sci-math');
assert(mathQuestions.length === 112, `Expected all 112 Mathematics question records present in source; found ${mathQuestions.length}.`);
assert(new Set(mathQuestions.map((question) => question.id)).size === mathQuestions.length, 'Mathematics question IDs must remain unique.');
assert(mathQuestions.every((question) => Boolean(getGrade11MathTextbookChapterForRecord(question))), 'Every Mathematics question record must map to a canonical chapter.');

const expectedExerciseChapters: Record<string, number> = {
  '1.1': 1,
  '1.2': 1,
  '1.3': 1,
  '2.1': 2,
  '2.2': 2,
  '2.3': 2,
  '3.1': 3,
};

for (const [exerciseNumber, chapterNumber] of Object.entries(expectedExerciseChapters)) {
  const records = mathQuestions.filter((question) => question.exerciseNumber === exerciseNumber);
  assert(records.length > 0, `Expected existing source records for Exercise ${exerciseNumber}.`);
  assert(
    records.every((record) => getGrade11MathTextbookChapterForRecord(record) === getGrade11MathTextbookChapterId(chapterNumber)),
    `Exercise ${exerciseNumber} must map to canonical Chapter ${chapterNumber}.`,
  );
}

for (const exerciseNumber of ['1.1', '1.2', '1.3']) {
  assert(
    GRADE11_MATH_TEXTBOOK_EXERCISES.some((exercise) => exercise.title === `Exercise ${exerciseNumber}` && exercise.chapterNumber === 1 && exercise.dedicatedPage),
    `Exercise ${exerciseNumber} must have a dedicated Chapter 1 page.`,
  );
}
for (const exerciseNumber of ['2.1', '2.2']) {
  assert(
    GRADE11_MATH_TEXTBOOK_EXERCISES.some((exercise) => exercise.title === `Exercise ${exerciseNumber}` && exercise.chapterNumber === 2 && exercise.dedicatedPage),
    `Exercise ${exerciseNumber} must have a dedicated Chapter 2 page.`,
  );
}
for (const exerciseId of ['1-1', '1-2', '1-3', '2-1', '2-2']) {
  assert(Boolean(getGrade11MathExerciseHref(exerciseId)?.includes('/g11-mat-text-c')), `${exerciseId} must have a canonical exercise URL.`);
}
assert(isGrade11MathLegacyExerciseRoute('1-3', 'g11-mat-c02'), 'The legacy Exercise 1.3 alias must remain supported.');
assert(isGrade11MathLegacyExerciseRoute('2-1', 'g11-mat-c03'), 'The legacy Exercise 2.1 alias must remain supported.');
assert(
  GRADE11_MATH_TEXTBOOK_EXERCISES.some((exercise) => exercise.title === 'Exercise 2.3' && exercise.chapterNumber === 2 && !exercise.dedicatedPage),
  'Exercise 2.3 must remain a mapped record-only exercise.',
);
assert(
  GRADE11_MATH_TEXTBOOK_EXERCISES.some((exercise) => exercise.title === 'Exercise 3.1' && exercise.chapterNumber === 3 && !exercise.dedicatedPage),
  'Exercise 3.1 must remain a mapped record-only exercise.',
);

for (const legacyId of ['g11-mat-c03', 'g11-mat-c06', 'g11-mat-c12', 'g11-mat-c14', 'g11-mat-c16']) {
  assert(GRADE11_MATH_LEGACY_CHAPTERS[legacyId]?.compatibility === 'landing', `${legacyId} must remain a split compatibility landing page.`);
}
for (const legacyId of ['g11-mat-c01', 'g11-mat-c02', 'g11-mat-c04', 'g11-mat-c05', 'g11-mat-c07', 'g11-mat-c08', 'g11-mat-c09', 'g11-mat-c10', 'g11-mat-c11', 'g11-mat-c13', 'g11-mat-c15', 'g11-mat-c17', 'g11-mat-c18']) {
  assert(GRADE11_MATH_LEGACY_CHAPTERS[legacyId]?.compatibility === 'redirect', `${legacyId} must have an unambiguous canonical redirect.`);
}

console.log('Grade 11 Mathematics canonical chapter and exercise mappings verified.');
