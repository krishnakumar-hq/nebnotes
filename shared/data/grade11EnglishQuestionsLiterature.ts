/**
 * Grade 11 Compulsory English - Section II: Literature (20 Chapters)
 *
 * Master aggregation of verified source-based questions and answers for all 20 literature selections:
 * - 7 Short Stories
 * - 5 Poems
 * - 5 Essays
 * - 3 One-Act Plays
 *
 * Synthesized from CDC Curriculum, NEB Ko Guide, and NEB Plus2 Notes.
 */

import { SolvedQuestion } from '../types';
import { GRADE11_ENGLISH_QUESTIONS_SHORT_STORIES } from './grade11EnglishQuestionsLitShortStories';
import { GRADE11_ENGLISH_QUESTIONS_POEMS } from './grade11EnglishQuestionsLitPoems';
import { GRADE11_ENGLISH_QUESTIONS_ESSAYS_PLAYS } from './grade11EnglishQuestionsLitEssaysPlays';

export {
  GRADE11_ENGLISH_QUESTIONS_SHORT_STORIES,
  GRADE11_ENGLISH_QUESTIONS_POEMS,
  GRADE11_ENGLISH_QUESTIONS_ESSAYS_PLAYS,
};

export const GRADE11_ENGLISH_QUESTIONS_LITERATURE: SolvedQuestion[] = [
  ...GRADE11_ENGLISH_QUESTIONS_SHORT_STORIES,
  ...GRADE11_ENGLISH_QUESTIONS_POEMS,
  ...GRADE11_ENGLISH_QUESTIONS_ESSAYS_PLAYS,
];
