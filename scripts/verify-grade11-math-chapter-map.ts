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
assert(mathQuestions.length === 595, `Expected all 595 Mathematics question records present in source (including Lessons 1, 2, 3, 15, 17, 19, and 20); found ${mathQuestions.length}.`);
assert(new Set(mathQuestions.map((question) => question.id)).size === mathQuestions.length, 'Mathematics question IDs must remain unique.');
const unverifiedMathRecordIds = new Set([
  'q-g11-mat-ex2_1-q01',
  'q-g11-mat-ex2_1-q03',
  'q-g11-mat-ex2_1-q04',
  'q-g11-mat-ex2_2-q01',
  'q-g11-mat-ex2_2-q03',
  'q-g11-mat-ex2_2-q04',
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
  if (chapterNumber === 1) {
    assert(
      records.every((record) => record.status === 'verified'
        && getGrade11MathTextbookChapterForRecord(record) === getGrade11MathTextbookChapterId(chapterNumber)),
      `Verified Exercise ${exerciseNumber} records must map to canonical Chapter ${chapterNumber}.`,
    );
  } else {
    const verifiedRecords = records.filter((record) => !unverifiedMathRecordIds.has(record.id));
    const legacyUnverifiedRecords = records.filter((record) => unverifiedMathRecordIds.has(record.id));
    assert(
      verifiedRecords.length > 0 &&
        verifiedRecords.every((record) => record.status === 'verified'
          && getGrade11MathTextbookChapterForRecord(record) === getGrade11MathTextbookChapterId(chapterNumber)),
      `Verified Exercise ${exerciseNumber} records must map to canonical Chapter ${chapterNumber}.`,
    );
    assert(
      legacyUnverifiedRecords.every((record) => record.status === 'needs_review'
        && getGrade11MathTextbookChapterForRecord(record) === undefined),
      `Unconfirmed legacy Exercise ${exerciseNumber} records must remain stored but unmapped until source review.`,
    );
  }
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
const expectedFunctionsRecordIds = new Set([
  'q-g11-mat-ex2_1-q01',
  'q-g11-mat-ex2_1-q03',
  'q-g11-mat-ex2_1-q04',
  'q-g11-mat-ex2_2-q01',
  'q-g11-mat-ex2_2-q03',
  'q-g11-mat-ex2_2-q04',
]);
const functionsSourceRecords = mathQuestions.filter((question) => expectedFunctionsRecordIds.has(question.id));
assert(
  functionsSourceRecords.map((question) => question.id).sort().join(',') === [...expectedFunctionsRecordIds].sort().join(','),
  'All six existing Functions records must remain stored for source review.',
);
assert(
  functionsSourceRecords.every((question) => question.status === 'needs_review'
    && question.chapterId === 'g11-mat-c03'
    && Boolean(question.questionText)
    && Boolean(question.finalAnswer)
    && question.intermediateSteps.length > 0),
  'Functions records retain their original legacy chapter assignment and question/solution data while marked for review.',
);
assert(
  functionsSourceRecords.every((question) => (
    question.exerciseNumber === question.exerciseId?.replace('ex', '').replace('_', '.')
      && question.curriculumRef?.includes(`Exercise ${question.exerciseNumber}, Question ${question.questionNumber}`)
      && getGrade11MathTextbookChapterForRecord(question) === undefined
  )),
  'Functions exercise labels remain recorded but are not treated as source-confirmed chapter mappings.',
);
for (const exerciseNumber of ['2.1', '2.2']) {
  const pendingRecords = dataStore.getQuestions({ subjectId: 'g11-sci-math', exercise: exerciseNumber })
    .filter((question) => question.status === 'needs_review');
  assert(
    pendingRecords.length === 3,
    `Exercise ${exerciseNumber} retains its three source-unverified records outside verified chapter listings.`,
  );
}
const functionsQuestions = dataStore.getQuestions({ subjectId: 'g11-sci-math', chapterId: chapter2Id });
assert(
  functionsQuestions.length === 107,
  `Canonical Functions chapter (${chapter2Id}) must expose all 107 verified records (6 worked examples + 101 exercise subparts); found ${functionsQuestions.length}.`,
);
assert(
  functionsQuestions.some((question) => question.exerciseNumber === '2.3'),
  'Verified Exercise 2.3 must appear in the canonical Functions chapter listing.',
);
assert(
  functionsQuestions.every((question) => !unverifiedMathRecordIds.has(question.id)),
  'Legacy unverified Functions records must not appear in the canonical verified Functions chapter listing.',
);
assert(
  dataStore.getQuestionById('q-g11-mat-ex2_3-q02')?.status === 'needs_review'
    && dataStore.getQuestionById('q-g11-mat-ex2_3-q02')?.exerciseNumber === '2.3',
  'The excluded Exercise 2.3 source record must remain intact and retrievable by its original ID.',
);
const curveSketchingQuestions = dataStore.getQuestions({ subjectId: 'g11-sci-math', chapterId: chapter3Id });
assert(
  curveSketchingQuestions.length === 51,
  `Canonical Curve Sketching chapter (${chapter3Id}) must expose all 51 verified records (6 worked examples + 45 Exercise 3.1 subparts); found ${curveSketchingQuestions.length}.`,
);
assert(
  curveSketchingQuestions.every((question) => !unverifiedMathRecordIds.has(question.id)),
  'Legacy unverified Exercise 3.1 records must not appear in the canonical verified Curve Sketching listing.',
);
assert(
  mathQuestions
    .filter((question) => question.exerciseNumber === '3.1' && unverifiedMathRecordIds.has(question.id))
    .every((question) => question.status === 'needs_review'),
  'Legacy unverified Exercise 3.1 records remain stored as needs_review.',
);
assert(
  dataStore.getQuestions({ subjectId: 'g11-sci-math', chapterId: chapter1Id }).every((question) => ['1.1', '1.2', '1.3', 'Worked Examples'].includes(question.exerciseNumber || '')),
  'Chapter 1 source records must remain limited to Exercises 1.1, 1.2, 1.3, and Worked Examples.',
);

const chapterPagePath = path.join(__dirname, '../web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx');
const chapterPage = fs.readFileSync(chapterPagePath, 'utf8');

// Pair of Straight Lines: keep one current Python Studio source for students,
// but retain the previous static lesson and solution records for admin review.
const pairOfLinesChapterId = getGrade11MathTextbookChapterId(10);
const currentPairOfLinesNote = dataStore.getChapterNote(pairOfLinesChapterId, 'g11-sci-math');
const previousPairOfLinesNote = dataStore.getAllNotes().find((note) => note.id === 'note-g11-mat-c09');
const previousPairOfLinesQuestion = dataStore.getQuestionById('q-g11-mat-pair-01');
assert(currentPairOfLinesNote?.id === 'draft-d11683256dfb' && currentPairOfLinesNote.status === 'published',
  'The latest published Python Studio Pair of Straight Lines note is the student-facing source.');
assert(Boolean(previousPairOfLinesNote), 'The previous static Pair of Straight Lines note remains available in the admin/source library.');
assert(Boolean(previousPairOfLinesQuestion) && previousPairOfLinesQuestion?.chapterId === 'g11-mat-c09',
  'Previous Pair of Straight Lines solution records remain intact under their original legacy chapter ID.');
assert(chapterPage.includes('isCurrentPythonStudioPairLesson'), 'The student reader applies a dedicated source-selection rule only to Pair of Straight Lines.');
assert(chapterPage.includes('question.chapterId === chapterId'), 'Legacy question IDs are not mixed into the current student-facing Pair of Straight Lines page.');
assert(chapterPage.includes("question.status === 'published' || question.status === 'verified'"), 'Only published/verified canonical Python Studio questions are eligible for students.');
assert(chapterPage.includes("heading: 'Chapter Study Material'"), 'The single PDF attachment is not presented under a generic Introduction placeholder.');
assert(chapterPage.includes("activateSectionFromNavigation('notes')"), 'Returning to Chapter Notes updates the active section state through the navigation controller.');
assert(chapterPage.includes("activateSectionFromNavigation('questions')"), 'Opening question sections updates the active section state through the navigation controller.');
const sectionNavHandlerStart = chapterPage.indexOf('const activateSectionFromNavigation =');
const sectionNavHandlerEnd = chapterPage.indexOf('const [searchQuery', sectionNavHandlerStart);
const sectionNavHandler = chapterPage.slice(sectionNavHandlerStart, sectionNavHandlerEnd);
assert(
  sectionNavHandlerStart >= 0
    && sectionNavHandlerEnd > sectionNavHandlerStart
    && sectionNavHandler.includes('sectionNavigationOverrideRef.current = section')
    && sectionNavHandler.includes('setActiveLearningSection(section)')
    && sectionNavHandler.includes("scrollingElement.style.setProperty('scroll-behavior', 'auto', 'important')")
    && sectionNavHandler.includes('window.requestAnimationFrame(() =>')
    && sectionNavHandler.includes("scrollingElement.style.removeProperty('scroll-behavior')")
    && !sectionNavHandler.includes('event.preventDefault()')
    && !sectionNavHandler.includes('window.history.pushState')
    && !sectionNavHandler.includes('target.scrollIntoView')
    && chapterPage.includes('href="#section-lesson-text"')
    && chapterPage.includes('href="#section-questions"')
    && chapterPage.includes('href="#section-mcqs"')
    && chapterPage.includes("window.addEventListener('wheel', releaseNavigationOverride, { passive: true })")
    && chapterPage.includes("window.addEventListener('touchstart', releaseNavigationOverride, { passive: true })")
    && chapterPage.includes("window.addEventListener('scroll', handleReaderScroll, { passive: true })")
    && chapterPage.includes('sectionNavigationOverrideRef.current = null')
    && !chapterPage.includes('navigationReleaseTimer'),
  'Native section fragments update the active state, preserve immediate scrolling, and return control to the scroll spy after manual scrolling.',
);
assert(chapterPage.includes('data-active={activeLearningSection'), 'The active chapter navigation item is exposed as an explicit UI state.');

const darkThemeCss = fs.readFileSync(path.join(__dirname, '../web/app/globals.css'), 'utf8');
assert(darkThemeCss.includes('html[data-theme="dark"] .chapter-section-nav__item[data-active="true"]'),
  'Chapter section navigation has a high-contrast dark-mode active state.');
assert(darkThemeCss.includes('[class~="bg-white/70"]') && darkThemeCss.includes('[class~="bg-white/80"]'),
  'Common translucent white surfaces are converted to dark card surfaces.');
assert(darkThemeCss.includes('html[data-theme="dark"] .site-breadcrumb__current'),
  'Breadcrumb current-page text remains readable in dark mode.');
assert(darkThemeCss.includes('html[data-theme="dark"] .social-link--footer:hover'),
  'Social footer links do not acquire opaque white hover backgrounds in dark mode.');

const breadcrumbComponent = fs.readFileSync(path.join(__dirname, '../web/components/Breadcrumb.tsx'), 'utf8');
assert(breadcrumbComponent.includes('site-breadcrumb__separator'), 'Breadcrumb separators use the shared theme-aware class.');
const socialLinksComponent = fs.readFileSync(path.join(__dirname, '../web/components/SocialLinks.tsx'), 'utf8');
assert(socialLinksComponent.includes("accentBg: 'bg-transparent text-[#1877F2]'"), 'Facebook icon tiles have a transparent background.');
assert(socialLinksComponent.includes('social-link--footer'), 'Official footer social links use the transparent shared surface style.');
assert(chapterPage.includes("getGrade11MathExerciseHref('1-1')"), 'Opening canonical Chapter 1 resolves the Exercise 1.1 route.');
assert(/<MathChapter1Hub(?:\s+previewItem=\{previewItem\})?\s*\/>/.test(chapterPage), 'Canonical Chapter 1 renders MathChapter1Hub directly.');
assert(chapterPage.includes("searchParams.get('overview') === '1'"), 'The Chapter 1 overview remains directly accessible for back navigation.');
assert(chapterPage.includes('!isGrade11MathChapter1 && ('), 'Chapter 1 does not display the editorial-preparation banner.');
assert(chapterPage.includes('Curve Sketching content in editorial preparation'), 'Unverified Curve Sketching content shows a dedicated preparation notice.');
assert(chapterPage.includes('Functions source verification pending'), 'Functions chapter explains why unverified question records are withheld.');

const exerciseNavigation = fs.readFileSync(path.join(__dirname, '../web/components/Grade11MathExerciseNavigation.tsx'), 'utf8');
assert(exerciseNavigation.includes('aria-label="Chapter exercises"'), 'Chapter 1 exercise navigation has an accessible label.');
assert(exerciseNavigation.includes('aria-current={isCurrentExercise ? \'page\' : undefined}'), 'The active Chapter 1 exercise is visually and accessibly selected.');
const exercise11Page = fs.readFileSync(path.join(__dirname, '../web/app/subjects/[subjectId]/chapters/[chapterId]/exercises/1-1/page.tsx'), 'utf8');
assert(
  exercise11Page.includes('For rows TT, TF, FT, FF, the final values are T, T, T, F. Therefore, the expression is not a tautology.'),
  'Exercise 1.1 Question 10(a) must disclose the correct truth values and reject the false tautology claim.',
);
assert(exercise11Page.includes('<h2 className="font-bold">Source limitation</h2>'), 'Exercise 1.1 keeps the missing-MCQ limitation concise.');
assert(!exercise11Page.includes('<h2 className="font-bold">Source verification notes</h2>'), 'Detailed source-audit notes are not shown as a student-facing banner.');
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
assert(functionsExercisePage.includes("question.status === 'verified'"), 'Functions exercise routes show only source-verified questions.');
assert(functionsExercisePage.includes('Source verification pending'), 'Functions exercise routes explain when records are withheld for source review.');
assert(functionsExercisePage.includes('question.intermediateSteps.map'), 'Functions exercise solutions render from each matching question record.');
for (const exerciseId of ['2-1', '2-2']) {
  const exercisePagePath = path.join(__dirname, `../web/app/subjects/[subjectId]/chapters/[chapterId]/exercises/${exerciseId}/page.tsx`);
  const exercisePage = fs.readFileSync(exercisePagePath, 'utf8');
  assert(exercisePage.includes(`exerciseId="${exerciseId}"`), `Functions route ${exerciseId} selects only its matching verified exercise data.`);
  assert(Boolean(getGrade11MathExerciseHref(exerciseId)), `Functions Exercise ${exerciseId.replace('-', '.')} has a direct canonical URL.`);
}

console.log('Grade 11 Mathematics canonical chapter and exercise mappings verified.');
