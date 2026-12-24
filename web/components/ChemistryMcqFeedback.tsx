'use client';

import { createContext, useContext, useEffect, useRef } from 'react';
import { CircleHelp, CheckCircle2, XCircle } from 'lucide-react';
import { MathRenderer } from './MathRenderer';
import { getChemistryMcqOptionTone, getChemistryMcqOutcome, type ChemistryMcqOutcome } from '../lib/chemistryMcqFeedback';
import { analyticsTracker } from '../lib/analytics/tracker';

export { getChemistryMcqOutcome };
export const ChemistryPreviewContext = createContext(false);
export const ChemistryQuestionContext = createContext<{ unit: number; positions: Array<number | undefined> } | null>(null);

const toneClasses = {
  neutral: 'border-slate-200 bg-white hover:bg-slate-50',
  selected: 'border-sky-400 bg-sky-50',
  correct: 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-300',
  incorrect: 'border-rose-500 bg-rose-50 ring-1 ring-rose-300',
} as const;

export function ChemistryMcqOption({
  name, value, checked, selected, isCorrect, hasUniqueAnswer = true, letter, children, onChange,
}: {
  name: string;
  value: string;
  checked: boolean;
  selected: boolean;
  isCorrect: boolean;
  hasUniqueAnswer?: boolean;
  letter: string;
  children: React.ReactNode;
  onChange: () => void;
}) {
  const tone = getChemistryMcqOptionTone(checked, selected, isCorrect, hasUniqueAnswer);
  const preview = useContext(ChemistryPreviewContext);
  const questionContext = useContext(ChemistryQuestionContext);
  const trackedRef = useRef(false);
  const selectedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (selected && !checked) {
      selectedAtRef.current = Date.now();
      trackedRef.current = false;
    }
  }, [selected, checked]);

  useEffect(() => {
    if (!preview && checked && selected && !trackedRef.current) {
      trackedRef.current = true;
      const ctx = analyticsTracker.getCurrentContext();
      const qNumMatch = name.match(/(\d+)$/);
      const position = qNumMatch && questionContext ? questionContext.positions[Number(qNumMatch[1]) - 1] : undefined;
      if (!questionContext || position === undefined) return;
      const canonicalQid = `chem-u${questionContext.unit}-mcq-${position}`;
      analyticsTracker.trackMcqAttempt({
        questionId: canonicalQid,
        selectedOption: value,
        timeTakenMs: Math.max(0, Date.now() - selectedAtRef.current),
        isCorrect,
        context: ctx,
      });
    } else if (!checked) {
      trackedRef.current = false;
    }
  }, [checked, selected, isCorrect, name, value, preview, questionContext]);

  return <label className={`flex min-w-0 cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm leading-6 transition-colors ${toneClasses[tone]}`}>
    <input type="radio" name={name} value={value} checked={selected} onChange={onChange} className="mt-1 h-4 w-4 shrink-0 accent-emerald-700" />
    <span className="shrink-0 font-bold text-slate-500">{letter}.</span>
    <span className="min-w-0 flex-1">{children}</span>
    {checked && hasUniqueAnswer && isCorrect && <span className="sr-only">Correct answer</span>}
    {checked && hasUniqueAnswer && selected && !isCorrect && <span className="sr-only">Selected answer, incorrect</span>}
  </label>;
}

export function ChemistryMcqFeedback({
  outcome, explanation, correctAnswer,
}: {
  outcome: ChemistryMcqOutcome;
  explanation: string;
  correctAnswer?: string;
}) {
  if (outcome === 'unanswered') return null;
  const presentation = outcome === 'correct'
    ? { Icon: CheckCircle2, classes: 'border-emerald-200 bg-emerald-50 text-emerald-950', title: 'Congratulations! Correct answer.' }
    : outcome === 'incorrect'
      ? { Icon: XCircle, classes: 'border-rose-200 bg-rose-50 text-rose-950', title: 'Not quite — review the explanation and try again.' }
      : { Icon: CircleHelp, classes: 'border-amber-200 bg-amber-50 text-amber-950', title: 'This source item has no unique correct option.' };
  const { Icon } = presentation;
  return <div role="status" aria-live="polite" className={`mt-3 flex gap-2.5 rounded-xl border p-3 text-sm leading-6 ${presentation.classes}`}>
    <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
    <div className="min-w-0"><p className="font-bold">{presentation.title}</p>
      {outcome === 'incorrect' && correctAnswer && <p className="mt-1"><strong>Correct answer:</strong> <MathRenderer content={correctAnswer} /></p>}
      <div className="mt-1"><MathRenderer content={explanation} /></div>
    </div>
  </div>;
}
