import { SolvedQuestion } from '../types';
import { GRADE11_ENGLISH_QUESTIONS_UNIT1 } from './grade11EnglishQuestionsUnit1';
import { GRADE11_ENGLISH_QUESTIONS_UNIT2 } from './grade11EnglishQuestionsUnit2';
import { GRADE11_ENGLISH_QUESTIONS_LANG_DEV } from './grade11EnglishQuestionsLangDev';
import { GRADE11_ENGLISH_QUESTIONS_LITERATURE } from './grade11EnglishQuestionsLiterature';

export { GRADE11_ENGLISH_QUESTIONS_UNIT1 } from './grade11EnglishQuestionsUnit1';
export { GRADE11_ENGLISH_QUESTIONS_UNIT2 } from './grade11EnglishQuestionsUnit2';
export { GRADE11_ENGLISH_QUESTIONS_LANG_DEV } from './grade11EnglishQuestionsLangDev';
export { GRADE11_ENGLISH_QUESTIONS_LITERATURE } from './grade11EnglishQuestionsLiterature';

/**
 * Grade 11 Compulsory English Complete Master Solved Questions Library
 */
export const GRADE11_ENGLISH_QUESTIONS: SolvedQuestion[] = [
  ...GRADE11_ENGLISH_QUESTIONS_UNIT1,
  ...GRADE11_ENGLISH_QUESTIONS_UNIT2,
  ...GRADE11_ENGLISH_QUESTIONS_LANG_DEV,
  ...GRADE11_ENGLISH_QUESTIONS_LITERATURE,
];
