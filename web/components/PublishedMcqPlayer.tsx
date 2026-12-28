'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Award, ArrowRight, LockKeyhole, Loader2 } from 'lucide-react';
import { SkeletonMcqQuestion } from './ui/states';
import { useAuth } from '../lib/authContext';
import { auth } from '../lib/firebase';
import { MathRenderer } from './MathRenderer';
import { AnimatedCheckmark, NumberOdometer } from './ui/motion/AnimatedPrimitives';

type ChapterOption = { id: string; title: string };
type PublicOption = { key: string; text: string };
type PublicMcq = {
  id: string;
  programme: 'school' | 'csit';
  grade?: string | null;
  stream?: string | null;
  subjectId?: string | null;
  chapterId?: string | null;
  topicTitle?: string | null;
  subtopicTitle?: string | null;
  questionText: string;
  options: PublicOption[];
  marks: number;
  difficulty: string;
};
type Feedback = {
  isCorrect: boolean;
  correctOption: string;
  correctOptionText: string;
  explanation: string;
  quizSummary?: Record<string, unknown> | null;
};

interface PublishedMcqPlayerProps {
  previewOnly?: boolean;
  previewQuestion?: { questionText: string; options: PublicOption[]; correctOption: string; explanation: string };
  programme?: 'school' | 'csit';
  grade?: string;
  stream?: string;
  subjectId?: string;
  courseId?: string;
  unitId?: string;
  unitNumber?: number;
  subjectTitle: string;
  chapters: ChapterOption[];
}

function makeId(prefix: string): string {
  const cryptoApi = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
  if (!cryptoApi || typeof cryptoApi.getRandomValues !== 'function') {
    throw new Error('Secure random generation is not available in this browser.');
  }

  const uuid = typeof cryptoApi.randomUUID === 'function'
    ? cryptoApi.randomUUID().replace(/-/g, '')
    : Array.from(
        cryptoApi.getRandomValues(new Uint8Array(16)),
        (byte) => byte.toString(16).padStart(2, '0')
      ).join('');

  return prefix + '_' + uuid;
}

export const PublishedMcqPlayer: React.FC<PublishedMcqPlayerProps> = ({
  previewOnly = false,
  previewQuestion,
  programme = 'school',
  grade = '',
  stream = '',
  subjectId,
  courseId,
  unitId,
  unitNumber,
  subjectTitle,
  chapters,
}) => {
  const { user } = useAuth();
  const userUid = user?.uid;
  const verifiedStudent = Boolean(user?.emailVerified);
  const [chapterId, setChapterId] = useState(chapters[0]?.id || '');
  const [items, setItems] = useState<PublicMcq[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [quizSummary, setQuizSummary] = useState<Record<string, unknown> | null>(null);
  const sessionIdRef = useRef<string>(makeId('sess'));
  const quizSessionIdRef = useRef<string>(makeId('quiz'));
  const quizStartRef = useRef<number>(Date.now());
  const questionStartRef = useRef<number>(Date.now());

  useEffect(() => {
    if (!chapters.some((chapter) => chapter.id === chapterId)) {
      setChapterId(chapters[0]?.id || '');
    }
  }, [chapters, chapterId]);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setLoadError('');
      setItems([]);
      setCurrentIndex(0);
      setSelectedOption(null);
      setFeedback(null);
      setSubmitError('');
      setScore(0);
      setCompleted(false);
      setQuizSummary(null);
      sessionIdRef.current = makeId('sess');
      quizSessionIdRef.current = makeId('quiz');
      quizStartRef.current = Date.now();
      questionStartRef.current = Date.now();

      if (previewOnly && previewQuestion) {
        setItems([{ id: 'local-preview', programme, questionText: previewQuestion.questionText,
          options: previewQuestion.options, marks: 1, difficulty: 'Preview' }]);
        setLoading(false);
        return;
      }

      if (programme === 'school' && (!subjectId || !chapterId)) {
        if (active) setLoading(false);
        return;
      }
      if (programme === 'csit' && (!courseId || !unitId)) {
        if (active) setLoading(false);
        return;
      }

      const params = programme === 'csit'
        ? new URLSearchParams({ programme, courseId: courseId || '', unitId: unitId || '' })
        : new URLSearchParams({ programme, subjectId: subjectId || '', chapterId, grade, stream });
      try {
        const isRestrictedCsitUnit = programme === 'csit' && (unitNumber ?? 0) >= 2;
        const headers: Record<string, string> = {};
        if (isRestrictedCsitUnit) {
          const currentUser = auth.currentUser;
          if (!currentUser || currentUser.uid !== userUid || !currentUser.emailVerified) {
            throw new Error('Sign in and verify your email to access MCQs for CSIT Unit 2 and onward.');
          }
          // Force-refresh to carry the current email_verified claim after a user clicks the mail link.
          headers.Authorization = 'Bearer ' + await currentUser.getIdToken(true);
        }
        const response = await fetch('/api/published-mcqs?' + params.toString(), {
          cache: 'no-store',
          ...(Object.keys(headers).length ? { headers } : {}),
        });
        const payload = await response.json() as { ok?: boolean; items?: PublicMcq[]; error?: string };
        if (!response.ok || !payload.ok) throw new Error(payload.error || 'Published questions could not be loaded.');
        if (active) setItems(Array.isArray(payload.items) ? payload.items : []);
      } catch (error) {
        if (active) setLoadError(error instanceof Error ? error.message : 'Published questions could not be loaded.');
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => { active = false; };
  }, [programme, subjectId, chapterId, grade, stream, courseId, unitId, unitNumber, userUid, verifiedStudent, previewOnly, previewQuestion]);

  const current = items[currentIndex];

  const submitAnswer = async (optionKey: string) => {
    if (!current || selectedOption || submitting) return;
    if (previewOnly) {
      if (!previewQuestion) return;
      const correctOption = previewQuestion.correctOption;
      const isCorrect = optionKey === correctOption;
      setSelectedOption(optionKey);
      setFeedback({ isCorrect, correctOption, correctOptionText: current.options.find((option) => option.key === correctOption)?.text || '',
        explanation: previewQuestion.explanation });
      if (isCorrect) setScore((previous) => previous + 1);
      return;
    }
    setSubmitError('');
    if (!verifiedStudent || !user) {
      setSubmitError('Sign in with a verified student account to submit answers and save your result.');
      return;
    }

    setSelectedOption(optionKey);
    setSubmitting(true);
    try {
      const token = await user.getIdToken();
      const isLast = currentIndex === items.length - 1;
      const response = await fetch('/api/published-mcqs/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({
          programme,
          questionId: current.id,
          selectedOption: optionKey,
          sessionId: sessionIdRef.current,
          quizSessionId: quizSessionIdRef.current,
          timeTakenMs: Math.max(0, Date.now() - questionStartRef.current),
          attemptNumber: 1,
          complete: isLast,
          attemptedQuestions: currentIndex + 1,
          quizTitle: subjectTitle + ' · ' + (chapters.find((chapter) => chapter.id === chapterId)?.title || 'Chapter') + ' MCQ Practice',
          durationSeconds: Math.max(0, Math.round((Date.now() - quizStartRef.current) / 1000)),
        }),
      });
      const payload = await response.json() as {
        ok?: boolean;
        stored?: boolean;
        error?: string;
        isCorrect?: boolean;
        correctOption?: string;
        correctOptionText?: string;
        explanation?: string;
        quizSummary?: Record<string, unknown> | null;
      };
      if (!response.ok || !payload.ok || payload.stored !== true) {
        setSelectedOption(null);
        throw new Error(payload.error || 'Your answer was not saved. Please retry.');
      }

      const result: Feedback = {
        isCorrect: payload.isCorrect === true,
        correctOption: String(payload.correctOption || ''),
        correctOptionText: String(payload.correctOptionText || ''),
        explanation: String(payload.explanation || ''),
        quizSummary: payload.quizSummary || null,
      };
      setFeedback(result);
      if (result.isCorrect) setScore((previous) => previous + 1);
      if (isLast) setQuizSummary(result.quizSummary || null);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Could not submit the answer.');
    } finally {
      setSubmitting(false);
    }
  };

  const goNext = () => {
    if (!feedback) return;
    if (currentIndex + 1 >= items.length) {
      setCompleted(true);
      return;
    }
    setCurrentIndex((previous) => previous + 1);
    setSelectedOption(null);
    setFeedback(null);
    setSubmitError('');
    questionStartRef.current = Date.now();
  };

  const restart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setFeedback(null);
    setSubmitError('');
    setScore(0);
    setCompleted(false);
    setQuizSummary(null);
    sessionIdRef.current = makeId('sess');
    quizSessionIdRef.current = makeId('quiz');
    quizStartRef.current = Date.now();
    questionStartRef.current = Date.now();
  };

  if (loading) {
    return <SkeletonMcqQuestion label="Loading published MCQs for this chapter" />;
  }

  return (
    <section className="neb-card neb-mcq-player space-y-5 rounded-[var(--card-radius)] p-3 sm:p-7">
      <div className="flex w-full min-w-0 flex-col gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#0071E3]">Published chapter MCQs</p>
          <h3 className="mt-1 text-xl font-semibold text-[#1D1D1F]">{subjectTitle}</h3>
          <p className="mt-1 text-sm text-[#6E6E73]">Questions are checked on the server. Answer explanations appear after you submit.</p>
        </div>
        <label className="w-full text-xs font-medium text-[#6E6E73] sm:max-w-md sm:self-end">
          Chapter
          <select value={chapterId} onChange={(event) => setChapterId(event.target.value)} className="mt-1 block w-full rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 text-sm text-[#1D1D1F]">
            {chapters.map((chapter) => <option key={chapter.id} value={chapter.id}>{chapter.title}</option>)}
          </select>
        </label>
      </div>

      {loadError && (
        <div role="alert" className="space-y-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
          <p>{loadError}</p>
          {programme === 'csit' && (unitNumber ?? 0) >= 2 && (!user || !user.emailVerified) && (
            <a className="inline-flex font-semibold underline" href="/auth/verify-email?returnUrl=%2Fbachelors">
              Sign in or verify your email
            </a>
          )}
        </div>
      )}

      {!loadError && items.length === 0 && (
        <div className="neb-state-surface rounded-xl p-5 text-sm">
          {programme === 'csit'
            ? 'No interactive MCQs have been published for this unit yet. The written questions and solutions in Notes & Practice remain available above; they are not automatically converted into multiple-choice options.'
            : 'No published Studio MCQs are available for this chapter yet. Private drafts do not appear here.'}
        </div>
      )}

      {completed && (
        <div className="neb-state-surface space-y-4 rounded-xl p-6 text-center">
          <Award className="mx-auto h-10 w-10 text-[#0071E3]" />
          <h4 className="text-xl font-semibold text-[#1D1D1F]">Chapter quiz completed</h4>
          <p className="text-sm text-[#6E6E73]">
            {previewOnly ? 'Preview score' : 'Server-recorded score'}: <NumberOdometer value={Number(quizSummary?.correct_answers ?? score)} className="inline-flex" /> / <NumberOdometer value={Number(quizSummary?.total_questions ?? items.length)} className="inline-flex" />
            {quizSummary?.accuracy_percent !== undefined ? ' · ' + Number(quizSummary.accuracy_percent) + '%' : ''}
          </p>
          <p className="text-xs text-[#6E6E73]">{previewOnly ? 'No student record was changed.' : 'Your submitted answers were saved to your student learning record.'}</p>
          <button onClick={restart} className="inline-flex items-center gap-2 rounded-lg bg-[#0071E3] px-4 py-2 text-sm font-semibold text-white">
            <RotateCcw className="h-4 w-4" /> Retake this chapter quiz
          </button>
        </div>
      )}

      {!completed && current && (
        <div key={current.id} className="published-mcq-question space-y-5">
          <div className="flex items-center justify-between text-xs text-[#6E6E73]">
            <span>Question {currentIndex + 1} of {items.length} · {current.marks} mark(s) · {current.difficulty}</span>
            <span className="inline-flex items-center gap-1">Score: <NumberOdometer value={score} className="inline-flex" /> / {currentIndex + (feedback ? 1 : 0)}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#F0F0F2]">
            <div className="h-full rounded-full bg-[#0071E3] transition-all" style={{ width: (((currentIndex + 1) / items.length) * 100) + '%' }} />
          </div>
          <div className="space-y-2">
            {current.topicTitle && <p className="text-xs font-semibold text-[#6E6E73]">{current.topicTitle}{current.subtopicTitle ? ' · ' + current.subtopicTitle : ''}</p>}
            <div className="text-base font-semibold leading-relaxed text-[#1D1D1F]"><MathRenderer content={current.questionText} /></div>
          </div>

          <div className="space-y-2">
            {current.options.map((option) => {
              const isSelected = selectedOption === option.key;
              const isCorrect = feedback?.correctOption === option.key;
              let style = 'border-[#D2D2D7] bg-white hover:bg-[#F5F5F7]';
              if (feedback && isCorrect) style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
              else if (feedback && isSelected) style = 'border-rose-400 bg-rose-50 text-rose-900';
              return (
                <button key={option.key} type="button" aria-pressed={isSelected} onClick={() => void submitAnswer(option.key)} disabled={(previewOnly && !previewQuestion) || Boolean(selectedOption) || submitting || (!previewOnly && !verifiedStudent)} aria-busy={isSelected && submitting} className={'published-mcq-option flex w-full items-start justify-between gap-3 rounded-xl border p-4 text-left text-sm disabled:cursor-not-allowed disabled:opacity-70 ' + style}>
                  <span className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#D2D2D7] bg-white text-xs font-bold">{option.key}</span>
                    <span className="pt-0.5"><MathRenderer content={option.text} /></span>
                  </span>
                  {submitting && isSelected ? (
                    <span className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#2E7D32]" role="status" aria-label="Submitting answer">
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                      <span className="sr-only">Submitting answer…</span>
                    </span>
                  ) : feedback && isCorrect ? (
                    <AnimatedCheckmark size={22} className="shrink-0 text-emerald-600" />
                  ) : feedback && isSelected && !isCorrect ? (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                  ) : null}
                </button>
              );
            })}
          </div>

          {!verifiedStudent && !previewOnly && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Sign in with a verified email account to answer and save your progress. <a className="font-semibold underline" href="/auth/login">Sign in / verify email</a>.</span>
            </div>
          )}
          {previewOnly && <p className="text-sm text-[#6E6E73]">Preview answers stay in this session and are never saved.</p>}
          {submitError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{submitError}</p>}
          {submitting && <p role="status" aria-live="polite" className="flex items-center gap-2 text-sm text-[#6E6E73]"><Loader2 className="h-4 w-4 animate-spin text-[#2E7D32]" aria-hidden="true" /> Checking your answer and saving your attempt…</p>}

          {feedback && (
            <div className={'space-y-2 rounded-xl border p-4 ' + (feedback.isCorrect ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50')}>
              <p className={'flex items-center gap-2 text-sm font-bold ' + (feedback.isCorrect ? 'text-emerald-800' : 'text-rose-800')}>{feedback.isCorrect && <AnimatedCheckmark size={20} />}<span>{feedback.isCorrect ? 'Correct answer' : 'Incorrect answer'}</span></p>
              <p className="text-sm text-[#1D1D1F]">Correct option: {feedback.correctOption}. <MathRenderer content={feedback.correctOptionText} /></p>
              {feedback.explanation && <div className="border-t border-black/10 pt-2 text-sm leading-relaxed text-[#374151]"><MathRenderer content={feedback.explanation} /></div>}
              <p className="text-xs font-medium text-emerald-800">Attempt saved to your student learning record.</p>
            </div>
          )}

          {feedback && (
            <div className="flex justify-end">
              <button onClick={goNext} className="inline-flex items-center gap-2 rounded-lg bg-[#0071E3] px-4 py-2 text-sm font-semibold text-white">
                {currentIndex + 1 === items.length ? 'View chapter result' : 'Next question'} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
