import { SolvedQuestion } from '../types';
import { GRADE11_ENGLISH_QUESTIONS_UNIT1 } from './grade11EnglishQuestionsUnit1';
import { GRADE11_ENGLISH_QUESTIONS_UNIT2 } from './grade11EnglishQuestionsUnit2';
import { GRADE11_ENGLISH_QUESTIONS_UNIT3 } from './grade11EnglishQuestionsUnit3';
import { GRADE11_ENGLISH_QUESTIONS_UNIT4 } from './grade11EnglishQuestionsUnit4';
import { GRADE11_ENGLISH_QUESTIONS_UNIT5 } from './grade11EnglishQuestionsUnit5';

export { GRADE11_ENGLISH_QUESTIONS_UNIT1 } from './grade11EnglishQuestionsUnit1';
export { GRADE11_ENGLISH_QUESTIONS_UNIT2 } from './grade11EnglishQuestionsUnit2';
export { GRADE11_ENGLISH_QUESTIONS_UNIT3 } from './grade11EnglishQuestionsUnit3';
export { GRADE11_ENGLISH_QUESTIONS_UNIT4 } from './grade11EnglishQuestionsUnit4';
export { GRADE11_ENGLISH_QUESTIONS_UNIT5 } from './grade11EnglishQuestionsUnit5';

/**
 * Grade 11 Compulsory English (NEB Subject Code: 0031, CDC Code: Eng. 003)
 * Complete Question & Answer Ingestion conforming strictly to the Curriculum Development Centre (CDC)
 * Textbook and Specification Grid.
 *
 * Fully separated by Unit -> Lesson -> Section -> Exercise -> Question -> Answer:
 * - Unit 1: Education and Humanity -> Lesson 1: Education First (Malala Yousafzai)
 * - Unit 2: Communication -> Lesson 1: Freewriting (Peter Elbow)
 * - Unit 3: Sports -> Lesson 1: Euro 2020 (UEFA Euro Final Analysis)
 * - Unit 4: Technology -> Lesson 1: Hyperloop (Ultra-high-speed transit)
 * - Unit 5: Education -> Lesson 1: A Story of My Childhood (Dr. APJ Abdul Kalam)
 */
export const GRADE11_ENGLISH_QUESTIONS: SolvedQuestion[] = [
  ...GRADE11_ENGLISH_QUESTIONS_UNIT1,
  ...GRADE11_ENGLISH_QUESTIONS_UNIT2,
  ...GRADE11_ENGLISH_QUESTIONS_UNIT3,
  ...GRADE11_ENGLISH_QUESTIONS_UNIT4,
  ...GRADE11_ENGLISH_QUESTIONS_UNIT5,
];
