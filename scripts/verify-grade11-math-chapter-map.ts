import * as fs from 'fs';
import * as path from 'path';
import {
  GRADE11_MATH_LEGACY_CHAPTERS,
  GRADE11_MATH_TEXTBOOK_CHAPTERS,
  GRADE11_MATH_TEXTBOOK_EXERCISES,
  CHAPTERS,
  SOLVED_QUESTIONS,
  getGrade11MathExerciseHref,
  getGrade11MathTextbookChapterForExercise,
  getGrade11MathTextbookChapterForRecord,
  getGrade11MathTextbookChapterId,
  isGrade11MathLegacyExerciseRoute,
} from '../shared';
import { dataStore } from '../web/lib/dataStore';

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
const unverifiedMathRecordIds = new Set([
  'q-g11-mat-ex2_3-q02',
  'q-g11-mat-ex3_1-q01',
  'q-g11-mat-ex3_1-q02',
  'q-g11-mat-ex3_1-q03',
]);
assert(
  mathQuestions.every((question) => unverifiedMathRecordIds.has(question.id) || Boolean(getGrade11MathTextbookChapterForRecord(question))),
  'Every verified Mathematics question record must map to a canonical chapter.',
);
assert(
  mathQuestions.filter((question) => unverifiedMathRecordIds.has(question.id)).every((question) => !getGrade11MathTextbookChapterForRecord(question)),
  'Unverified Exercise 2.3 and 3.1 records must remain unmapped in the canonical registry.',
);

const expectedExerciseChapters: Record<string, number> = {
  '1.1': 1,
  '1.2': 1,
  '1.3': 1,
  '2.1': 2,
  '2.2': 2,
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
assert(
  getGrade11MathTextbookChapterForExercise('g11-mat-c03', '2.3') === undefined,
  'Exercise 2.3 from the mixed legacy chapter must not be assigned to Functions without verified mapping.',
);
assert(
  getGrade11MathTextbookChapterForExercise('g11-mat-c03', '3.1') === undefined,
  'Exercise 3.1 must not be assigned to Curve Sketching until its content is verified.',
);
for (const exerciseId of ['1-1', '1-2', '1-3', '2-1', '2-2']) {
  assert(Boolean(getGrade11MathExerciseHref(exerciseId)?.includes('/g11-mat-text-c')), `${exerciseId} must have a canonical exercise URL.`);
}
assert(isGrade11MathLegacyExerciseRoute('1-3', 'g11-mat-c02'), 'The legacy Exercise 1.3 alias must remain supported.');
assert(isGrade11MathLegacyExerciseRoute('2-1', 'g11-mat-c03'), 'The legacy Exercise 2.1 alias must remain supported.');
assert(
  !GRADE11_MATH_TEXTBOOK_EXERCISES.some((exercise) => ['2-3', '3-1'].includes(exercise.exerciseId)),
  'Unverified Exercises 2.3 and 3.1 must not appear in the canonical exercise registry.',
);
assert(
  GRADE11_MATH_TEXTBOOK_EXERCISES.filter((exercise) => exercise.chapterNumber === 1).map((exercise) => exercise.exerciseId).join(',') === '1-1,1-2,1-3',
  'Chapter 1 exercise navigation must list Exercises 1.1, 1.2, and 1.3 in order.',
);

for (const legacyId of ['g11-mat-c03', 'g11-mat-c06', 'g11-mat-c12', 'g11-mat-c14', 'g11-mat-c16']) {
  assert(GRADE11_MATH_LEGACY_CHAPTERS[legacyId]?.compatibility === 'landing', `${legacyId} must remain a split compatibility landing page.`);
}
for (const legacyId of ['g11-mat-c01', 'g11-mat-c02', 'g11-mat-c04', 'g11-mat-c05', 'g11-mat-c07', 'g11-mat-c08', 'g11-mat-c09', 'g11-mat-c10', 'g11-mat-c11', 'g11-mat-c13', 'g11-mat-c15', 'g11-mat-c17', 'g11-mat-c18']) {
  assert(GRADE11_MATH_LEGACY_CHAPTERS[legacyId]?.compatibility === 'redirect', `${legacyId} must have an unambiguous canonical redirect.`);
}

const chapter1Id = getGrade11MathTextbookChapterId(1);
const chapter2Id = getGrade11MathTextbookChapterId(2);
const chapter3Id = getGrade11MathTextbookChapterId(3);
const expectedFunctionsRecordIds = [
  'q-g11-mat-ex2_1-q01',
  'q-g11-mat-ex2_1-q03',
  'q-g11-mat-ex2_1-q04',
  'q-g11-mat-ex2_2-q01',
  'q-g11-mat-ex2_2-q03',
  'q-g11-mat-ex2_2-q04',
].sort();
const functionsQuestions = dataStore.getQuestions({ subjectId: 'g11-sci-math', chapterId: chapter2Id });
assert(
  functionsQuestions.map((question) => question.id).sort().join(',') === expectedFunctionsRecordIds.join(','),
  'Functions must list only the six records explicitly labeled for Exercises 2.1 and 2.2.',
);
assert(
  functionsQuestions.every((question) => question.exerciseNumber === question.exerciseId.replace('ex', '').replace('_', '.')),
  'Functions exercise IDs and displayed exercise numbers must match.',
);
assert(
  functionsQuestions.every((question) => (
    question.curriculumRef?.includes(`Exercise ${question.exerciseNumber}, Question ${question.questionNumber}`)
      && Boolean(question.questionText)
      && Boolean(question.finalAnswer)
      && question.intermediateSteps.length > 0
  )),
  'Each displayed Functions question must include matching source exercise/question labels and its own solution.',
);
assert(
  functionsQuestions.every((question) => getGrade11MathTextbookChapterForRecord(question) === chapter2Id),
  'Every displayed Functions record must resolve to the canonical Functions chapter.',
);
assert(
  !dataStore.getQuestions({ subjectId: 'g11-sci-math', chapterId: chapter2Id }).some((question) => question.exerciseNumber === '2.3'),
  'Unverified Exercise 2.3 must not appear in the Functions chapter listing.',
);
assert(
  dataStore.getQuestionById('q-g11-mat-ex2_3-q02')?.exerciseNumber === '2.3',
  'The excluded Exercise 2.3 source record must remain intact and retrievable by its original ID.',
);
assert(
  dataStore.getQuestions({ subjectId: 'g11-sci-math', chapterId: chapter3Id }).length === 0,
  'Curve Sketching must not display unverified Exercise 3.1 records.',
);
assert(
  dataStore.getQuestions({ subjectId: 'g11-sci-math', chapterId: chapter1Id }).every((question) => ['1.1', '1.2', '1.3'].includes(question.exerciseNumber || '')),
  'Chapter 1 source records must remain limited to Exercises 1.1, 1.2, and 1.3.',
);

const chapterPagePath = path.join(__dirname, '../web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx');
const chapterPage = fs.readFileSync(chapterPagePath, 'utf8');
assert(chapterPage.includes("getGrade11MathExerciseHref('1-1')"), 'Opening canonical Chapter 1 resolves the Exercise 1.1 default route.');
assert(chapterPage.includes('router.replace(defaultMathExerciseHref)'), 'Canonical Chapter 1 opens Exercise 1.1 by default.');
assert(chapterPage.includes("searchParams.get('overview') === '1'"), 'The Chapter 1 overview remains directly accessible for back navigation.');
assert(chapterPage.includes('!isGrade11MathChapter1 && ('), 'Chapter 1 does not display the editorial-preparation banner.');
assert(chapterPage.includes('Curve Sketching content in editorial preparation'), 'Unverified Curve Sketching content shows a dedicated preparation notice.');

const exerciseNavigation = fs.readFileSync(path.join(__dirname, '../web/components/Grade11MathExerciseNavigation.tsx'), 'utf8');
assert(exerciseNavigation.includes('aria-label="Chapter exercises"'), 'Chapter 1 exercise navigation has an accessible label.');
assert(exerciseNavigation.includes('aria-current={isCurrentExercise ? \'page\' : undefined}'), 'The active Chapter 1 exercise is visually and accessibly selected.');
for (const exerciseId of ['1-1', '1-2', '1-3']) {
  const exercisePagePath = path.join(__dirname, `../web/app/subjects/[subjectId]/chapters/[chapterId]/exercises/${exerciseId}/page.tsx`);
  const exercisePage = fs.readFileSync(exercisePagePath, 'utf8');
  assert(exercisePage.includes(`Grade11MathExerciseNavigation chapterNumber={1} currentExerciseId="${exerciseId}"`), `Exercise ${exerciseId.replace('-', '.')} displays the chapter exercise navigation.`);
  assert(exercisePage.includes('exerciseQuestions.map'), `Exercise ${exerciseId.replace('-', '.')} renders its own question data.`);
  assert(exercisePage.includes(`Exercise ${exerciseId.replace('-', '.')}`), `Exercise ${exerciseId.replace('-', '.')} identifies its own title in the page content.`);
  assert(Boolean(getGrade11MathExerciseHref(exerciseId)), `Exercise ${exerciseId.replace('-', '.')} has a direct canonical URL for refresh and sharing.`);
}
const functionsExercisePage = fs.readFileSync(path.join(__dirname, '../web/components/Grade11MathTextbookExercisePage.tsx'), 'utf8');
assert(functionsExercisePage.includes("dataStore.getQuestions({"), 'Functions exercise routes load the existing question-and-solution records.');
assert(functionsExercisePage.includes("exercise: exercise.number"), 'Functions exercise routes query the exact exercise number.');
assert(functionsExercisePage.includes('question.exerciseNumber === exercise.number'), 'Functions exercise routes exclude records from other exercises.');
assert(functionsExercisePage.includes('question.intermediateSteps.map'), 'Functions exercise solutions render from each matching question record.');
for (const exerciseId of ['2-1', '2-2']) {
  const exercisePagePath = path.join(__dirname, `../web/app/subjects/[subjectId]/chapters/[chapterId]/exercises/${exerciseId}/page.tsx`);
  const exercisePage = fs.readFileSync(exercisePagePath, 'utf8');
  assert(exercisePage.includes(`exerciseId="${exerciseId}"`), `Functions route ${exerciseId} selects only its matching verified exercise data.`);
  assert(Boolean(getGrade11MathExerciseHref(exerciseId)), `Functions Exercise ${exerciseId.replace('-', '.')} has a direct canonical URL.`);
}

console.log('Grade 11 Mathematics canonical chapter and exercise mappings verified.');
