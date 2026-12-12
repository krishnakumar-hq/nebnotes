import { SolvedQuestion } from '../types';
import { GRADE12_SCIENCE_QUESTIONS } from './grade12ScienceQuestions';
import { GRADE12_MANAGEMENT_QUESTIONS } from './grade12ManagementQuestions';
import { SEE_GRADE10_QUESTIONS } from './seeGrade10Questions';
import { GRADE11_SCIENCE_QUESTIONS } from './grade11ScienceQuestions';
import { GRADE11_ENGLISH_QUESTIONS } from './grade11EnglishQuestions';
import { GRADE12_ENGLISH_QUESTIONS } from './grade12EnglishQuestions';
import { GRADE11_MANAGEMENT_QUESTIONS } from './grade11ManagementQuestions';
import { BASIC_SECONDARY_QUESTIONS } from './basicSecondaryQuestions';
import { GRADE11_NEPALI_QUESTIONS } from './grade11NepaliQuestions';
import { GRADE12_NEPALI_QUESTIONS_LESSON1 } from './grade12NepaliQuestionsLesson1';

import { CORE_SOLVED_QUESTIONS } from './coreSolvedQuestions';

export { GRADE12_SCIENCE_QUESTIONS } from './grade12ScienceQuestions';
export { GRADE12_MANAGEMENT_QUESTIONS } from './grade12ManagementQuestions';
export { SEE_GRADE10_QUESTIONS } from './seeGrade10Questions';
export { GRADE11_SCIENCE_QUESTIONS } from './grade11ScienceQuestions';
export { GRADE11_ENGLISH_QUESTIONS } from './grade11EnglishQuestions';
export { GRADE12_ENGLISH_QUESTIONS } from './grade12EnglishQuestions';
export { GRADE11_MANAGEMENT_QUESTIONS } from './grade11ManagementQuestions';
export { BASIC_SECONDARY_QUESTIONS } from './basicSecondaryQuestions';
export { GRADE11_NEPALI_QUESTIONS } from './grade11NepaliQuestions';
export { GRADE12_NEPALI_QUESTIONS_LESSON1 } from './grade12NepaliQuestionsLesson1';

export { CORE_SOLVED_QUESTIONS } from './coreSolvedQuestions';

import { EDITOR_SCHOOL_QUESTIONS } from './editorGeneratedSchoolQuestions';
import { EDITOR_STUDIO_SCHOOL_QUESTIONS } from './editorGeneratedStudioSchoolQuestions';
import { EDITOR_STUDIO_SCHOOL_QUESTIONS } from './editorGeneratedStudioSchoolQuestions';

export const SOLVED_QUESTIONS: SolvedQuestion[] = [
  ...GRADE12_SCIENCE_QUESTIONS,
  ...GRADE12_MANAGEMENT_QUESTIONS,
  ...SEE_GRADE10_QUESTIONS,
  ...GRADE11_SCIENCE_QUESTIONS,
  ...GRADE11_ENGLISH_QUESTIONS,
  ...GRADE12_ENGLISH_QUESTIONS,
  ...GRADE11_NEPALI_QUESTIONS,
  ...GRADE12_NEPALI_QUESTIONS_LESSON1,
  ...GRADE11_MANAGEMENT_QUESTIONS,
  ...BASIC_SECONDARY_QUESTIONS,
  ...CORE_SOLVED_QUESTIONS,
  ...EDITOR_SCHOOL_QUESTIONS,
  ...EDITOR_STUDIO_SCHOOL_QUESTIONS,
  ...EDITOR_SCHOOL_QUESTIONS,
  ...EDITOR_STUDIO_SCHOOL_QUESTIONS,
];
