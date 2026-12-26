'use client';

import { useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from './Breadcrumb';
import { MathRenderer } from './MathRenderer';
import { dataStore } from '../lib/dataStore';
import { useStaticContentVisibility } from '../lib/useStaticContentVisibility';
import {
  getGrade11MathExerciseHref,
  getGrade11MathTextbookChapterIdForExerciseId,
  isGrade11MathLegacyExerciseRoute,
} from '../../shared/data/grade11MathTextbookStructure';
import { Grade11MathExerciseNavigation } from './Grade11MathExerciseNavigation';

type FunctionsExerciseId = '2-1' | '2-2';

interface Grade11MathTextbookExercisePageProps {
  exerciseId: FunctionsExerciseId;
}

const exerciseDetails: Record<FunctionsExerciseId, { number: string; title: string }> = {
  '2-1': { number: '2.1', title: 'Exercise 2.1' },
  '2-2': { number: '2.2', title: 'Exercise 2.2' },
};

export function Grade11MathTextbookExercisePage({
  exerciseId,
}: Grade11MathTextbookExercisePageProps) {
  const hiddenIds = useStaticContentVisibility();
  const params = useParams<{ subjectId: string; chapterId: string }>();
  const router = useRouter();
  const exercise = exerciseDetails[exerciseId];
  const canonicalChapterId = getGrade11MathTextbookChapterIdForExerciseId(exerciseId);
  const canonicalExerciseUrl = getGrade11MathExerciseHref(exerciseId);
  const chapterUrl = canonicalChapterId
    ? `/subjects/g11-sci-math/chapters/${canonicalChapterId}`
    : '/subjects/g11-sci-math';
  const isLegacyRoute = isGrade11MathLegacyExerciseRoute(exerciseId, params.chapterId);
  const unverifiedQuestionCount = useMemo(
    () => dataStore.getQuestions({ subjectId: 'g11-sci-math', exercise: exercise.number })
      .filter((question) => question.status === 'needs_review').length,
    [exercise.number],
  );
  const questions = useMemo(
    () => dataStore.getQuestions({
      subjectId: 'g11-sci-math',
      chapterId: canonicalChapterId,
      exercise: exercise.number,
    })
      .filter((question) => hiddenIds && !hiddenIds.has(question.id))
      .filter((question) => question.exerciseNumber === exercise.number)
      .filter((question) => question.status === 'verified')
      .sort((left, right) => Number(left.questionNumber) - Number(right.questionNumber)),
    [canonicalChapterId, exercise.number, hiddenIds],
  );
  const isValidRoute = params.subjectId === 'g11-sci-math'
    && Boolean(canonicalChapterId && canonicalExerciseUrl)
    && (params.chapterId === canonicalChapterId || isLegacyRoute);

  useEffect(() => {
    if (isLegacyRoute && canonicalExerciseUrl) router.replace(canonicalExerciseUrl);
  }, [canonicalExerciseUrl, isLegacyRoute, router]);

  if (!isValidRoute) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] px-4 py-20">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#E5E5EA] bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-[#1D1D1F]">Exercise not found</h1>
          <p className="mt-3 text-sm text-[#6E6E73]">This exercise page is for Grade 11 Science Mathematics, Chapter 2 only.</p>
          <Link href={chapterUrl} className="mt-5 inline-block font-semibold text-[#0071E3]">Back to Functions</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-7 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <Breadcrumb items={[
          { label: 'Grade 11 Subjects', href: '/grades/11' },
          { label: 'Mathematics', href: '/subjects/g11-sci-math' },
          { label: 'Functions', href: chapterUrl },
          { label: exercise.title },
        ]} />

        <header className="rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-apple-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">Grade 11 • Science Mathematics • Chapter 2</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">Functions</h1>
          <h2 className="mt-2 text-xl font-semibold text-[#424245]">{exercise.title}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-[#6E6E73]">
            Only textbook questions with independently confirmed source mappings are shown as verified.
          </p>
          <Link href={chapterUrl} className="mt-5 inline-flex items-center rounded-full border border-[#E5E5EA] bg-white px-4 py-2 text-sm font-semibold text-[#0071E3] hover:bg-[#F5F5F7]">
            Back to Functions
          </Link>
        </header>

        <Grade11MathExerciseNavigation chapterNumber={2} currentExerciseId={exerciseId} />

        {questions.length > 0 ? (
          <nav aria-label="Exercise questions" className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
            <h2 className="font-bold text-[#1D1D1F]">In this exercise</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {questions.map((question) => (
                <a
                  key={question.id}
                  href={`#question-${question.id}`}
                  className="rounded-full border border-[#E5E5EA] px-3 py-1.5 text-sm font-medium text-[#0071E3] hover:bg-[#F5F5F7]"
                >
                  Question {question.questionNumber}{question.subQuestionNumber ? ` ${question.subQuestionNumber}` : ''}
                </a>
              ))}
            </div>
          </nav>
        ) : (
          <section className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
            <h2 className="font-bold">Source verification pending</h2>
            <p className="mt-1">
              No independently verified textbook questions are available for {exercise.title}. {unverifiedQuestionCount > 0
                ? `${unverifiedQuestionCount} stored record${unverifiedQuestionCount === 1 ? '' : 's'} labeled for this exercise remain hidden pending source review. `
                : ''}The project has no textbook pages to confirm question numbers, wording, chapter assignment, or solutions; its cited CDC solution-manual PDF could not be retrieved during this audit.
            </p>
          </section>
        )}

        <div className="space-y-5">
          {questions.map((question) => (
            <article
              id={`question-${question.id}`}
              key={question.id}
              className="scroll-mt-24 space-y-4 rounded-3xl border border-[#E5E5EA] bg-white p-5 shadow-apple-sm sm:p-7"
            >
              <header className="border-b border-[#E5E5EA] pb-4">
                <h2 className="text-xl font-bold text-[#1D1D1F]">
                  Question {question.questionNumber}{question.subQuestionNumber ? ` ${question.subQuestionNumber}` : ''}
                </h2>
                <p className="mt-1 text-xs text-[#86868B]">{question.curriculumRef}</p>
                <div className="mt-3 text-[16px] leading-7 text-[#424245]">
                  <MathRenderer content={question.questionText} />
                </div>
              </header>

              <section aria-label={`Solution to Question ${question.questionNumber}`} className="space-y-4">
                <h3 className="font-bold text-[#1D1D1F]">Detailed solution</h3>
                {question.intermediateSteps.length > 0 && (
                  <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-[#424245]">
                    {question.intermediateSteps.map((step, index) => (
                      <li key={`${question.id}-step-${index}`}>
                        <MathRenderer content={step} />
                      </li>
                    ))}
                  </ol>
                )}
                <div className="rounded-xl bg-[#F5F5F7] p-4 text-sm leading-7 text-[#1D1D1F]">
                  <strong>Answer: </strong>
                  <MathRenderer content={question.finalAnswer} />
                </div>
              </section>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
