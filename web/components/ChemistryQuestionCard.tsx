'use client';

import { MathRenderer } from './MathRenderer';
import { ReactNode } from 'react';

export interface ChemistryQuestionPart {
  label: string;
  prompt: string;
  answer: string;
}

function splitLetteredParts(content: string) {
  const marker = /\*\*\(([a-z])\)\*\*|\(([a-z])\)(?=\s)/gi;
  const matches = Array.from(content.matchAll(marker));
  if (matches.length < 2) return { lead: content, parts: [] as { label: string; content: string }[] };
  const first = matches[0];
  const parts: { label: string; content: string }[] = [];
  for (let i = 0; i < matches.length; i += 1) {
    const current = matches[i];
    const start = (current.index ?? 0) + current[0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index ?? content.length : content.length;
    const value = content.slice(start, end).trim();
    if (value) parts.push({ label: (current[1] ?? current[2]).toLowerCase(), content: value });
  }
  return { lead: content.slice(0, first.index ?? 0).trim(), parts };
}

export function ChemistryQuestionCard({
  id, label, question, answer, subparts, className = '', children,
}: {
  id?: string;
  label: string;
  question: string;
  answer: string;
  subparts?: ChemistryQuestionPart[];
  className?: string;
  children?: ReactNode;
}) {
  const questionParts = subparts?.length
    ? { lead: question, parts: subparts.map((part) => ({ label: part.label, content: part.prompt })) }
    : splitLetteredParts(question);
  const answerParts = subparts?.length
    ? { parts: subparts.map((part) => ({ label: part.label, content: part.answer })) }
    : splitLetteredParts(answer);
  const parts = questionParts.parts.length ? questionParts.parts : answerParts.parts;
  const hasQuestionParts = questionParts.parts.length > 0;
  const answerByLabel = new Map(answerParts.parts.map((part) => [part.label, part.content]));

  return <article id={id} className={`scroll-mt-24 border-b border-slate-200 py-5 last:border-0 ${className}`}>
    <h3 className="text-base font-bold leading-7 text-slate-950 sm:text-lg"><span className="text-emerald-900">{label}.</span>{questionParts.lead && <> <MathRenderer content={questionParts.lead}/></>}</h3>
    {children}
    {parts.length > 0 ? <div className="mt-3 space-y-3">{parts.map((part) => <section key={part.label} className="rounded-xl border border-emerald-100 bg-white p-3.5 sm:p-4">
      {hasQuestionParts && <h4 className="text-sm font-bold text-slate-900">({part.label}) <MathRenderer content={part.content}/></h4>}
      {!hasQuestionParts && <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">Answer ({part.label})</p>}
      {(hasQuestionParts ? answerByLabel.has(part.label) : true) && <div className="mt-2 rounded-lg bg-emerald-50/70 p-3 text-sm leading-7 text-slate-800"><MathRenderer content={hasQuestionParts ? answerByLabel.get(part.label) ?? '' : part.content}/></div>}
    </section>)}</div> : <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-7 text-slate-800 sm:p-5"><MathRenderer content={answer}/></div>}
    {parts.length > 0 && answerParts.parts.length === 0 && <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-7 text-slate-800 sm:p-5"><MathRenderer content={answer}/></div>}
  </article>;
}
