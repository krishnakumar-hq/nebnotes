'use client';
import { useChemistryMcqBank, useChemistryCheckedSetter } from '../hooks/useChemistryMcqBank';
import { ChemistryPreviewContext, ChemistryQuestionContext } from './ChemistryMcqFeedback';
import type { SchoolLessonHubProps } from './SchoolLessonMcqs';
import type { ChemistryUnit13Bank } from '../../shared/data/chemistryUnit13Mcqs.server';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, RotateCcw, Search, Sparkles, CheckCircle2, ChevronRight, Layers } from 'lucide-react';
import { CHEMISTRY_UNIT13_METADATA, CHEMISTRY_UNIT13_NOTES, CHEMISTRY_UNIT13_WORKED, CHEMISTRY_UNIT13_SHORT, CHEMISTRY_UNIT13_LONG, CHEMISTRY_UNIT13_ACTIVITIES, CHEMISTRY_UNIT13_IMPORTANT, ChemistryUnit13Module, ChemistryUnit13Question } from '../../shared/data/chemistryUnit13Learning';
import { ChemistryQuestionCard } from './ChemistryQuestionCard';
import { MathRenderer } from './MathRenderer';
import { ChemistryMcqFeedback, ChemistryMcqOption } from './ChemistryMcqFeedback';
import { getChemistryMcqOutcome } from '../lib/chemistryMcqFeedback';
import {
  ChemistryUnit13Visual,
  IupacNomenclatureVisual,
  LassaignesTestVisual,
  IsomerismClassificationVisual,
  BondFissionMechanismVisual
} from './ChemistryUnit13Visuals';

const modules: { id: ChemistryUnit13Module; label: string; description: string; className: string }[] = [
  {
    id: 'notes',
    label: 'Notes',
    description: 'Comprehensive CDC curriculum notes across IUPAC naming, Lassaigne\'s test, isomerism, and reaction mechanisms.',
    className: 'border-sky-200 bg-sky-50 text-sky-950'
  },
  {
    id: 'numericals',
    label: 'Solved Examples & Analysis',
    description: 'Step-by-step structural IUPAC derivations, hetero-element deductions, and isomerism calculations.',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-950'
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    description: '15 interactive textbook MCQs, 15 short answer questions, 7 long answer questions & practical project work.',
    className: 'border-amber-200 bg-amber-50 text-amber-950'
  },
  {
    id: 'important',
    label: 'Important Questions',
    description: 'Focused NEB board examination review, reaction mechanisms, and high-yield electronic displacement questions.',
    className: 'border-purple-200 bg-purple-50 text-purple-950'
  }
];

function WrittenQuestion({
  item,
  index,
  category
}: {
  item: ChemistryUnit13Question;
  index: number;
  category: 'short' | 'long' | 'important';
}) {
  return (
    <ChemistryQuestionCard
      id={`u13-${category}-${index + 1}`}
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
      </div>
    </ChemistryQuestionCard>
  );
}

export function ChemistryUnit13Hub({ previewItem }: SchoolLessonHubProps) {
  const [active, setActive] = useState<ChemistryUnit13Module>('notes');
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [checked, setCheckedRaw] = useState<Record<number, boolean>>({});
  const [mcqSearch, setMcqSearch] = useState('');
  const chemistryBank = useChemistryMcqBank<ChemistryUnit13Bank>("g11-chem-c11", 13, previewItem);
  const CHEMISTRY_UNIT13_MCQS = chemistryBank.items;
  const setChecked = useChemistryCheckedSetter(setCheckedRaw, checked, selected, chemistryBank.check);


  const resetMcqs = () => {
    setSelected({});
    setChecked({});
  };

  const score = CHEMISTRY_UNIT13_MCQS.reduce(
    (total, q, index) => total + (checked[index + 1] && selected[index + 1] === q.correct ? 1 : 0),
    0
  );

  const checkedCount = Object.values(checked).filter(Boolean).length;

  const filteredMcqs = CHEMISTRY_UNIT13_MCQS.map((q, idx) => ({ ...q, originalIndex: idx })).filter(
    (q) =>
      !mcqSearch ||
      q.question.toLowerCase().includes(mcqSearch.toLowerCase()) ||
      q.choices.some((c) => c.toLowerCase().includes(mcqSearch.toLowerCase()))
  );

  return <ChemistryPreviewContext.Provider value={Boolean(previewItem)}><ChemistryQuestionContext.Provider value={{ unit: 13, positions: chemistryBank.positions }}>{chemistryBank.error && <p role="alert" className="text-red-700">{chemistryBank.error}</p>}{((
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
              Grade 11 Chemistry · Unit 13
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3 w-3" /> Complete Master Lesson
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Fundamental Principle of Organic Chemistry
          </h1>
          <p className="mt-1 font-serif text-lg text-amber-950/80">
            {CHEMISTRY_UNIT13_METADATA.nepaliTitle}
          </p>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
            Master the systematic IUPAC nomenclature architecture up to six carbon atoms, qualitative elemental detection of nitrogen, sulphur, and halogens by Lassaigne’s sodium fusion test, structural isomerism (chain, position, functional, metamerism, tautomerism), geometrical (cis/trans) and optical isomerism (chirality and enantiomers), and introductory reaction mechanisms with inductive and resonance electronic effects.
          </p>

          <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-slate-700">
            <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-2xs">
              7 Curriculum Sections
            </span>
            <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-2xs">
              6 Worked Examples
            </span>
            <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-2xs">
              {CHEMISTRY_UNIT13_MCQS.length} Interactive MCQs
            </span>
            <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-2xs">
              15 Short Answer Qs
            </span>
            <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-2xs">
              7 Long Answer Qs
            </span>
            <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-2xs">
              2 Practical Projects
            </span>
          </div>
        </header>

        {/* 4 Navigation Modules */}
        <nav className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3" aria-label="Learning Modules">
          {modules.map((m) => {
            const isActive = active === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActive(m.id)}
                className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? `${m.className} ring-2 ring-sky-500/30 shadow-md font-semibold`
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/80'
                }`}
              >
                <span className="text-sm font-bold sm:text-base">{m.label}</span>
                <span className="mt-1 line-clamp-2 text-xs opacity-80">{m.description}</span>
              </button>
            );
          })}
        </nav>

        {/* MODULE 1: THEORETICAL NOTES */}
        {active === 'notes' && (
          <section className="mt-8 space-y-8">
            {/* Visual Highlight: IUPAC Interactive Breakdown */}
            <IupacNomenclatureVisual />

            {CHEMISTRY_UNIT13_NOTES.map((section) => (
              <article
                key={section.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                    Section {section.number}
                  </span>
                  <span className="text-xs text-slate-400">CDC Grade 11 Chemistry</span>
                </div>

                <h2 className="mt-3 text-2xl font-bold text-slate-950 sm:text-3xl">
                  {section.title}
                </h2>

                {section.learningOutcomes && (
                  <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50/50 p-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-900">
                      Learning Outcomes:
                    </span>
                    <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-sky-950">
                      {section.learningOutcomes.map((lo, i) => (
                        <li key={i}>{lo}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 prose prose-slate max-w-none text-sm leading-relaxed text-slate-700 sm:text-base">
                  <MathRenderer content={section.content} />
                </div>

                {/* Section Specific Visual Accompaniments */}
                {section.number === '13.2' && <LassaignesTestVisual />}
                {section.number === '13.5' && <IsomerismClassificationVisual />}
                {section.number === '13.6' && <BondFissionMechanismVisual />}
              </article>
            ))}
          </section>
        )}

        {/* MODULE 2: SOLVED EXAMPLES & NUMERICALS */}
        {active === 'numericals' && (
          <section className="mt-8 space-y-6">
            <header className="rounded-3xl border border-indigo-200 bg-indigo-50/40 p-6 shadow-sm sm:p-8">
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-800">
                Analytical Practice & Derivations
              </span>
              <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                Step-by-Step Solved Structural Examples
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Six fully worked scientific examples walking through parent-chain locant derivation, en-yne numbering priorities, Lassaigne\&apos;s elemental deduction, isomer enumeration, cis-trans geometry validation, and inductive acid-strength ordering.
              </p>
            </header>

            <div className="grid gap-6">
              {CHEMISTRY_UNIT13_WORKED.map((ex) => (
                <article
                  key={ex.id}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-900">
                      Example {ex.number}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{ex.title}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-slate-900 sm:text-xl">
                    <MathRenderer content={ex.problem} />
                  </h3>

                  <div className="mt-4 space-y-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-4 text-xs sm:text-sm">
                    <div>
                      <span className="font-bold text-slate-700">Given Data & Structure:</span>
                      <ul className="mt-1 list-inside list-disc text-slate-600">
                        {ex.givenData.map((g, i) => (
                          <li key={i}>{g}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold text-slate-700">Governing Principle:</span>
                      <p className="mt-0.5 font-mono text-indigo-900">{ex.formula}</p>
                    </div>

                    <div>
                      <span className="font-bold text-slate-700">Stepwise Reasoning:</span>
                      <ol className="mt-1 list-inside list-decimal space-y-1 text-slate-700">
                        {ex.steps.map((st, i) => (
                          <li key={i}>{st}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                      <span className="font-bold text-emerald-900">Verified Result:</span>
                      <p className="mt-1 font-bold text-emerald-950 sm:text-base">{ex.result}</p>
                    </div>

                    {ex.note && (
                      <p className="text-xs text-slate-500 italic">
                        ★ <strong>Note:</strong> {ex.note}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* MODULE 3: EXERCISES & PRACTICE */}
        {active === 'exercises' && (
          <section className="mt-8 space-y-8">
            {/* Subsection 1: Interactive MCQs */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <header className="border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  Self-Assessment Quiz
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Textbook Multiple Choice Questions
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  All 15 complete textbook multiple choice questions with immediate interactive feedback, detailed scientific rationales, and option explanations.
                </p>

                {/* Score & Reset Controls */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                  <span className="text-sm font-bold text-amber-950">
                    Checked {checkedCount} of {CHEMISTRY_UNIT13_MCQS.length} questions • Score: {score} correct
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={resetMcqs}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 shadow-2xs hover:bg-amber-50 transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset Quiz
                    </button>
                  </div>
                </div>

                {/* Search / Filter */}
                <div className="mt-4 relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={mcqSearch}
                    onChange={(e) => setMcqSearch(e.target.value)}
                    placeholder="Search MCQs by keyword, reagent, or compound..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2 pl-9 pr-4 text-xs text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </header>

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

                      <div className="mt-2 text-sm font-semibold text-slate-900 sm:text-base">
                        <MathRenderer content={q.question} />
                      </div>

                      {/* Choices */}
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {q.choices.map((choice, cIdx) => (
                          <ChemistryMcqOption
                            key={cIdx}
                            name={`u13-mcq-${num}`}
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

            {/* Subsection 2: Short Answer Questions */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <header className="border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  Theoretical & Analytical Practice
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Short Answer Questions
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  All 15 complete textbook short-answer questions, covering IUPAC definitions, urea detection chemistry, electrophiles/nucleophiles, and structural isomerism.
                </p>
              </header>

              <div className="mt-6 space-y-6">
                {CHEMISTRY_UNIT13_SHORT.map((item, idx) => (
                  <WrittenQuestion key={item.sourceId} item={item} index={idx} category="short" />
                ))}
              </div>
            </article>

            {/* Subsection 3: Long Answer Questions */}
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <header className="border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  Comprehensive Synthesis
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Long Answer Questions
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  All 7 textbook long-answer questions, featuring eight systematic IUPAC naming derivations, Lassaigne\&apos;s laboratory report, and resonance structures.
                </p>
              </header>

              <div className="mt-6 space-y-6">
                {CHEMISTRY_UNIT13_LONG.map((item, idx) => (
                  <WrittenQuestion key={item.sourceId} item={item} index={idx} category="long" />
                ))}
              </div>
            </article>

            {/* Subsection 4: Project Work */}
            <article className="rounded-3xl border border-sky-200 bg-sky-50/30 p-6 shadow-sm sm:p-8">
              <header className="border-b border-sky-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-800">
                  Practical Science & Field Projects
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  Project Work & Chart Assignments
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Both prescribed laboratory projects transcribed from curriculum guidelines with complete, high-precision solution charts.
                </p>
              </header>

              <div className="mt-6 space-y-6">
                {CHEMISTRY_UNIT13_ACTIVITIES.map((act) => (
                  <article key={act.number} className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
                    <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-900">
                      Project {act.number} • {act.title}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-slate-900">
                      {act.question}
                    </h3>
                    <div className="mt-4 prose prose-slate max-w-none text-sm text-slate-700">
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
          <section className="mt-8 space-y-6">
            <header className="rounded-3xl border border-purple-200 bg-purple-50/40 p-6 shadow-sm sm:p-8">
              <span className="text-xs font-extrabold uppercase tracking-wider text-purple-800">
                Examination Focus & High-Yield Synthesis
              </span>
              <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                Important Questions for NEB Board Exam
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Six critical conceptual synthesis questions derived directly from official NEB specification grids, covering inductive acid-strength ordering, ortho/para directing effects, bond fission thermodynamics, and racemic optical compensation.
              </p>
            </header>

            <div className="space-y-6">
              {CHEMISTRY_UNIT13_IMPORTANT.map((item, idx) => (
                <WrittenQuestion key={item.sourceId} item={item} index={idx} category="important" />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  ))}</ChemistryQuestionContext.Provider></ChemistryPreviewContext.Provider>;
}
