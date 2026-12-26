'use client';
import { useChemistryMcqBank, useChemistryCheckedSetter } from '../hooks/useChemistryMcqBank';
import { ChemistryPreviewContext, ChemistryQuestionContext } from './ChemistryMcqFeedback';
import type { SchoolLessonHubProps } from './SchoolLessonMcqs';
import type { ChemistryUnit9Bank } from '../../shared/data/chemistryUnit9Mcqs.server';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, RotateCcw, Search, Sparkles } from 'lucide-react';
import { CHEMISTRY_UNIT9_ACTIVITY_ANSWERS, CHEMISTRY_UNIT9_LONG, CHEMISTRY_UNIT9_NOTES, CHEMISTRY_UNIT9_REVIEW, CHEMISTRY_UNIT9_SHORT, CHEMISTRY_UNIT9_WORKED, ChemistryUnit9Module } from '../../shared/data/chemistryUnit9Learning';
import { ChemistryQuestionCard } from './ChemistryQuestionCard';
import { MathRenderer } from './MathRenderer';
import { ChemistryMcqFeedback, ChemistryMcqOption } from './ChemistryMcqFeedback';
import { getChemistryMcqOutcome } from '../lib/chemistryMcqFeedback';
import { ChemistryUnit9Visual } from './ChemistryUnit9Visuals';

const modules: { id: ChemistryUnit9Module; label: string; description: string; className: string }[] = [
  {
    id: 'notes',
    label: 'Notes',
    description: 'Comprehensive CDC curriculum theory across all 8 non-metal groups.',
    className: 'border-sky-200 bg-sky-50 text-sky-950'
  },
  {
    id: 'numericals',
    label: 'Solved Examples & Numericals',
    description: 'Step-by-step stoichiometric derivations, gas volume, and titration working.',
    className: 'border-indigo-200 bg-indigo-50 text-indigo-950'
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    description: 'Interactive MCQs and complete written practice.',
    className: 'border-amber-200 bg-amber-50 text-amber-950'
  },
  {
    id: 'important',
    label: 'Important Questions',
    description: 'Focused examination review and high-yield conceptual synthesis.',
    className: 'border-purple-200 bg-purple-50 text-purple-950'
  }
];

function WrittenQuestion({
  item,
  index,
  category
}: {
  item: typeof CHEMISTRY_UNIT9_SHORT[number];
  index: number;
  category: 'short' | 'long';
}) {
  return (
    <ChemistryQuestionCard
      id={`u9-${category}-${index + 1}`}
      label={`Question ${index + 1}`}
      question={item.question}
      answer=""
      subparts={item.subparts.map((part, partIndex) => ({
        label: String.fromCharCode(97 + partIndex),
        prompt: part.prompt,
        answer: part.answer
      }))}
    />
  );
}

function ActivityCard({
  item,
  index
}: {
  item: typeof CHEMISTRY_UNIT9_ACTIVITY_ANSWERS[number];
  index: number;
}) {
  return (
    <ChemistryQuestionCard
      label={`Activity ${index + 1}`}
      question={item.question}
      answer={`**Expected Observation & Scientific Explanation:**\n\n${item.answer}`}
    />
  );
}

export function ChemistryUnit9Hub({ previewItem }: SchoolLessonHubProps) {
  const [active, setActive] = useState<ChemistryUnit9Module>('notes');
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [checked, setCheckedRaw] = useState<Record<number, boolean>>({});
  const [mcqSearch, setMcqSearch] = useState('');
  const chemistryBank = useChemistryMcqBank<ChemistryUnit9Bank>("g11-chem-c07", 9, previewItem);
  const CHEMISTRY_UNIT9_MCQS = chemistryBank.items;
  const setChecked = useChemistryCheckedSetter(setCheckedRaw, checked, selected, chemistryBank.check);


  const reset = () => {
    setSelected({});
    setChecked({});
  };

  const score = CHEMISTRY_UNIT9_MCQS.reduce(
    (total, q, index) => total + (checked[index + 1] && selected[index + 1] === q.correct ? 1 : 0),
    0
  );

  const filteredMcqs = CHEMISTRY_UNIT9_MCQS.map((q, idx) => ({ ...q, originalIndex: idx })).filter(
    (q) =>
      !mcqSearch ||
      q.question.toLowerCase().includes(mcqSearch.toLowerCase()) ||
      q.choices.some((c) => c.toLowerCase().includes(mcqSearch.toLowerCase()))
  );

  return <ChemistryPreviewContext.Provider value={Boolean(previewItem)}><ChemistryQuestionContext.Provider value={{ unit: 9, positions: chemistryBank.positions }}>{chemistryBank.error && <p role="alert" className="text-red-700">{chemistryBank.error}</p>}{((
    <main className="min-h-screen overflow-x-clip bg-[#fbfaf5] pb-16 text-slate-800">
      <div className="mx-auto w-full px-3.5 py-7 sm:px-6 lg:px-8">
        <Link
          href="/subjects/g11-sci-chem"
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-800 hover:text-sky-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Chemistry units
        </Link>

        {/* Hero Header */}
        <header className="mt-5 rounded-[2rem] border border-sky-100 bg-[linear-gradient(118deg,#f0f9ff_0%,#f8fafc_58%,#fefce8_100%)] p-6 shadow-sm sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-sky-900 shadow-xs">
              Grade 11 Chemistry · Unit 9
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3 w-3" /> Complete Master Lesson
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Chemistry of Non-metals
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
            Comprehensive study of Hydrogen, Oxygen, Ozone, Nitrogen, Halogens, Carbon, Phosphorus, and Sulphur
            featuring balanced reaction mechanisms, industrial syntheses, and qualitative analytical laboratory chemistry.
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
              {CHEMISTRY_UNIT9_NOTES.length} Sub-chapters (9.1 to 9.8)
            </span>
            <span className="inline-flex items-center gap-2">
              <Calculator className="h-4 w-4 text-indigo-700" aria-hidden="true" />
              {CHEMISTRY_UNIT9_WORKED.length} Worked Derivations
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-slate-700">
              {CHEMISTRY_UNIT9_MCQS.length} MCQs · {CHEMISTRY_UNIT9_SHORT.length} Short · {CHEMISTRY_UNIT9_LONG.length} Long · {CHEMISTRY_UNIT9_ACTIVITY_ANSWERS.length} Activities
            </span>
          </div>
        </header>

        {/* Learning Module Cards Navigation */}
        <nav aria-label="Unit 9 learning modules" className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {modules.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActive(m.id)}
              aria-pressed={active === m.id}
              className={`min-h-28 min-w-0 rounded-2xl border p-4 text-left shadow-xs transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                m.className
              } ${active === m.id ? 'ring-2 ring-sky-700 ring-offset-2 shadow-sm' : 'hover:opacity-95'}`}
            >
              <span className="text-[10px] font-extrabold uppercase tracking-[.18em] opacity-70">UNIT 9</span>
              <span className="mt-2 block text-base font-bold">{m.label}</span>
              <span className="mt-1 block text-xs leading-5 opacity-90">{m.description}</span>
            </button>
          ))}
        </nav>

        {/* Tab Panel Content */}
        <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-live="polite">
          <div role="tablist" aria-label="Unit 9 modules" className="flex gap-1 overflow-x-auto border-b border-slate-200 p-2 bg-slate-50/50">
            {modules.map((m) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={active === m.id}
                aria-controls="u9-panel"
                type="button"
                onClick={() => setActive(m.id)}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm transition-colors ${
                  active === m.id ? 'bg-sky-800 text-white shadow-xs' : 'text-slate-600 hover:bg-sky-50'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div id="u9-panel" role="tabpanel" className="min-w-0 p-4 sm:p-6 lg:p-8">
            {/* 1. NOTES MODULE */}
            {active === 'notes' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Curriculum Notes</h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Authoritative, textbook-verified theory for all 8 sub-chapters of Unit 9.
                    </p>
                  </div>
                </div>

                <nav aria-label="Unit 9 table of contents" className="my-5 flex flex-wrap gap-2">
                  {CHEMISTRY_UNIT9_NOTES.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 transition-colors"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>

                <div className="space-y-8">
                  {CHEMISTRY_UNIT9_NOTES.map((section) => (
                    <article key={section.id} id={section.id} className="scroll-mt-24 min-w-0 border-t border-slate-100 pt-6">
                      <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{section.title}</h3>
                      <div className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
                        <MathRenderer content={section.body} />
                      </div>
                      <ChemistryUnit9Visual type={section.diagram} />
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* 2. NUMERICALS & WORKED DERIVATIONS MODULE */}
            {active === 'numericals' && (
              <div>
                <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Solved Examples and Numericals</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Step-by-step worked examples covering stoichiometry, gas volume at STP, volume strength of H₂O₂,
                  iodometric ozone estimation, Available chlorine in bleaching powder, and Kipp&apos;s apparatus gas calculations.
                </p>

                <div className="mt-6 space-y-4">
                  {CHEMISTRY_UNIT9_WORKED.map((item, index) => (
                    <ChemistryQuestionCard
                      key={item.title}
                      label={`Worked Example ${index + 1} · ${item.title}`}
                      question={item.question}
                      answer={item.answer}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* 3. EXERCISES & PRACTICE MODULE */}
            {active === 'exercises' && (
              <div>
                <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Exercises and Practice</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {CHEMISTRY_UNIT9_MCQS.length} multiple-choice items · {CHEMISTRY_UNIT9_SHORT.length} short-answer questions ·{' '}
                  {CHEMISTRY_UNIT9_LONG.length} long-answer questions · {CHEMISTRY_UNIT9_ACTIVITY_ANSWERS.length} practical activities.
                </p>

                {/* MCQ Interactive Score Card */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4" aria-live="polite">
                  <div>
                    <span className="text-sm font-bold text-amber-950">
                      {Object.values(checked).filter(Boolean).length} of {CHEMISTRY_UNIT9_MCQS.length} MCQs Checked
                    </span>
                    <span className="ml-2 inline-block rounded-md bg-white px-2 py-0.5 text-xs font-extrabold text-amber-900 border border-amber-200">
                      Score: {score} / {Object.values(checked).filter(Boolean).length}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100/50 shadow-xs transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset Quiz
                    </button>
                  </div>
                </div>

                {/* MCQ Section */}
                <section className="mt-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xl font-bold text-slate-900">
                      Multiple-choice Questions ({CHEMISTRY_UNIT9_MCQS.length})
                    </h3>
                    <div className="relative min-w-[200px] max-w-xs">
                      <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search MCQs..."
                        value={mcqSearch}
                        onChange={(e) => setMcqSearch(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4 space-y-4">
                    {filteredMcqs.map((q) => {
                      const id = q.originalIndex + 1;
                      const outcome = getChemistryMcqOutcome(Boolean(checked[id]), selected[id], [q.correct]);

                      return (
                        <fieldset key={q.sourceItem} className="rounded-2xl border border-slate-200 p-4 bg-white shadow-xs">
                          <legend className="max-w-full px-1 text-sm font-bold leading-6 text-slate-950">
                            Question {id}. <MathRenderer content={q.question} />
                          </legend>

                          <div className="mt-3 grid min-w-0 gap-2 sm:grid-cols-2">
                            {q.choices.map((choice, i) => (
                              <ChemistryMcqOption
                                key={i}
                                name={`u9-mcq-${id}`}
                                value={`${i}`}
                                checked={Boolean(checked[id])}
                                selected={selected[id] === i}
                                isCorrect={q.correct === i}
                                hasUniqueAnswer
                                letter={String.fromCharCode(65 + i)}
                                onChange={() => {
                                  setSelected((s) => ({ ...s, [id]: i }));
                                  setChecked((s) => ({ ...s, [id]: false }));
                                }}
                              >
                                <MathRenderer content={choice} />
                              </ChemistryMcqOption>
                            ))}
                          </div>

                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              disabled={selected[id] === undefined}
                              onClick={() => setChecked((s) => ({ ...s, [id]: true }))}
                              className="rounded-lg bg-sky-800 px-4 py-2 text-xs font-bold text-white hover:bg-sky-900 disabled:opacity-40 transition-colors shadow-xs"
                            >
                              Check answer
                            </button>

                            <ChemistryMcqFeedback
                              outcome={outcome}
                              explanation={q.explanation}
                              correctAnswer={`${String.fromCharCode(65 + q.correct)}. ${q.choices[q.correct]}`}
                            />
                          </div>
                        </fieldset>
                      );
                    })}
                  </div>
                </section>

                {/* Short-Answer Questions Section */}
                <section className="mt-12 border-t border-slate-200 pt-8">
                  <h3 className="text-xl font-bold text-slate-900">
                    Short-answer Questions ({CHEMISTRY_UNIT9_SHORT.length})
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    All source questions answered with balanced chemical reactions and step-by-step scientific reasoning.
                  </p>
                  <div className="mt-4 space-y-4">
                    {CHEMISTRY_UNIT9_SHORT.map((q, index) => (
                      <WrittenQuestion key={q.sourceId} item={q} index={index} category="short" />
                    ))}
                  </div>
                </section>

                {/* Long-Answer Questions Section */}
                <section className="mt-12 border-t border-slate-200 pt-8">
                  <h3 className="text-xl font-bold text-slate-900">
                    Long-answer Questions ({CHEMISTRY_UNIT9_LONG.length})
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    In-depth industrial processes (Haber, Ostwald, Contact), allotropic structures, and qualitative mechanisms.
                  </p>
                  <div className="mt-4 space-y-4">
                    {CHEMISTRY_UNIT9_LONG.map((q, index) => (
                      <WrittenQuestion key={q.sourceId} item={q} index={index} category="long" />
                    ))}
                  </div>
                </section>

                {/* Activities Section */}
                <section className="mt-12 rounded-2xl border border-sky-100 bg-sky-50/60 p-5 sm:p-7">
                  <h3 className="text-xl font-bold text-slate-900">
                    Activities &amp; Interactive Learning ({CHEMISTRY_UNIT9_ACTIVITY_ANSWERS.length})
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Curriculum laboratory investigations, qualitative precipitation tests, and observations across all 8 sub-chapters.
                  </p>
                  <div className="mt-5 space-y-4">
                    {CHEMISTRY_UNIT9_ACTIVITY_ANSWERS.map((item, index) => (
                      <ActivityCard key={item.question} item={item} index={index} />
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* 4. IMPORTANT QUESTIONS MODULE */}
            {active === 'important' && (
              <div>
                <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Important Questions &amp; Revision</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Targeted conceptual synthesis questions covering high-yield Board Examination and entrance test topics.
                </p>

                <div className="mt-6 space-y-4">
                  {CHEMISTRY_UNIT9_REVIEW.map((q, index) => (
                    <ChemistryQuestionCard
                      key={q.question}
                      label={`Revision Question ${index + 1}`}
                      question={q.question}
                      answer={q.answer}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Footer Provenance */}
        <footer className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-6 text-slate-600 shadow-xs">
          <p>
            <strong>Curriculum Alignment &amp; Textbook Provenance:</strong> Chemistry, Grade 11, Curriculum Development Centre (CDC),
            first edition (2024), Unit 9: Chemistry of Non-metals, printed pp. 350–462 (user-supplied primary PDF scan).
            All {CHEMISTRY_UNIT9_MCQS.length} MCQs, {CHEMISTRY_UNIT9_SHORT.length} Short Answer, {CHEMISTRY_UNIT9_LONG.length} Long Answer,
            and {CHEMISTRY_UNIT9_ACTIVITY_ANSWERS.length} practical Activities are faithfully transcribed with complete balanced chemical equations,
            atomic structures, and SI mathematical derivations.
          </p>
        </footer>
      </div>
    </main>
  ))}</ChemistryQuestionContext.Provider></ChemistryPreviewContext.Provider>;
}
