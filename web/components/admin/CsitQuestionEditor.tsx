'use client';

import type { BachelorResourceQuestion } from '../../../shared/types/bachelors';

type Props = {
  questions: BachelorResourceQuestion[];
  onChange: (questions: BachelorResourceQuestion[]) => void;
};

export function CsitQuestionEditor({ questions, onChange }: Props) {
  const update = (index: number, patch: Partial<BachelorResourceQuestion>) =>
    onChange(questions.map((question, i) => i === index ? { ...question, ...patch } : question));
  return (
    <section className="space-y-3 rounded-xl border border-slate-200 p-4" aria-label="Structured questions">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold">Structured questions ({questions.length})</h4>
        <button type="button" disabled={questions.length >= 200} onClick={() => onChange([...questions, { question: '', options: ['', '', '', ''], correctIndex: 0 }])} className="rounded-lg border px-3 py-2 text-xs font-semibold">Add MCQ</button>
      </div>
      {questions.map((question, index) => (
        <fieldset key={index} className="space-y-2 rounded-lg border border-slate-200 p-3">
          <legend className="px-1 text-xs font-semibold">Question {index + 1}</legend>
          <label className="block text-xs">Prompt
            <textarea required value={question.question} onChange={(event) => update(index, { question: event.target.value })} className="mt-1 w-full rounded-lg border p-2 text-sm" />
          </label>
          {(question.options || []).map((option, optionIndex) => (
            <label key={optionIndex} className="flex items-center gap-2 text-xs">
              <input type="radio" name={'correct-' + index} checked={question.correctIndex === optionIndex} onChange={() => update(index, { correctIndex: optionIndex })} aria-label={'Correct option ' + (optionIndex + 1)} />
              <span>{String.fromCharCode(65 + optionIndex)}.</span>
              <input required value={option} onChange={(event) => update(index, { options: question.options?.map((value, i) => i === optionIndex ? event.target.value : value) })} className="min-w-0 flex-1 rounded-lg border p-2" />
              <button type="button" disabled={(question.options?.length || 0) <= 2} onClick={() => {
                const options = question.options?.filter((_, i) => i !== optionIndex) || [];
                const correctIndex = question.correctIndex === optionIndex ? 0 : (question.correctIndex ?? 0) > optionIndex ? (question.correctIndex ?? 0) - 1 : question.correctIndex;
                update(index, { options, correctIndex });
              }} className="text-rose-700 disabled:opacity-30" aria-label={'Remove option ' + (optionIndex + 1)}>Remove</button>
            </label>
          ))}
          <button type="button" disabled={(question.options?.length || 0) >= 20} onClick={() => update(index, { options: [...(question.options || []), ''] })} className="rounded border px-2 py-1 text-xs">Add option</button>
          <label className="block text-xs">Answer or explanation
            <textarea value={question.answer || ''} onChange={(event) => update(index, { answer: event.target.value })} className="mt-1 w-full rounded-lg border p-2 text-sm" />
          </label>
          <button type="button" onClick={() => onChange(questions.filter((_, i) => i !== index))} className="text-xs font-semibold text-rose-700">Remove question</button>
        </fieldset>
      ))}
    </section>
  );
}
