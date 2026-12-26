'use client';
import { useChemistryMcqBank, useChemistryCheckedSetter } from '../hooks/useChemistryMcqBank';
import { ChemistryPreviewContext, ChemistryQuestionContext } from './ChemistryMcqFeedback';
import type { SchoolLessonHubProps } from './SchoolLessonMcqs';
import type { ChemistryUnit10Bank } from '../../shared/data/chemistryUnit10Mcqs.server';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, RotateCcw, Search, Sparkles, Award } from 'lucide-react';
import { CHEMISTRY_UNIT10_ACTIVITIES, CHEMISTRY_UNIT10_IMPORTANT, CHEMISTRY_UNIT10_LONG, CHEMISTRY_UNIT10_NOTES, CHEMISTRY_UNIT10_SHORT, CHEMISTRY_UNIT10_WORKED, ChemistryUnit10Module, ChemistryUnit10Question } from '../../shared/data/chemistryUnit10Learning';
import { ChemistryQuestionCard } from './ChemistryQuestionCard';
import {
  ChemistryMcqFeedback,
  ChemistryMcqOption,
  getChemistryMcqOutcome
} from './ChemistryMcqFeedback';
import { MathRenderer } from './MathRenderer';
import { ChemistryUnit10Visual } from './ChemistryUnit10Visuals';

const modules: { id: ChemistryUnit10Module; label: string; description: string; className: string }[] = [
  {
    id: 'notes',
    label: 'Notes & Theory',
    description: 'Metallurgy, Alkali metals, and Alkaline earth metals with balanced equations and extraction.',
    className: 'bg-sky-50/70 border-sky-200 text-sky-950'
  },
  {
    id: 'numericals',
    label: 'Solved Examples & Numericals',
    description: "Step-by-step calculations: Down's cell Faraday law, cyanide leaching, slag stoichiometry, and solubility thermodynamics.",
    className: 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    description: '41 interactive textbook MCQs, 31 short questions, 10 long questions, and 10 practical activities.',
    className: 'bg-amber-50/70 border-amber-200 text-amber-950'
  },
  {
    id: 'important',
    label: 'Important Questions',
    description: 'NEB exam-focused questions, distinction tables, and reaction mechanisms.',
    className: 'bg-rose-50/70 border-rose-200 text-rose-950'
  }
];

function WrittenQuestion({
  item,
  index,
  category
}: {
  item: ChemistryUnit10Question;
  index: number;
  category: 'short' | 'long';
}) {
  return (
    <ChemistryQuestionCard
      id={`u10-${category}-${index + 1}`}
      label={`Question ${index + 1}`}
      question={item.question}
      answer={item.answer || ''}
      subparts={
        item.subparts?.map((part) => ({
          label: part.label,
          prompt: part.prompt,
          answer: part.answer
        }))
      }
    >
      <div className="flex flex-col gap-3">
        {item.important && (
          <div className="flex items-center gap-1.5 self-start rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-800 shadow-2xs">
            <Sparkles className="h-3 w-3 text-rose-500" />
            <span>NEB Board Exam Focus</span>
          </div>
        )}
        {item.visual && (
          <div className="mt-1">
            <ChemistryUnit10Visual type={item.visual} />
          </div>
        )}
      </div>
    </ChemistryQuestionCard>
  );
}

export function ChemistryUnit10Hub({ previewItem }: SchoolLessonHubProps) {
  const [active, setActive] = useState<ChemistryUnit10Module>('notes');
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [checked, setCheckedRaw] = useState<Record<number, boolean>>({});
  const [mcqSearch, setMcqSearch] = useState('');
  const chemistryBank = useChemistryMcqBank<ChemistryUnit10Bank>("g11-chem-c08", 10, previewItem);
  const CHEMISTRY_UNIT10_MCQS = chemistryBank.items;
  const setChecked = useChemistryCheckedSetter(setCheckedRaw, checked, selected, chemistryBank.check);


  const reset = () => {
    setSelected({});
    setChecked({});
  };

  const score = CHEMISTRY_UNIT10_MCQS.reduce(
    (total, q, index) => total + (checked[index + 1] && selected[index + 1] === q.correct ? 1 : 0),
    0
  );

  const filteredMcqs = CHEMISTRY_UNIT10_MCQS.map((q, idx) => ({ ...q, originalIndex: idx })).filter(
    (q) =>
      !mcqSearch ||
      q.question.toLowerCase().includes(mcqSearch.toLowerCase()) ||
      q.choices.some((c) => c.toLowerCase().includes(mcqSearch.toLowerCase()))
  );

  return <ChemistryPreviewContext.Provider value={Boolean(previewItem)}><ChemistryQuestionContext.Provider value={{ unit: 10, positions: chemistryBank.positions }}>{chemistryBank.error && <p role="alert" className="text-red-700">{chemistryBank.error}</p>}{((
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
              Grade 11 Chemistry · Unit 10
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3 w-3" /> Complete Master Lesson
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Chemistry of Metals
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
            Comprehensive study of metallurgical processes, occurrence of metals, alkali metals (Group 1),
            alkaline earth metals (Group 2), industrial extraction of sodium via Down&apos;s cell, important commercial
            compounds, solubility thermodynamics, and thermal stability trends.
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
              {CHEMISTRY_UNIT10_NOTES.length} Theoretical Sections
            </span>
            <span className="inline-flex items-center gap-2">
              <Calculator className="h-4 w-4 text-indigo-700" aria-hidden="true" />
              {CHEMISTRY_UNIT10_WORKED.length} Worked Numericals
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-slate-700">
              {CHEMISTRY_UNIT10_MCQS.length} MCQs · {CHEMISTRY_UNIT10_SHORT.length} Short · {CHEMISTRY_UNIT10_LONG.length} Long · {CHEMISTRY_UNIT10_ACTIVITIES.length} Activities
            </span>
          </div>
        </header>

        {/* Learning Module Cards Navigation */}
        <nav aria-label="Unit 10 learning modules" className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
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
              <span className="text-[10px] font-extrabold uppercase tracking-[.18em] opacity-70">UNIT 10</span>
              <span className="mt-2 block text-base font-bold">{m.label}</span>
              <span className="mt-1 block text-xs leading-5 opacity-90">{m.description}</span>
            </button>
          ))}
        </nav>

        {/* Tab Panel Content */}
        <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-live="polite">
          <div role="tablist" aria-label="Unit 10 modules" className="flex gap-1 overflow-x-auto border-b border-slate-200 p-2 bg-slate-50/50">
            {modules.map((m) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={active === m.id}
                aria-controls="u10-panel"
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

          <div id="u10-panel" role="tabpanel" className="min-w-0 p-4 sm:p-6 lg:p-8">

        {/* MODULE 1: NOTES */}
        {active === 'notes' && (
          <section className="mt-8 space-y-8" aria-label="Theoretical Notes">
            {CHEMISTRY_UNIT10_NOTES.map((section) => (
              <article
                key={section.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <header className="border-b border-slate-100 pb-4">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                    Section {section.number}
                  </span>
                  <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                    {section.title}
                  </h2>
                  <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <p className="font-bold text-slate-900 mb-1">Key Curriculum Learning Outcomes:</p>
                    <ul className="list-disc ml-4 space-y-0.5">
                      {section.learningOutcomes.map((lo, idx) => (
                        <li key={idx}>{lo}</li>
                      ))}
                    </ul>
                  </div>
                </header>

                {/* Section Specific Visual Embeds */}
                {section.id === 'metals-and-metallurgy' && (
                  <div className="space-y-6 my-6">
                    <ChemistryUnit10Visual type="reverberatory-furnace" />
                    <ChemistryUnit10Visual type="froth-floatation" />
                    <ChemistryUnit10Visual type="blast-furnace" />
                    <ChemistryUnit10Visual type="poling-process" />
                  </div>
                )}

                {section.id === 'alkali-metals' && (
                  <div className="my-6">
                    <ChemistryUnit10Visual type="downs-cell" />
                  </div>
                )}

                {section.id === 'alkaline-earth-metals' && (
                  <div className="my-6">
                    <ChemistryUnit10Visual type="cation-polarization" />
                  </div>
                )}

                <div className="mt-6 prose prose-slate max-w-none text-sm leading-relaxed text-slate-800 sm:text-base">
                  <MathRenderer content={section.content} />
                </div>
              </article>
            ))}
          </section>
        )}

        {/* MODULE 2: SOLVED EXAMPLES & NUMERICALS */}
        {active === 'numericals' && (
          <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" aria-label="Solved Examples and Numericals">
            <header className="border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl flex items-center gap-2">
                <Calculator className="h-6 w-6 text-blue-700" aria-hidden="true" />
                Solved Examples and Numericals
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Rigorous step-by-step mathematical working, Faraday&apos;s law calculations, hydrometallurgical stoichiometry, blast furnace slag mass balances, and solution thermodynamics.
              </p>
            </header>

            <div className="mt-6 space-y-6">
              {CHEMISTRY_UNIT10_WORKED.map((ex, idx) => (
                <article key={ex.number} className="rounded-2xl border border-blue-100 bg-blue-50/20 p-5 sm:p-6">
                  <span className="inline-block rounded-md bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-900 mb-2">
                    Worked Example {idx + 1} · {ex.title}
                  </span>
                  <h3 className="text-base font-bold text-slate-950 sm:text-lg mb-3">
                    <MathRenderer content={ex.question} />
                  </h3>
                  <div className="rounded-xl border border-blue-200 bg-white p-4 sm:p-5 text-sm leading-relaxed text-slate-800">
                    <MathRenderer content={ex.solution} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* MODULE 3: EXERCISES & PRACTICE */}
        {active === 'exercises' && (
          <section className="mt-8 space-y-8" aria-label="Exercises and Practice">
            {/* Subsection 1: Interactive MCQs */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <header className="border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                      Multiple Choice Questions (MCQs)
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      All 41 textbook questions across Section 10.1 (Metals) and Section 10.2/10.3 (Alkali & Alkaline Earth Metals).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset Quiz
                  </button>
                </div>

                {/* Score Banner and Search Bar */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <p className="text-sm font-bold text-emerald-950">
                    Progress: {Object.values(checked).filter(Boolean).length} of {CHEMISTRY_UNIT10_MCQS.length} answered
                    {Object.values(checked).some(Boolean) && ` · Score: ${score} / ${Object.values(checked).filter(Boolean).length}`}
                  </p>
                  <div className="relative min-w-[220px]">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search MCQs..."
                      value={mcqSearch}
                      onChange={(e) => setMcqSearch(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white py-1.5 pl-9 pr-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>
              </header>

              <div className="mt-6 space-y-6">
                {filteredMcqs.map((q) => {
                  const num = q.originalIndex + 1;
                  const isChecked = Boolean(checked[num]);
                  const sel = selected[num];
                  const outcome = getChemistryMcqOutcome(isChecked, sel, [q.correct]);

                  return (
                    <fieldset key={q.sourceItem} className="rounded-2xl border border-slate-200 p-5">
                      <legend className="px-2 text-sm font-bold leading-6 text-slate-950 sm:text-base">
                        Question {num}. <MathRenderer content={q.question} />
                      </legend>

                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {q.choices.map((choice, cIdx) => (
                          <ChemistryMcqOption
                            key={cIdx}
                            name={`u10-mcq-${num}`}
                            value={`${cIdx}`}
                            checked={isChecked}
                            selected={sel === cIdx}
                            isCorrect={cIdx === q.correct}
                            letter={String.fromCharCode(65 + cIdx)}
                            onChange={() => {
                              setSelected((s) => ({ ...s, [num]: cIdx }));
                              setChecked((s) => ({ ...s, [num]: false }));
                            }}
                          >
                            <MathRenderer content={choice} />
                          </ChemistryMcqOption>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          disabled={sel === undefined}
                          onClick={() => setChecked((s) => ({ ...s, [num]: true }))}
                          className="rounded-lg bg-emerald-800 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-900 disabled:opacity-50 transition-colors"
                        >
                          Check Answer
                        </button>
                        {isChecked && (
                          <ChemistryMcqFeedback
                            outcome={outcome}
                            explanation={q.explanation}
                            correctAnswer={`${String.fromCharCode(65 + q.correct)}. ${q.choices[q.correct]}`}
                          />
                        )}
                      </div>
                    </fieldset>
                  );
                })}
              </div>
            </article>

            {/* Subsection 2: Short Answer Questions */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <header className="border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  Descriptive Practice
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Short Answer Questions
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  All 31 textbook short answer questions (18 from Section 10.1 and 13 from Section 10.2/10.3), preserving every source subpart in faithful detail.
                </p>
              </header>

              <div className="mt-6 space-y-6">
                {CHEMISTRY_UNIT10_SHORT.map((item, idx) => (
                  <WrittenQuestion key={item.sourceId} item={item} index={idx} category="short" />
                ))}
              </div>
            </article>

            {/* Subsection 3: Long Answer Questions */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <header className="border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  Analytical Practice
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Long Answer Questions
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  All 10 textbook long answer questions (Q14 to Q23), covering furnace operations, solubility trends, reaction flowcharts, and blast furnace smelting.
                </p>
              </header>

              <div className="mt-6 space-y-6">
                {CHEMISTRY_UNIT10_LONG.map((item, idx) => (
                  <WrittenQuestion key={item.sourceId} item={item} index={idx} category="long" />
                ))}
              </div>
            </article>

            {/* Subsection 4: Independent Activities & Interactive Learning */}
            <article className="rounded-3xl border border-sky-200 bg-sky-50/30 p-6 shadow-sm sm:p-8">
              <header className="border-b border-sky-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-800">
                  Hands-On & Practical Science
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Activities & Interactive Learning
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  All 10 laboratory activities and practical explorations transcribed from the official textbook, complete with procedures, observations, and scientific conclusions.
                </p>
              </header>

              <div className="mt-6 space-y-5">
                {CHEMISTRY_UNIT10_ACTIVITIES.map((act) => (
                  <article key={act.number} className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-900">
                        Activity {act.number} · {act.title}
                      </span>
                      <span className="text-[11px] text-slate-500">{act.sourceRef}</span>
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-slate-950 sm:text-base">
                      <MathRenderer content={act.question} />
                    </h3>
                    <div className="mt-3 rounded-xl bg-sky-50/60 p-4 text-sm leading-relaxed text-slate-800">
                      <MathRenderer content={act.answer} />
                    </div>
                  </article>
                ))}
              </div>
            </article>
          </section>
        )}

        {/* MODULE 4: IMPORTANT QUESTIONS */}
        {active === 'important' && (
          <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" aria-label="Important Questions">
            <header className="border-b border-slate-100 pb-4">
              <span className="text-xs font-extrabold uppercase tracking-wider text-purple-800">
                Examination High-Yield Synthesis
              </span>
              <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                Important Questions for NEB Examinations
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Essential revision questions focused on thermodynamic solubility trends, Fajan&apos;s rule, Down&apos;s process mechanics, and comparative refining techniques.
              </p>
            </header>

            <div className="mt-6 space-y-6">
              {CHEMISTRY_UNIT10_IMPORTANT.map((item, idx) => (
                <article key={item.sourceId} className="rounded-2xl border border-purple-100 bg-purple-50/20 p-5 sm:p-6">
                  <span className="inline-block rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-900 mb-2">
                    Important Question {idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-slate-950 sm:text-lg mb-3">
                    <MathRenderer content={item.question} />
                  </h3>
                  {item.visual && (
                    <div className="mb-4">
                      <ChemistryUnit10Visual type={item.visual} />
                    </div>
                  )}
                  <div className="rounded-xl border border-purple-200 bg-white p-4 sm:p-5 text-sm leading-relaxed text-slate-800">
                    <MathRenderer content={item.answer || ''} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
          </div>
        </section>
      </div>
    </main>
  ))}</ChemistryQuestionContext.Provider></ChemistryPreviewContext.Provider>;
}
