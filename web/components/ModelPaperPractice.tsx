'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Clock3, RotateCcw, Send } from 'lucide-react';
import type { ModelPaper } from '../../shared';
import { MathRenderer } from './MathRenderer';

interface ModelPaperPracticeProps {
  paper: ModelPaper;
  onClose: () => void;
}

type PracticeQuestion = {
  id: string;
  sectionIndex: number;
  sectionName: string;
  number: number;
  marks: number;
  question: string;
  answerHint?: string;
  fullSolution?: string;
  orAlternative?: { question: string; fullSolution?: string };
};

function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  return [hours, minutes, remainingSeconds]
    .map((value) => String(value).padStart(2, '0'))
    .join(':');
}

export function ModelPaperPractice({ paper, onClose }: ModelPaperPracticeProps) {
  const questions = useMemo<PracticeQuestion[]>(
    () => paper.sections.flatMap((section, sectionIndex) => section.questions.map((question, index) => ({
      id: `${section.sectionName}:${question.qNumber}:${index}`,
      sectionIndex,
      sectionName: section.sectionName,
      number: question.qNumber,
      marks: question.marks,
      question: question.question,
      answerHint: question.answerHint,
      fullSolution: question.fullSolution,
      orAlternative: question.orAlternative,
    }))),
    [paper]
  );
  const durationSeconds = Math.max(60, Math.round(paper.timeAllowedHours * 3600));
  const [phase, setPhase] = useState<'ready' | 'active' | 'submitted'>('ready');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);

  useEffect(() => {
    if (phase !== 'active' || endsAt === null) return;
    const timerId = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) setPhase('submitted');
    }, 250);
    return () => window.clearInterval(timerId);
  }, [phase, endsAt]);

  const startPractice = () => {
    const deadline = Date.now() + durationSeconds * 1000;
    setSecondsLeft(durationSeconds);
    setEndsAt(deadline);
    setPhase('active');
  };

  const submitPractice = () => {
    setPhase('submitted');
    setEndsAt(null);
  };

  const restartPractice = () => {
    setAnswers({});
    setSecondsLeft(durationSeconds);
    setEndsAt(null);
    setPhase('ready');
  };

  const answeredCount = Object.values(answers).filter((answer) => answer.trim().length > 0).length;

  return (
    <section className="space-y-5 rounded-2xl border border-[#D5E0D7] bg-[#F7FAF6] p-5 sm:p-6" aria-labelledby={`practice-${paper.id}-heading`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id={`practice-${paper.id}-heading`} className="text-lg font-bold text-[#172A20]">
            Timed practice
          </h3>
          <p className="mt-1 text-sm text-[#51645A]">
            Answer by question. Written responses are not automatically graded.
          </p>
        </div>
        <button
          type="button"
          onClick={() => phase === 'active' ? setConfirmExit(true) : onClose()}
          className="min-h-11 rounded-xl px-3 text-xs font-semibold text-[#51645A] hover:bg-white"
        >
          Close practice
        </button>
      </div>

      {confirmExit && (
        <div role="alertdialog" aria-labelledby={`practice-${paper.id}-exit-heading`} className="space-y-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <p id={`practice-${paper.id}-exit-heading`} className="font-semibold">Leave timed practice?</p>
          <p>Your written responses are held only in this practice session. Leaving will discard them.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setConfirmExit(false)} className="min-h-11 rounded-lg border border-amber-300 bg-white px-3 text-xs font-semibold">Keep practicing</button>
            <button type="button" onClick={onClose} className="min-h-11 rounded-lg bg-amber-900 px-3 text-xs font-semibold text-white">Exit and discard</button>
          </div>
        </div>
      )}

      {phase === 'ready' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D5E0D7] bg-white p-4">
          <div className="flex items-center gap-2 text-sm text-[#172A20]">
            <Clock3 className="h-4 w-4 text-[#2E7D32]" aria-hidden="true" />
            <span>Time limit: <strong>{paper.timeAllowedHours} hours</strong></span>
          </div>
          <button type="button" onClick={startPractice} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2E7D32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#21652A]">
            Start timed practice
          </button>
        </div>
      )}

      {phase !== 'ready' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D5E0D7] bg-white p-4">
          <span className="text-sm text-[#51645A]">
            {answeredCount} of {questions.length} questions answered
          </span>
          <span className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-sm font-bold tabular-nums ${secondsLeft < 300 && phase === 'active' ? 'bg-[#F8F1DF] text-[#805A00]' : 'bg-[#E7EEE8] text-[#172A20]'}`} role="timer" aria-live="off">
            <Clock3 className="h-4 w-4" aria-hidden="true" />
            {formatTime(secondsLeft)}
          </span>
        </div>
      )}

      <div className="space-y-5">
        {paper.sections.map((section, sectionIndex) => (
          <section key={section.sectionName} className="space-y-3" aria-label={`Section ${section.sectionName}`}>
            <h4 className="border-b border-[#D5E0D7] pb-2 text-sm font-bold text-[#172A20]">
              Section {section.sectionName} · {section.totalMarks} marks
            </h4>
            {questions.filter((question) => question.sectionIndex === sectionIndex).map((question) => (
              <article key={question.id} className="space-y-3 rounded-xl border border-[#D5E0D7] bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#172A20]">Question {question.number}</span>
                  <span className="text-xs font-semibold text-[#51645A]">{question.marks} marks</span>
                </div>
                <div className="text-sm font-medium leading-relaxed text-[#172A20]">
                  <MathRenderer content={question.question} />
                </div>
                {question.orAlternative && (
                  <div className="rounded-lg border border-[#D5E0D7] bg-[#F7FAF6] p-3 text-sm text-[#172A20]">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#51645A]">OR</p>
                    <MathRenderer content={question.orAlternative.question} />
                  </div>
                )}
                {phase !== 'ready' && (
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#51645A]">Your answer</span>
                    <textarea
                      value={answers[question.id] || ''}
                      onChange={(event) => setAnswers((previous) => ({ ...previous, [question.id]: event.target.value }))}
                      disabled={phase === 'submitted'}
                      rows={3}
                      maxLength={10000}
                      aria-label={`Answer to question ${question.number}`}
                      className="w-full resize-y rounded-xl border border-[#D5E0D7] bg-white p-3 text-sm text-[#172A20] disabled:bg-[#F1F5F0]"
                      placeholder="Write your response here..."
                    />
                  </label>
                )}
                {phase === 'submitted' && (
                  <div className="space-y-2 border-t border-[#D5E0D7] pt-3">
                    {question.fullSolution || question.answerHint ? (
                      <>
                        <p className="text-xs font-bold uppercase tracking-wide text-[#005A96]">
                          {question.fullSolution ? 'Available solution' : 'Available hint'}
                        </p>
                        <MathRenderer content={question.fullSolution || question.answerHint || ''} />
                      </>
                    ) : (
                      <p className="text-xs text-[#51645A]">No answer key is available for this question, so it cannot be self-checked here.</p>
                    )}
                    {question.orAlternative && !question.orAlternative.fullSolution && (
                      <p className="text-xs text-[#51645A]">No separate solution is available for the alternative question.</p>
                    )}
                    {question.orAlternative?.fullSolution && (
                      <div className="space-y-1">
                        <p className="text-xs font-bold uppercase tracking-wide text-[#005A96]">Alternative solution</p>
                        <MathRenderer content={question.orAlternative.fullSolution} />
                      </div>
                    )}
                  </div>
                )}
              </article>
            ))}
          </section>
        ))}
      </div>

      {phase === 'active' && (
        <button type="button" onClick={submitPractice} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#005A96] px-4 py-2 text-sm font-semibold text-white hover:bg-[#004B7D]">
          <Send className="h-4 w-4" aria-hidden="true" />
          End practice &amp; review
        </button>
      )}
      {phase === 'submitted' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#E7EEE8] p-4">
          <p className="text-sm font-semibold text-[#172A20]">
            Practice complete. {answeredCount} of {questions.length} responses recorded for this session; no automatic score was assigned.
          </p>
          <button type="button" onClick={restartPractice} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#D5E0D7] bg-white px-4 py-2 text-xs font-semibold text-[#172A20]">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Start again
          </button>
        </div>
      )}
    </section>
  );
}
