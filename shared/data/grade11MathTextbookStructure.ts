import { Chapter, ResourceStatus } from '../types';

export const GRADE11_MATH_TEXTBOOK_CHAPTER_PREFIX = 'g11-mat-text-c';

export const getGrade11MathTextbookChapterId = (chapterNumber: number): string =>
  `${GRADE11_MATH_TEXTBOOK_CHAPTER_PREFIX}${String(chapterNumber).padStart(2, '0')}`;

const textbookUnits = [
  { unitNumber: 1, unitTitle: 'Algebra', chapterNumbers: [1, 2, 3, 4, 5, 6, 7] },
  { unitNumber: 2, unitTitle: 'Trigonometry', chapterNumbers: [8] },
  { unitNumber: 3, unitTitle: 'Analytic Geometry', chapterNumbers: [9, 10, 11] },
  { unitNumber: 4, unitTitle: 'Vectors', chapterNumbers: [12] },
  { unitNumber: 5, unitTitle: 'Statistics and Probability', chapterNumbers: [13, 14] },
  { unitNumber: 6, unitTitle: 'Calculus', chapterNumbers: [15, 16, 17, 18] },
  { unitNumber: 7, unitTitle: 'Computational Methods', chapterNumbers: [19, 20] },
] as const;

const chapterNames = [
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
] as const;

const alternativeMechanicsChapterNumbers = new Set([21, 22]);

const textbookUnitForChapter = (chapterNumber: number) =>
  textbookUnits.find((unit) => (unit.chapterNumbers as readonly number[]).includes(chapterNumber));

export const GRADE11_MATH_TEXTBOOK_CHAPTERS: Chapter[] = chapterNames.map((title, index) => {
  const number = index + 1;
  const unit = textbookUnitForChapter(number);
  return {
    id: getGrade11MathTextbookChapterId(number),
    subjectId: 'g11-sci-math',
    number,
    title,
    nepaliTitle: '',
    description: `${title}. The supplied textbook contents page identifies this as Chapter ${number}; detailed chapter content still requires verification against the printed chapter pages.`,
    topics: [],
    ...(unit ? {
      unitNumber: unit.unitNumber,
      unitTitle: unit.unitTitle,
      section: 'Textbook Units',
    } : {
      unitNumber: 8,
      unitTitle: 'Mechanics',
      section: 'Alternative Unit: Mechanics',
    }),
    estimatedStudyTimeMinutes: 0,
  };
});

export const GRADE11_MATH_TEXTBOOK_EXERCISES = [
  { chapterNumber: 1, exerciseId: '1-1', title: 'Exercise 1.1', dedicatedPage: true },
  { chapterNumber: 1, exerciseId: '1-2', title: 'Exercise 1.2', dedicatedPage: true },
  { chapterNumber: 1, exerciseId: '1-3', title: 'Exercise 1.3', dedicatedPage: true },
  { chapterNumber: 2, exerciseId: '2-1', title: 'Exercise 2.1', dedicatedPage: true },
  { chapterNumber: 2, exerciseId: '2-2', title: 'Exercise 2.2', dedicatedPage: true },
] as const;

const LEGACY_DEDICATED_EXERCISE_CHAPTER_IDS: Record<string, string[]> = {
  '1-1': ['g11-mat-c01'],
  '1-2': ['g11-mat-c01'],
  '1-3': ['g11-mat-c01', 'g11-mat-c02'],
  '2-1': ['g11-mat-c03'],
  '2-2': ['g11-mat-c03'],
};

export function getGrade11MathTextbookChapterIdForExerciseId(exerciseId: string): string | undefined {
  const exercise = GRADE11_MATH_TEXTBOOK_EXERCISES.find((entry) => entry.exerciseId === exerciseId && entry.dedicatedPage);
  return exercise ? getGrade11MathTextbookChapterId(exercise.chapterNumber) : undefined;
}

export function getGrade11MathExerciseHref(exerciseId: string): string | undefined {
  const chapterId = getGrade11MathTextbookChapterIdForExerciseId(exerciseId);
  return chapterId
    ? `/subjects/g11-sci-math/chapters/${chapterId}/exercises/${exerciseId}`
    : undefined;
}

export function isGrade11MathLegacyExerciseRoute(exerciseId: string, chapterId: string): boolean {
  return LEGACY_DEDICATED_EXERCISE_CHAPTER_IDS[exerciseId]?.includes(chapterId) ?? false;
}

export const GRADE11_MATH_LEGACY_CHAPTERS: Record<string, {
  canonicalChapterNumbers: number[];
  compatibility: 'redirect' | 'landing';
}> = {
  'g11-mat-c01': { canonicalChapterNumbers: [1], compatibility: 'redirect' },
  'g11-mat-c02': { canonicalChapterNumbers: [1], compatibility: 'redirect' },
  'g11-mat-c03': { canonicalChapterNumbers: [2, 3], compatibility: 'landing' },
  'g11-mat-c04': { canonicalChapterNumbers: [4], compatibility: 'redirect' },
  'g11-mat-c05': { canonicalChapterNumbers: [5], compatibility: 'redirect' },
  'g11-mat-c06': { canonicalChapterNumbers: [6, 7], compatibility: 'landing' },
  'g11-mat-c07': { canonicalChapterNumbers: [8], compatibility: 'redirect' },
  'g11-mat-c08': { canonicalChapterNumbers: [9], compatibility: 'redirect' },
  'g11-mat-c09': { canonicalChapterNumbers: [10], compatibility: 'redirect' },
  'g11-mat-c10': { canonicalChapterNumbers: [11], compatibility: 'redirect' },
  'g11-mat-c11': { canonicalChapterNumbers: [12], compatibility: 'redirect' },
  'g11-mat-c12': { canonicalChapterNumbers: [13, 14], compatibility: 'landing' },
  'g11-mat-c13': { canonicalChapterNumbers: [15], compatibility: 'redirect' },
  'g11-mat-c14': { canonicalChapterNumbers: [16, 17], compatibility: 'landing' },
  'g11-mat-c15': { canonicalChapterNumbers: [18], compatibility: 'redirect' },
  'g11-mat-c16': { canonicalChapterNumbers: [19, 20], compatibility: 'landing' },
  'g11-mat-c17': { canonicalChapterNumbers: [21], compatibility: 'redirect' },
  'g11-mat-c18': { canonicalChapterNumbers: [22], compatibility: 'redirect' },
};

const EXERCISE_CHAPTER_NUMBER_BY_LEGACY_CHAPTER: Record<string, (exerciseNumber: string) => number | undefined> = {
  'g11-mat-c01': () => 1,
  'g11-mat-c02': () => 1,
  // The legacy chapter mixed Functions and Curve Sketching records; only 2.1 and 2.2 are verified here.
  'g11-mat-c03': (exercise) => exercise === '2.1' || exercise === '2.2' ? 2 : undefined,
  'g11-mat-c04': () => 4,
  'g11-mat-c05': () => 5,
  'g11-mat-c06': (exercise) => exercise.startsWith('7.') ? 7 : 6,
  'g11-mat-c07': () => 8,
  'g11-mat-c08': () => 9,
  'g11-mat-c09': () => 10,
  'g11-mat-c10': () => 11,
  'g11-mat-c11': () => 12,
  'g11-mat-c12': (exercise) => exercise.startsWith('14.') ? 14 : 13,
  'g11-mat-c13': () => 15,
  'g11-mat-c14': (exercise) => exercise.startsWith('17.') ? 17 : 16,
  'g11-mat-c15': () => 18,
  'g11-mat-c16': (exercise) => exercise.startsWith('20.') ? 20 : 19,
  'g11-mat-c17': () => 21,
  'g11-mat-c18': () => 22,
};

export function getGrade11MathTextbookChapterForExercise(
  legacyChapterId: string,
  exerciseNumber?: string,
): string | undefined {
  const resolveChapterNumber = EXERCISE_CHAPTER_NUMBER_BY_LEGACY_CHAPTER[legacyChapterId];
  if (!resolveChapterNumber || !exerciseNumber) return undefined;
  const chapterNumber = resolveChapterNumber(exerciseNumber);
  return chapterNumber ? getGrade11MathTextbookChapterId(chapterNumber) : undefined;
}

export function getGrade11MathTextbookChapterForRecord(record: {
  chapterId?: string;
  id?: string;
  exerciseNumber?: string;
  sectionName?: string;
  curriculumRef?: string;
  status?: ResourceStatus;
}): string | undefined {
  if (record.status === 'needs_review') return undefined;
  const chapterId = record.chapterId;
  if (!chapterId) return undefined;
  if (chapterId.startsWith(GRADE11_MATH_TEXTBOOK_CHAPTER_PREFIX)) return chapterId;
  const exerciseNumber = getGrade11MathExerciseNumber(
    record.exerciseNumber || record.id || '',
    record.sectionName,
    record.curriculumRef,
  );
  const byExercise = getGrade11MathTextbookChapterForExercise(chapterId, exerciseNumber);
  if (byExercise) return byExercise;
  const legacyChapter = GRADE11_MATH_LEGACY_CHAPTERS[chapterId];
  return legacyChapter?.canonicalChapterNumbers.length === 1
    ? getGrade11MathTextbookChapterId(legacyChapter.canonicalChapterNumbers[0])
    : undefined;
}

export function getGrade11MathExerciseNumber(
  exerciseId: string,
  sectionName?: string,
  curriculumRef?: string,
): string | undefined {
  const dotted = exerciseId.match(/^(\d{1,2})\.(\d{1,2})$/);
  if (dotted) return `${Number(dotted[1])}.${Number(dotted[2])}`;
  const explicit = exerciseId.match(/(?:ex)?(\d{1,2})[_-](\d{1,2})/i);
  if (explicit) return `${Number(explicit[1])}.${Number(explicit[2])}`;
  return curriculumRef?.match(/Exercise\s+([\d.]+)/i)?.[1]
    ?? sectionName?.match(/Exercise\s+([\d.]+)/i)?.[1];
}
