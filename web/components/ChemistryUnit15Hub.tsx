'use client';
import { useChemistryMcqBank, useChemistryCheckedSetter } from '../hooks/useChemistryMcqBank';
import { ChemistryPreviewContext, ChemistryQuestionContext } from './ChemistryMcqFeedback';
import type { SchoolLessonHubProps } from './SchoolLessonMcqs';
import type { ChemistryUnit15Bank } from '../../shared/data/chemistryUnit15Mcqs.server';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  RotateCcw,
  Search,
  Sparkles,
  CheckCircle2,
  Award,
  Beaker,
  ShieldAlert
} from 'lucide-react';
import { CHEMISTRY_UNIT15_METADATA, CHEMISTRY_UNIT15_NOTES, CHEMISTRY_UNIT15_WORKED, CHEMISTRY_UNIT15_SHORT, CHEMISTRY_UNIT15_LONG, CHEMISTRY_UNIT15_ACTIVITIES, CHEMISTRY_UNIT15_IMPORTANT, ChemistryUnit15Module, ChemistryUnit15Question } from '../../shared/data/chemistryUnit15Learning';
import { ChemistryQuestionCard } from './ChemistryQuestionCard';
import { MathRenderer } from './MathRenderer';
import { ChemistryMcqFeedback, ChemistryMcqOption } from './ChemistryMcqFeedback';
import { getChemistryMcqOutcome } from '../lib/chemistryMcqFeedback';
import {
  ChemistryUnit15Visual,
  HistogramMoleculeExplorer
} from './ChemistryUnit15Visuals';

const modules: { id: ChemistryUnit15Module; label: string; description: string; className: string }[] = [
  {
    id: 'notes',
    label: 'Notes',
    description: 'Comprehensive CDC curriculum notes across benzene, aromaticity, Hückel’s (4n+2)π rule, SEAr mechanisms, and orienting effects.',
    className: 'border-sky-200 bg-sky-50 text-sky-950'
  },
  {
    id: 'numericals',
    label: 'Solved Mechanisms & Analysis',
    description: 'Step-by-step reaction mechanisms, Hückel rule deductions, Friedel–Crafts acylation routes, and side-chain oxidations.',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-950'
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    description: '10 interactive textbook MCQs, 5 short answer questions, 6 comprehensive long answer questions & practical project work.',
    className: 'border-amber-200 bg-amber-50 text-amber-950'
  },
  {
    id: 'important',
    label: 'Important Questions',
    description: 'High-yield NEB examination focus covering benzene preparation, nitration mechanism, halogen anomaly, and chemical distinctions.',
    className: 'border-purple-200 bg-purple-50 text-purple-950'
  }
];

function WrittenQuestion({
  item,
  index,
  category
}: {
  item: ChemistryUnit15Question;
  index: number;
  category: 'short' | 'long' | 'important';
}) {
  return (
    <ChemistryQuestionCard
      id={`u15-${category}-${index + 1}`}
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

export function ChemistryUnit15Hub({ previewItem }: SchoolLessonHubProps) {
  const [active, setActive] = useState<ChemistryUnit15Module>('notes');
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [checked, setCheckedRaw] = useState<Record<number, boolean>>({});
  const [mcqSearch, setMcqSearch] = useState('');
  const chemistryBank = useChemistryMcqBank<ChemistryUnit15Bank>("g11-chem-c13", 15, previewItem);
  const CHEMISTRY_UNIT15_MCQS = chemistryBank.items;
  const setChecked = useChemistryCheckedSetter(setCheckedRaw, checked, selected, chemistryBank.check);


  const resetMcqs = () => {
    setSelected({});
    setChecked({});
  };

  const score = CHEMISTRY_UNIT15_MCQS.reduce(
    (total, q, index) => total + (checked[index + 1] && selected[index + 1] === q.correct ? 1 : 0),
    0
  );

  const filteredMcqs = CHEMISTRY_UNIT15_MCQS.map((q, idx) => ({ ...q, originalIndex: idx })).filter(
    (q) =>
      !mcqSearch ||
      q.question.toLowerCase().includes(mcqSearch.toLowerCase()) ||
      q.choices.some((c) => c.toLowerCase().includes(mcqSearch.toLowerCase()))
  );

  return <ChemistryPreviewContext.Provider value={Boolean(previewItem)}><ChemistryQuestionContext.Provider value={{ unit: 15, positions: chemistryBank.positions }}>{chemistryBank.error && <p role="alert" className="text-red-700">{chemistryBank.error}</p>}{((
    <main className="chemistry-unit17-hub min-h-screen overflow-x-clip bg-[#fbfaf5] pb-16 text-slate-800">
      <div className="mx-auto w-full px-3.5 py-7 sm:px-6 lg:px-8">
        <Link
          href="/subjects/g11-sci-chem"
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-800 hover:text-sky-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Chemistry units
        </Link>

        {/* Hero Header */}
        <header className="chemistry-unit17-hero mt-5 rounded-[2rem] border border-sky-100 bg-[linear-gradient(118deg,#f0f9ff_0%,#f8fafc_58%,#fefce8_100%)] p-6 shadow-sm sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-sky-900 shadow-xs">
              Grade 11 Chemistry · Unit 15
            </span>
            <span className="chemistry-unit17-complete-badge inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3 w-3" /> Complete Master Lesson
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {CHEMISTRY_UNIT15_METADATA.title}
          </h1>
          <p className="mt-1 font-serif text-lg text-sky-950/80">
            {CHEMISTRY_UNIT15_METADATA.nepaliTitle}
          </p>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
            Complete curriculum mastery of aromatic hydrocarbons and arenes: benzene structure and Kekulé proposal, resonance hybrid and 150.6 kJ/mol stabilization energy, Hückel’s (4n+2)π rule of aromaticity, laboratory and industrial syntheses, 3-stage electrophilic aromatic substitution (SEAr) mechanism, activating ortho/para vs deactivating meta directive influences, halogen directing anomaly, addition/oxidation reactions, and petrochemical applications.
          </p>

          <div className="chemistry-unit17-meta mt-5 flex flex-wrap gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
              {CHEMISTRY_UNIT15_NOTES.length} Theoretical Sections
            </span>
            <span className="inline-flex items-center gap-2">
              <Calculator className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              {CHEMISTRY_UNIT15_WORKED.length} Worked Mechanisms
            </span>
            <span className="inline-flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-700" aria-hidden="true" />
              {CHEMISTRY_UNIT15_MCQS.length} MCQs &amp; {CHEMISTRY_UNIT15_SHORT.length + CHEMISTRY_UNIT15_LONG.length} Written Questions
            </span>
          </div>
        </header>

        {/* Module Navigation Tabs */}
        <nav aria-label="Learning modules" className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m, idx) => {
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
                    Module {idx + 1}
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

        {/* Main Content Body */}
        <div className="mt-8">
          {/* MODULE 1: THEORETICAL NOTES */}
          {active === 'notes' && (
            <div className="space-y-6">
              {CHEMISTRY_UNIT15_NOTES.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="text-xs font-extrabold tracking-wider text-sky-800 uppercase">
                      Section 15.{sec.lectureNumber}
                    </span>
                    <span className="text-xs text-slate-500">CDC Grade 11 Chemistry</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">{sec.title}</h2>

                  {/* Core Learning Outcomes */}
                  <div className="my-4 rounded-2xl bg-sky-50/60 border border-sky-100 p-4">
                    <h3 className="text-xs font-bold text-sky-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-sky-700" />
                      Key Curriculum Learning Outcomes
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-700">
                      {sec.learningOutcomes.map((lo, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-sky-600 font-bold">•</span>
                          <span>{lo}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Visual Injection */}
                  {sec.visual && (
                    <div className="my-6">
                      <ChemistryUnit15Visual type={sec.visual as any} />
                    </div>
                  )}

                  {/* Theory Content with MathRenderer */}
                  <div className="prose prose-slate max-w-none text-slate-800 text-sm sm:text-base leading-relaxed">
                    <MathRenderer content={sec.content} />
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* MODULE 2: SOLVED MECHANISMS & WORKED EXAMPLES */}
          {active === 'numericals' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4 sm:p-5">
                <h2 className="text-lg font-bold text-emerald-950 flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-emerald-700" />
                  Solved Mechanisms, Aromaticity Proofs &amp; Syntheses
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Rigorous chemical deductions demonstrating Hückel’s (4n+2)π evaluation, nitration rate-determining steps, Friedel–Crafts rearrangement avoidance, side-chain oxidations with alkaline KMnO₄, and synthetic directive sequences.
                </p>
              </div>

              {CHEMISTRY_UNIT15_WORKED.map((w, idx) => (
                <div
                  key={w.id}
                  className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                      Worked Reaction Example {idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">Step-by-Step Analytical Working</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mt-2">{w.title}</h3>

                  <div className="mt-3 rounded-2xl bg-slate-50 p-4 border border-slate-200 text-sm text-slate-800">
                    <strong className="block text-xs uppercase tracking-wider text-slate-600 mb-1">Problem Statement:</strong>
                    <MathRenderer content={w.problem} />
                  </div>

                  {/* Steps */}
                  <div className="mt-4 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Step-by-Step Deduction:</span>
                    <div className="rounded-2xl bg-emerald-50/30 border border-emerald-100 p-4 space-y-2 text-xs sm:text-sm text-slate-800">
                      {w.steps.map((st, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="rounded-full bg-emerald-200/80 px-2 py-0.5 text-[11px] font-bold text-emerald-900">
                            {i + 1}
                          </span>
                          <div className="flex-1">
                            <MathRenderer content={st} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Final Result */}
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs sm:text-sm text-emerald-950 flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">Final Verified Chemical Deduction:</span>
                      <MathRenderer content={w.result} />
                    </div>
                  </div>

                  {w.explanation && (
                    <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs text-slate-700">
                      <strong className="text-slate-900 block mb-1">Pedagogical Explanation:</strong>
                      <MathRenderer content={w.explanation} />
                    </div>
                  )}

                  {w.note && (
                    <p className="mt-2 text-xs text-slate-500 italic">
                      💡 <strong>Curriculum Note:</strong> {w.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* MODULE 3: EXERCISES & PRACTICE */}
          {active === 'exercises' && (
            <div className="space-y-8">
              {/* Interactive MCQs Section */}
              <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800">Section A • Objective Assessment</span>
                    <h3 className="text-xl font-extrabold text-slate-900">Textbook Multiple Choice Questions (1MCQ practice)</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-900 border border-amber-200">
                      Score: <strong>{score}</strong> / {CHEMISTRY_UNIT15_MCQS.length}
                    </div>
                    <button
                      type="button"
                      onClick={resetMcqs}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 shadow-2xs"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  </div>
                </div>

                {/* MCQ Search Filter */}
                <div className="mt-4 relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Filter MCQs by arene, reaction, or rule..."
                    value={mcqSearch}
                    onChange={(e) => setMcqSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                {/* MCQ List */}
                <div className="mt-5 space-y-5">
                  {filteredMcqs.map((q) => {
                    const qNum = q.originalIndex + 1;
                    const isChecked = checked[qNum];
                    const userChoice = selected[qNum];
                    const outcome = getChemistryMcqOutcome(Boolean(isChecked), userChoice, [q.correct]);

                    return (
                      <div
                        key={q.id}
                        className="rounded-2xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5 text-sm"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-bold text-amber-800">MCQ {qNum}</span>

                        </div>
                        <div className="mt-1 font-semibold text-slate-900">
                          <MathRenderer content={q.question} />
                        </div>

                        {/* Options */}
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                          {q.choices.map((choice, cIdx) => (
                            <ChemistryMcqOption
                              key={cIdx}
                              name={`u15-mcq-${qNum}`}
                              value={`${cIdx}`}
                              checked={Boolean(isChecked)}
                              selected={userChoice === cIdx}
                              isCorrect={cIdx === q.correct}
                              letter={String.fromCharCode(65 + cIdx)}
                              onChange={() => {
                                setSelected((prev) => ({ ...prev, [qNum]: cIdx }));
                                setChecked((prev) => ({ ...prev, [qNum]: false }));
                              }}
                            >
                              <MathRenderer content={choice} />
                            </ChemistryMcqOption>
                          ))}
                        </div>

                        {/* Action & Feedback */}
                        <div className="mt-3 flex items-center justify-between">
                          {!isChecked ? (
                            <button
                              type="button"
                              disabled={userChoice === undefined}
                              onClick={() => setChecked((prev) => ({ ...prev, [qNum]: true }))}
                              className="rounded-lg bg-sky-800 px-4 py-1.5 text-xs font-bold text-white hover:bg-sky-900 disabled:opacity-40 shadow-xs"
                            >
                              Check Answer
                            </button>
                          ) : (
                            <span className="text-xs font-semibold text-slate-500">Answer evaluated</span>
                          )}
                        </div>

                        {isChecked && (
                          <ChemistryMcqFeedback
                            outcome={outcome}
                            explanation={q.explanation}
                            correctAnswer={`${String.fromCharCode(65 + q.correct)}. ${q.choices[q.correct]}`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Short Answer Questions */}
              <section className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Section B • Conceptual Reasoning</span>
                  <h3 className="text-xl font-bold text-slate-900">Textbook Short Answer Questions (5 Questions)</h3>
                </div>
                <div className="space-y-4">
                  {CHEMISTRY_UNIT15_SHORT.map((item, idx) => (
                    <WrittenQuestion key={item.sourceId} item={item} index={idx} category="short" />
                  ))}
                </div>
              </section>

              {/* Long Answer Questions */}
              <section className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Section C • Comprehensive Derivations</span>
                  <h3 className="text-xl font-bold text-slate-900">Textbook Long Answer Questions (6 Questions)</h3>
                </div>
                {/* Visual Explorer for Long Question 1 */}
                <div className="mb-4">
                  <HistogramMoleculeExplorer />
                </div>
                <div className="space-y-4">
                  {CHEMISTRY_UNIT15_LONG.map((item, idx) => (
                    <WrittenQuestion key={item.sourceId} item={item} index={idx} category="long" />
                  ))}
                </div>
              </section>

              {/* Practical Project Work & Activities */}
              <section className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Section D • Experimental Investigations</span>
                  <h3 className="text-xl font-bold text-slate-900">Textbook Curriculum Project Works (2 Projects)</h3>
                </div>

                {CHEMISTRY_UNIT15_ACTIVITIES.map((act, aIdx) => (
                  <article key={act.id} className="rounded-3xl border border-sky-200 bg-white p-5 sm:p-7 shadow-xs">
                    <div className="flex items-center gap-2 border-b border-sky-100 pb-3">
                      <Beaker className="h-5 w-5 text-sky-700" />
                      <div>
                        <span className="text-xs font-bold text-sky-800 uppercase tracking-wider">Project Work {aIdx + 1}</span>
                        <h3 className="text-lg font-bold text-slate-900">{act.title}</h3>
                      </div>
                    </div>
                    <div className="mt-4 space-y-4 text-xs sm:text-sm text-slate-700">
                      <div className="rounded-xl bg-sky-50/50 border border-sky-100 p-4">
                        <strong className="text-sky-950 block text-xs uppercase tracking-wider mb-1">Aim &amp; Objective:</strong>
                        <p>{act.aim}</p>
                      </div>
                      <div>
                        <strong className="text-slate-900 block text-xs uppercase tracking-wider mb-2">Experimental &amp; Investigation Steps:</strong>
                        <ol className="list-decimal list-inside space-y-1.5 pl-1">
                          {act.procedure.map((step, sIdx) => (
                            <li key={sIdx}>{step}</li>
                          ))}
                        </ol>
                      </div>
                      <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                        <strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1">Observations &amp; Scientific Deductions:</strong>
                        <MathRenderer content={act.observations} />
                      </div>
                      {act.safetyNote && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-amber-900">
                          <strong>Safety &amp; Health Precaution:</strong> {act.safetyNote}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </section>
            </div>
          )}

          {/* MODULE 4: IMPORTANT HIGH-YIELD QUESTIONS */}
          {active === 'important' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-4 sm:p-5">
                <h2 className="text-lg font-bold text-purple-950 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-700" />
                  NEB Board Examination High-Yield Focus
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Carefully selected revision questions targeting past NEB board patterns: sodium benzoate decarboxylation, nitronium ion generation, Friedel–Crafts acylation advantages, halogen directive anomaly, and chemical distinctions between arenes and alkenes.
                </p>
              </div>

              <div className="space-y-4">
                {CHEMISTRY_UNIT15_IMPORTANT.map((item, idx) => (
                  <WrittenQuestion key={item.sourceId} item={item} index={idx} category="important" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  ))}</ChemistryQuestionContext.Provider></ChemistryPreviewContext.Provider>;
}
