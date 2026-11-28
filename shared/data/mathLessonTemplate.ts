// Reusable Template for Future NEB Grade 11 & 12 Mathematics Lessons
// See docs/MATHEMATICS_CONTENT_STANDARD.md for mandatory authoring rules.

import type { SolvedQuestion } from '../types';

export interface MathTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface MathSolutionStep {
  id: string;
  heading: string;
  explanation?: string;
  equations?: string[];
  table?: MathTable;
  figure?: string;
}

export interface MathWorkedSolution {
  steps: MathSolutionStep[];
  finalAnswer: string;
  conclusion: string;
}

export interface MathLessonQuestionTemplate {
  id: string;
  exerciseNumber: string;
  questionNumber: string;
  subQuestionNumber?: string;
  title: string;
  prompt: string;
  method: string;
  relevantFormula?: string;
  solution: MathWorkedSolution;
  difficulty: 'easy' | 'medium' | 'hard';
}

export function toSolvedQuestion(
  q: MathLessonQuestionTemplate,
  chapterId: string,
  subjectId = 'g11-sci-math',
): SolvedQuestion {
  return {
    id: q.id,
    chapterId,
    subjectId,
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: q.prompt,
    topicTitle: q.title,
    marks: 4,
    difficulty: q.difficulty,
    exerciseNumber: q.exerciseNumber,
    exerciseId: q.exerciseNumber,
    curriculumRef: `Grade 11 Mathematics, Exercise ${q.exerciseNumber}, Question ${q.questionNumber}${q.subQuestionNumber || ''}`,
    questionNumber: `${q.questionNumber}${q.subQuestionNumber || ''}`,
    isModelQuestion: false,
    givenData: [q.prompt],
    toCalculateOrProve: q.title,
    relevantFormula: q.relevantFormula,
    intermediateSteps: q.solution.steps.map((s) => {
      const parts = [s.heading];
      if (s.explanation) parts.push(s.explanation);
      if (s.equations) parts.push(...s.equations.map((eq) => (eq.startsWith('$$') ? eq : `$$\n${eq}\n$$`)));
      return parts.join('\n');
    }),
    finalAnswer: q.solution.finalAnswer,
    conclusionOrNote: q.solution.conclusion,
    status: 'verified',
    sourceReferences: [],
  };
}
