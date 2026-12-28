'use client';


import React, { useMemo, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { MathRenderer } from '../../../components/MathRenderer';
import { QuizPlayer } from '../../../components/QuizPlayer';
import { BookmarkButton } from '../../../components/BookmarkButton';
import { Card3D, Card3DLayer } from '../../../components/3d/Card3D';
import { dataStore } from '../../../lib/dataStore';
import { useStaticContentVisibility } from '../../../lib/useStaticContentVisibility';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  FileText,
  HelpCircle,
  Share2,
  Sparkles,
  Tag,
} from 'lucide-react';

function QuestionDetailContent() {
  const params = useParams();
  const router = useRouter();
  const questionId = params?.questionId as string;
  const hiddenIds = useStaticContentVisibility();

  // Search in both SOLVED_QUESTIONS and IMPORTANT_QUESTIONS
  const question = useMemo(() => {
    if (!hiddenIds || hiddenIds.has(questionId)) return null;
    const solved = dataStore.getQuestionById(questionId);
    if (solved) {
      return {
        id: solved.id,
        chapterId: dataStore.getChapterForQuestion(solved)?.id || solved.chapterId,
        subjectId: solved.subjectId,
        exerciseNumber: solved.exerciseNumber,
        questionNumber: solved.questionNumber,
        type: solved.type,
        marks: solved.marks,
        questionText: solved.questionText,
        curriculumRef: solved.curriculumRef || (solved.pastExamYear ? `NEB ${solved.pastExamYear} Examination` : undefined),
        steps: solved.intermediateSteps || [],
        finalAnswer: solved.finalAnswer,
        sourceCategory: 'Textbook Exercise & Past Exam',
        sourceRecord: solved,
      };
    }

    const important = dataStore.getImportantQuestions().find((q) => q.id === questionId);
    if (important) {
      return {
        id: important.id,
        chapterId: dataStore.getChapterForImportantQuestion(important)?.id || important.chapterId,
        subjectId: important.subjectId,
        exerciseNumber: 'Past Exam',
        questionNumber: '1',
        type: important.category || 'Examination Question',
        marks: important.marks,
        questionText: important.questionText,
        curriculumRef: important.examFrequency || important.frequencyLabel || 'NEB Board Examination',
        steps: important.keyPointsNeededForFullMarks || [],
        finalAnswer: important.fullVerifiedAnswer || important.solutionSummary,
        sourceCategory: 'High-Frequency NEB Board Question',
        sourceRecord: undefined,
      };
    }
    return null;
  }, [questionId, hiddenIds]);

  const chapter = useMemo(() => {
    if (!question?.chapterId) return null;
    return dataStore.getChapterById(question.chapterId, question.subjectId);
  }, [question]);

  const subject = useMemo(() => {
    if (!chapter?.subjectId) return null;
    return dataStore.getSubjectById(chapter.subjectId);
  }, [chapter]);

  // Related questions from the same chapter
  const relatedQuestions = useMemo(() => {
    if (!question?.chapterId) return [];
    return dataStore
      .getQuestions({ chapterId: question.chapterId, subjectId: question.subjectId })
      .filter((q) => q.id !== questionId && hiddenIds && !hiddenIds.has(q.id))
      .slice(0, 4);
  }, [question, questionId, hiddenIds]);

  if (!question) {
    return (
      <div className="neb-page-shell neb-page-shell--compact min-h-screen text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#F5F5F7] text-[#6E6E73] flex items-center justify-center mx-auto">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-[#1D1D1F]">Question Not Found</h1>
        <p className="text-sm text-[#6E6E73] max-w-md mx-auto">
          The requested examination question could not be located in the current curriculum database.
        </p>
        <Link
          href="/subjects"
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-[#0071E3] text-white text-xs font-semibold hover:bg-[#0077ED] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse All Subjects</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <div className="neb-page-shell neb-page-shell--reading space-y-6">
        {/* Navigation Breadcrumb */}
        <Breadcrumb
          items={[
            ...(subject ? [{ label: `Grade ${subject.grade} Subjects`, href: `/grades/${subject.grade}` }] : []),
            ...(subject ? [{ label: subject.name, href: `/subjects/${subject.id}` }] : []),
            ...(chapter && subject
              ? [{ label: chapter.title, href: `/subjects/${subject.id}/chapters/${chapter.id}` }]
              : []),
            { label: `Question Details` },
          ]}
        />

        {/* Back Link */}
        {chapter && subject && (
          <Link
            href={`/subjects/${subject.id}/chapters/${chapter.id}`}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {chapter.title} Notes & Solutions</span>
          </Link>
        )}

        {/* Main 3D Question Card */}
        <Card3D maxTilt={3} depth={10} className="bg-white border border-[#E5E5EA] shadow-apple-card">
          <div className="p-6 sm:p-10 space-y-6">
            {/* Metadata Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-5">
              <div className="flex flex-wrap items-center gap-2">
                {subject && (
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20 uppercase tracking-wider">
                    Class {subject.grade} • {subject.name}
                  </span>
                )}
                {question.curriculumRef && (
                  <span className="inline-flex items-center space-x-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                    <Calendar className="w-3 h-3 text-[#86868B]" />
                    <span>{question.curriculumRef}</span>
                  </span>
                )}
                {question.marks && (
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                    {question.marks} Marks
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <BookmarkButton
                  resourceId={question.id}
                  resourceType="solutions"
                  title={question.questionText.slice(0, 50)}
                  subjectId={subject?.id || ''}
                />
              </div>
            </div>

            {question.type !== 'mcq' && (
              <>
                <div className="space-y-3">
                  <span className="text-xs font-bold text-[#86868B] uppercase tracking-wider block">
                    Question Prompt
                  </span>
                  <div className="text-xl sm:text-2xl font-bold text-[#1D1D1F] leading-snug">
                    <MathRenderer content={question.questionText} />
                  </div>
                </div>
                {question.steps && question.steps.length > 0 && (
                  <div className="space-y-4 pt-2">
                    <span className="text-xs font-bold text-[#0071E3] uppercase tracking-wider block flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Structured Derivation &amp; Solution Steps</span>
                    </span>
                    <div className="space-y-3">
                      {question.steps.map((step, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] space-y-1.5">
                          <span className="text-[11px] font-bold text-[#6E6E73] uppercase tracking-wider">Step {idx + 1}</span>
                          <div className="text-[15px] text-[#1D1D1F] leading-relaxed"><MathRenderer content={step} /></div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="pt-2">
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0071E3]/5 border border-[#0071E3]/20 space-y-2">
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-[#0071E3] uppercase tracking-wider">
                      <CheckCircle2 className="w-4 h-4 text-[#0071E3]" />
                      <span>Complete Answer / Final Result</span>
                    </div>
                    <div className="text-[16px] sm:text-[17px] text-[#1D1D1F] leading-relaxed">
                      <MathRenderer content={question.finalAnswer} />
                    </div>
                  </div>
                </div>
              </>
            )}

            {question.type === 'mcq' &&
            question.sourceRecord?.options?.length &&
            question.sourceRecord.correctOptionKey ? (
              <QuizPlayer
                questions={[question.sourceRecord]}
                quizTitle="Question Practice"
                assessmentId={`question-detail:${question.id}`}
              />
            ) : question.type === 'mcq' ? (
              <section className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
                <div className="space-y-2">
                  <span className="block text-xs font-bold uppercase tracking-wider text-amber-800">Question Prompt</span>
                  <div className="text-base font-semibold leading-relaxed">
                    <MathRenderer content={question.questionText} />
                  </div>
                </div>
                {question.sourceRecord?.options && question.sourceRecord.options.length > 0 && (
                  <ul aria-label="Answer choices" className="space-y-2">
                    {question.sourceRecord.options.map((option) => (
                      <li key={option.key} className="rounded-lg border border-amber-200 bg-white/70 p-3 text-sm">
                        <MathRenderer content={`${option.key}. ${option.text}`} />
                      </li>
                    ))}
                  </ul>
                )}
                <p role="status" className="border-t border-amber-200 pt-3 text-sm">
                  The answer key is hidden because gradeable options are not available for this question. It is not included in scored practice.
                </p>
              </section>
            ) : null}
          </div>
        </Card3D>

        {/* Related Questions From Same Chapter */}
        {relatedQuestions.length > 0 && (
          <div className="space-y-4 pt-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#1D1D1F]">
                More Solved Questions from This Unit
              </h2>
              {chapter && subject && (
                <Link
                  href={`/subjects/${subject.id}/chapters/${chapter.id}`}
                  className="text-xs font-semibold text-[#0071E3] hover:underline"
                >
                  View All ({dataStore.getQuestions({ chapterId: chapter.id }).length})
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedQuestions.map((rel) => (
                <Card3D
                  key={rel.id}
                  maxTilt={5}
                  depth={8}
                  className="bg-white border border-[#E5E5EA] hover:border-[#D2D2D7]"
                >
                  <Link
                    href={`/questions/${rel.id}`}
                    className="p-4 sm:p-5 flex flex-col justify-between h-full space-y-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[#86868B]">
                        <span>Ex {rel.exerciseNumber} • Q{rel.questionNumber}</span>
                        {rel.marks && <span>{rel.marks} Marks</span>}
                      </div>
                      <p className="text-sm font-bold text-[#1D1D1F] line-clamp-2 leading-snug">
                        {rel.questionText}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#E5E5EA] flex items-center justify-between text-xs font-semibold text-[#0071E3]">
                      <span>View Solution</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </Card3D>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function QuestionDetailPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto py-24 text-center text-xs text-gray-400">Loading examination question...</div>}>
      <QuestionDetailContent />
    </Suspense>
  );
}
