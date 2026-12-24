'use client';
import { useChemistryMcqBank, useChemistryCheckedSetter } from '../hooks/useChemistryMcqBank';
import { ChemistryPreviewContext, ChemistryQuestionContext } from './ChemistryMcqFeedback';
import type { SchoolLessonHubProps } from './SchoolLessonMcqs';
import type { ChemistryUnit12Bank } from '../../shared/data/chemistryUnit12Mcqs.server';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, RotateCcw, Search, Sparkles, Award } from 'lucide-react';
import { CHEMISTRY_UNIT12_ACTIVITIES, CHEMISTRY_UNIT12_IMPORTANT, CHEMISTRY_UNIT12_LONG, CHEMISTRY_UNIT12_NOTES, CHEMISTRY_UNIT12_SHORT, CHEMISTRY_UNIT12_WORKED, ChemistryUnit12Module, ChemistryUnit12Question } from '../../shared/data/chemistryUnit12Learning';
import { ChemistryQuestionCard } from './ChemistryQuestionCard';
import {
  ChemistryMcqFeedback,
  ChemistryMcqOption,
  getChemistryMcqOutcome
} from './ChemistryMcqFeedback';
import { MathRenderer } from './MathRenderer';
import { ChemistryUnit12Visual } from './ChemistryUnit12Visuals';

const modules: { id: ChemistryUnit12Module; label: string; description: string; className: string }[] = [
  {
    id: 'notes',
    label: 'Notes & Theory',
    description: 'Vital Force Theory, carbon tetracovalency, classification, functional groups, and cracking.',
    className: 'bg-sky-50/70 border-sky-200 text-sky-950'
  },
  {
    id: 'numericals',
    label: 'Solved Examples & Numericals',
    description: 'Empirical and molecular formula calculations, vapor density, and octane rating problems.',
    className: 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    description: 'Interactive MCQs and complete written practice.',
    className: 'bg-amber-50/70 border-amber-200 text-amber-950'
  },
  {
    id: 'important',
    label: 'Important Questions',
    description: 'High-yield NEB board exam questions, reaction mechanisms, and distinction matrices.',
    className: 'bg-purple-50/70 border-purple-200 text-purple-950'
  }
];

function WrittenQuestion({
  item,
  index,
  category
}: {
  item: ChemistryUnit12Question;
  index: number;
  category: 'short' | 'long';
}) {
  return (
    <ChemistryQuestionCard
      id={`u12-${category}-${index + 1}`}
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
          <div className="mt-2">
            <ChemistryUnit12Visual type={item.visual} />
          </div>
        )}
      </div>
    </ChemistryQuestionCard>
  );
}

export function ChemistryUnit12Hub({ previewItem }: SchoolLessonHubProps) {
  const [active, setActive] = useState<ChemistryUnit12Module>('notes');
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [checked, setCheckedRaw] = useState<Record<number, boolean>>({});
  const [mcqSearch, setMcqSearch] = useState('');
  const chemistryBank = useChemistryMcqBank<ChemistryUnit12Bank>("g11-chem-c10", 12, previewItem);
  const CHEMISTRY_UNIT12_MCQS = chemistryBank.items;
  const setChecked = useChemistryCheckedSetter(setCheckedRaw, checked, selected, chemistryBank.check);


  const reset = () => {
    setSelected({});
    setChecked({});
  };

  const score = CHEMISTRY_UNIT12_MCQS.reduce(
    (total, q, index) => total + (checked[index + 1] && selected[index + 1] === q.correct ? 1 : 0),
    0
  );

  const filteredMcqs = CHEMISTRY_UNIT12_MCQS.map((q, idx) => ({ ...q, originalIndex: idx })).filter(
    (q) =>
      !mcqSearch ||
      q.question.toLowerCase().includes(mcqSearch.toLowerCase()) ||
      q.choices.some((c) => c.toLowerCase().includes(mcqSearch.toLowerCase()))
  );

  return <ChemistryPreviewContext.Provider value={Boolean(previewItem)}><ChemistryQuestionContext.Provider value={{ unit: 12, positions: chemistryBank.positions }}>{chemistryBank.error && <p role="alert" className="text-red-700">{chemistryBank.error}</p>}{((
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
              Grade 11 Chemistry · Unit 12
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3 w-3" /> Complete Master Lesson
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Basic Concept of Organic Chemistry
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
            Foundational concepts of organic chemistry: Vital Force Theory and Wöhler&apos;s synthesis, unique characteristics of carbon, tetracovalency and catenation, classification of organic compounds, alkyl and functional groups, homologous series, chemical formulae, cracking, reforming (platforming), engine knocking, and octane/cetane fuel ratings.
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
              {CHEMISTRY_UNIT12_NOTES.length} Theoretical Sections
            </span>
            <span className="inline-flex items-center gap-2">
              <Calculator className="h-4 w-4 text-indigo-700" aria-hidden="true" />
              {CHEMISTRY_UNIT12_WORKED.length} Worked Numericals
            </span>
            <span className="inline-flex items-center gap-2">
              <Award className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              {CHEMISTRY_UNIT12_MCQS.length} MCQs &amp; {CHEMISTRY_UNIT12_SHORT.length + CHEMISTRY_UNIT12_LONG.length} Written Questions
            </span>
          </div>
        </header>

        {/* Module Navigation Tabs */}
        <nav aria-label="Learning modules" className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => {
            const isCurrent = active === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActive(m.id)}
                className={`group rounded-2xl border p-4 text-left transition-all ${
                  isCurrent
                    ? `${m.className} shadow-md ring-2 ring-sky-500/30`
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Module {modules.indexOf(m) + 1}
                  </span>
                  {isCurrent && <span className="h-2 w-2 rounded-full bg-sky-600" />}
                </div>
                <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-sky-900">
                  {m.label}
                </h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {m.description}
                </p>
              </button>
            );
          })}
        </nav>

        {/* MODULE 1: THEORETICAL NOTES */}
        {active === 'notes' && (
          <section className="mt-8 space-y-8" aria-label="Notes and Theory">
            {CHEMISTRY_UNIT12_NOTES.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <span className="rounded-md bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-900">
                    Section {section.number}
                  </span>
                  <span className="text-xs font-medium text-slate-500">CDC Nepal Curriculum</span>
                </div>

                <h2 className="mt-4 text-xl font-bold text-slate-950 sm:text-2xl">
                  {section.title}
                </h2>

                {/* Section Interactive Visuals */}
                {section.id === 'tetracovalency-and-catenation' && (
                  <div className="my-6">
                    <ChemistryUnit12Visual type="tetracovalency" />
                  </div>
                )}
                {section.id === 'classification-of-organic-compounds' && (
                  <div className="my-6">
                    <ChemistryUnit12Visual type="classification" />
                  </div>
                )}
                {section.id === 'alkyl-functional-groups-homology' && (
                  <div className="my-6">
                    <ChemistryUnit12Visual type="functional-groups" />
                  </div>
                )}
                {section.id === 'cracking-reforming-fuel-quality' && (
                  <div className="my-6 space-y-6">
                    <ChemistryUnit12Visual type="cracking-reforming" />
                    <ChemistryUnit12Visual type="octane-cetane" />
                  </div>
                )}

                {/* Learning Outcomes */}
                <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50/50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-sky-900">
                    Core Learning Outcomes
                  </h3>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                    {section.learningOutcomes.map((lo, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-sky-600 font-bold">•</span>
                        <span>{lo}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Body Content */}
                <div className="mt-6 text-sm leading-7 text-slate-800">
                  <MathRenderer content={section.content} />
                </div>
              </article>
            ))}
          </section>
        )}

        {/* MODULE 2: SOLVED EXAMPLES & NUMERICALS */}
        {active === 'numericals' && (
          <section className="mt-8 space-y-6" aria-label="Solved Examples and Numericals">
            <header className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-6 sm:p-8">
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                Stoichiometric Calculations & Derivations
              </span>
              <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                Solved Numerical Examples
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Step-by-step mathematical procedures for determining empirical and molecular formulae, combustion analysis calculations, and binary fuel octane ratings.
              </p>
            </header>

            {CHEMISTRY_UNIT12_WORKED.map((ex) => (
              <article
                key={ex.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900">
                    Worked Example {ex.number}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{ex.title}</span>
                </div>

                <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm font-semibold text-slate-900">
                  <MathRenderer content={ex.problem} />
                </div>

                {/* Given Data and Formula */}
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Given Data</h4>
                    <ul className="mt-2 space-y-1 text-xs text-slate-700">
                      {ex.givenData.map((d, i) => (
                        <li key={i}>• {d}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Key Formula</h4>
                    <p className="mt-2 text-xs font-mono text-emerald-900">
                      <MathRenderer content={ex.formula} />
                    </p>
                  </div>
                </div>

                {/* Step-by-Step Solution */}
                <div className="mt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Detailed Steps</h4>
                  <ol className="mt-2 space-y-2 rounded-xl bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-800">
                    {ex.steps.map((st, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-bold text-emerald-800">{i + 1}.</span>
                        <span><MathRenderer content={st} /></span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Final Result */}
                <div className="mt-4 rounded-xl border border-emerald-300 bg-emerald-50 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900">Final Result</h4>
                  <p className="mt-1 text-sm font-bold text-emerald-950">
                    <MathRenderer content={ex.result} />
                  </p>
                  {ex.note && (
                    <p className="mt-2 text-xs text-emerald-800">
                      <strong>Check: </strong> {ex.note}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </section>
        )}

        {/* MODULE 3: EXERCISES & PRACTICE */}
        {active === 'exercises' && (
          <section className="mt-8 space-y-10" aria-label="Exercises and Practice">
            {/* PART 1: MULTIPLE CHOICE QUESTIONS */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                    Textbook Assessment
                  </span>
                  <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                    Multiple Choice Questions
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 border border-amber-200">
                    Score: {score} / {CHEMISTRY_UNIT12_MCQS.length}
                  </span>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>
              </header>

              {/* Search Bar */}
              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search questions or choices..."
                  value={mcqSearch}
                  onChange={(e) => setMcqSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 pl-9 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
                />
              </div>

              {/* MCQs List */}
              <div className="mt-6 space-y-6">
                {filteredMcqs.map((q) => {
                  const num = q.originalIndex + 1;
                  const isChecked = checked[num];
                  const sel = selected[num];
                  const outcome = getChemistryMcqOutcome(Boolean(isChecked), sel, [q.correct]);

                  return (
                    <article
                      key={q.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-amber-800">Question {num}</span>

                      </div>

                      <h3 className="mt-2 text-sm font-bold text-slate-950 sm:text-base">
                        <MathRenderer content={q.question} />
                      </h3>

                      {/* Choices */}
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {q.choices.map((choice, cIdx) => (
                          <ChemistryMcqOption
                            key={cIdx}
                            name={`u12-mcq-${num}`}
                            value={`${cIdx}`}
                            checked={Boolean(isChecked)}
                            selected={sel === cIdx}
                            isCorrect={cIdx === q.correct}
                            letter={String.fromCharCode(65 + cIdx)}
                            onChange={() => {
                              setSelected((prev) => ({ ...prev, [num]: cIdx }));
                              setChecked((prev) => ({ ...prev, [num]: false }));
                            }}
                          >
                            <MathRenderer content={choice} />
                          </ChemistryMcqOption>
                        ))}
                      </div>

                      {/* Action & Feedback */}
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          disabled={sel === undefined}
                          onClick={() => setChecked((prev) => ({ ...prev, [num]: true }))}
                          className="rounded-xl bg-amber-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-amber-800 disabled:opacity-40 transition-colors"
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
                    </article>
                  );
                })}
              </div>
            </article>

            {/* PART 2: SHORT ANSWER QUESTIONS */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <header className="border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  CDC Textbook Exercises
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Short Answer Questions
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  All 16 short answer questions transcribed faithfully with complete subparts and scientific explanations.
                </p>
              </header>

              <div className="mt-4 divide-y divide-slate-100">
                {CHEMISTRY_UNIT12_SHORT.map((item, idx) => (
                  <WrittenQuestion
                    key={item.sourceId}
                    item={item}
                    index={idx}
                    category="short"
                  />
                ))}
              </div>
            </article>

            {/* PART 3: LONG ANSWER QUESTIONS */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <header className="border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  CDC Comprehensive Problems
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Long Answer Questions
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  All 8 comprehensive long-form questions covering tetracovalency, knocking, homologous series, and functional group tables.
                </p>
              </header>

              <div className="mt-4 divide-y divide-slate-100">
                {CHEMISTRY_UNIT12_LONG.map((item, idx) => (
                  <WrittenQuestion
                    key={item.sourceId}
                    item={item}
                    index={idx}
                    category="long"
                  />
                ))}
              </div>
            </article>

            {/* PART 4: ACTIVITIES & PROJECT WORK */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <header className="border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-800">
                  Hands-On & Practical Science
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Activities &amp; Project Work
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Practical experiments, molecular models, detection of carbon and hydrogen, and official project work.
                </p>
              </header>

              <div className="mt-6 space-y-5">
                {CHEMISTRY_UNIT12_ACTIVITIES.map((act) => (
                  <article key={act.number} className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-900">
                        Activity {act.number} · {act.title}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">CDC Practical Unit</span>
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
                Essential revision questions focused on catenation thermodynamics, cracking vs platforming, TEL anti-knocking chemistry, and empirical formula derivations.
              </p>
            </header>

            <div className="mt-6 space-y-6">
              {CHEMISTRY_UNIT12_IMPORTANT.map((item, idx) => (
                <article key={item.sourceId} className="rounded-2xl border border-purple-100 bg-purple-50/20 p-5 sm:p-6">
                  <span className="inline-block rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-900 mb-2">
                    Important Question {idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-slate-950 sm:text-lg mb-3">
                    <MathRenderer content={item.question} />
                  </h3>
                  <div className="rounded-xl border border-purple-200 bg-white p-4 sm:p-5 text-sm leading-relaxed text-slate-800">
                    <MathRenderer content={item.answer || ''} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  ))}</ChemistryQuestionContext.Provider></ChemistryPreviewContext.Provider>;
}
