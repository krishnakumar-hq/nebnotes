/**
 * Grade 11 Compulsory English - Section I: Language Development (Units 15-20)
 *
 * Master aggregation of verified source-based questions and answers for Units 15-20.
 */

import { SolvedQuestion } from '../types';
import { GRADE11_ENGLISH_QUESTIONS_UNIT15 } from './grade11EnglishQuestionsUnit15';
import { GRADE11_ENGLISH_QUESTIONS_UNIT16 } from './grade11EnglishQuestionsUnit16';
import { GRADE11_ENGLISH_QUESTIONS_UNIT17 } from './grade11EnglishQuestionsUnit17';
import { GRADE11_ENGLISH_QUESTIONS_UNIT18 } from './grade11EnglishQuestionsUnit18';
import { GRADE11_ENGLISH_QUESTIONS_UNIT19 } from './grade11EnglishQuestionsUnit19';
import { GRADE11_ENGLISH_QUESTIONS_UNIT20 } from './grade11EnglishQuestionsUnit20';

export {
  GRADE11_ENGLISH_QUESTIONS_UNIT15,
  GRADE11_ENGLISH_QUESTIONS_UNIT16,
  GRADE11_ENGLISH_QUESTIONS_UNIT17,
  GRADE11_ENGLISH_QUESTIONS_UNIT18,
  GRADE11_ENGLISH_QUESTIONS_UNIT19,
  GRADE11_ENGLISH_QUESTIONS_UNIT20,
};

export const GRADE11_ENGLISH_QUESTIONS_LANG_DEV: SolvedQuestion[] = [
  ...GRADE11_ENGLISH_QUESTIONS_UNIT15,
  ...GRADE11_ENGLISH_QUESTIONS_UNIT16,
  ...GRADE11_ENGLISH_QUESTIONS_UNIT17,
  ...GRADE11_ENGLISH_QUESTIONS_UNIT18,
  ...GRADE11_ENGLISH_QUESTIONS_UNIT19,
  ...GRADE11_ENGLISH_QUESTIONS_UNIT20,
];
