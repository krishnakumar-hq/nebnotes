'use client';
import { ChemistryFigureForPrompt } from './ChemistryQuestionFigure';
import { useChemistryMcqBank, useChemistryCheckedSetter } from '../hooks/useChemistryMcqBank';
import { ChemistryPreviewContext, ChemistryQuestionContext } from './ChemistryMcqFeedback';
import type { SchoolLessonHubProps } from './SchoolLessonMcqs';
import type { ChemistryUnit17Bank } from '../../shared/data/chemistryUnit17Mcqs.server';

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
  Factory,
  Flame,
  Droplets,
  Layers
} from 'lucide-react';
import { CHEMISTRY_UNIT17_METADATA, CHEMISTRY_UNIT17_NOTES, CHEMISTRY_UNIT17_WORKED, CHEMISTRY_UNIT17_SHORT, CHEMISTRY_UNIT17_LONG, CHEMISTRY_UNIT17_ACTIVITIES, CHEMISTRY_UNIT17_IMPORTANT, ChemistryUnit17Module, ChemistryUnit17Question } from '../../shared/data/chemistryUnit17Learning';
import { ChemistryQuestionCard } from './ChemistryQuestionCard';
import { MathRenderer } from './MathRenderer';
import { ChemistryMcqFeedback, ChemistryMcqOption } from './ChemistryMcqFeedback';
import { getChemistryMcqOutcome } from '../lib/chemistryMcqFeedback';
import {
  ChemistryUnit17Visual,
  HaberProcessFlowsheetVisual,
  SolvayProcessFlowsheetVisual
} from './ChemistryUnit17Visuals';

const modules: { id: ChemistryUnit17Module; label: string; description: string; className: string }[] = [
  {
    id: 'notes',
    label: 'Notes',
    description: 'Comprehensive industrial flowsheets & chemical principles: Haber ammonia, Ostwald nitric acid, Contact sulphuric acid, Diaphragm cell caustic soda, Solvay soda ash, and chemical fertilizers.',
    className: 'border-sky-200 bg-sky-50 text-sky-950'
  },
  {
    id: 'numericals',
    label: 'Solved Stoichiometry & Analysis',
    description: 'Calculations covering Haber conversion, Ostwald stoichiometry, Contact oleum hydration, Faraday’s law in diaphragm electrolysis, and urea biuret percentages.',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-950'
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
    description: 'High-yield NEB examination focus covering Le Chatelier’s principle in Haber synthesis, oleum formation vs. acid fog, Solvay K2CO3 limitation, and biuret toxicity.',
    className: 'border-purple-200 bg-purple-50 text-purple-950'
  }
];

function WrittenQuestion({
  item,
  index,
  category
}: {
  item: ChemistryUnit17Question;
  index: number;
  category: 'short' | 'long' | 'important';
}) {
  return (
    <ChemistryQuestionCard
      id={`u17-${category}-${index + 1}`}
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

export function ChemistryUnit17Hub({ previewItem }: SchoolLessonHubProps) {
  const [active, setActive] = useState<ChemistryUnit17Module>('notes');
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [checked, setCheckedRaw] = useState<Record<number, boolean>>({});
  const [mcqSearch, setMcqSearch] = useState('');
  const chemistryBank = useChemistryMcqBank<ChemistryUnit17Bank>("g11-chem-c15", 17, previewItem);
  const CHEMISTRY_UNIT17_MCQS = chemistryBank.items;
  const setChecked = useChemistryCheckedSetter(setCheckedRaw, checked, selected, chemistryBank.check);


  const resetMcqs = () => {
    setSelected({});
    setChecked({});
  };

  const score = CHEMISTRY_UNIT17_MCQS.reduce(
    (total, q, index) => total + (checked[index + 1] && selected[index + 1] === q.correct ? 1 : 0),
    0
  );

  const filteredMcqs = CHEMISTRY_UNIT17_MCQS.map((q, idx) => ({ ...q, originalIndex: idx })).filter(
    (q) =>
      !mcqSearch ||
      q.question.toLowerCase().includes(mcqSearch.toLowerCase()) ||
      q.choices.some((c) => c.toLowerCase().includes(mcqSearch.toLowerCase()))
  );

  return <ChemistryPreviewContext.Provider value={Boolean(previewItem)}><ChemistryQuestionContext.Provider value={{ unit: 17, positions: chemistryBank.positions }}>{chemistryBank.error && <p role="alert" className="text-red-700">{chemistryBank.error}</p>}{((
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
              Grade 11 Chemistry · Unit 17
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3 w-3" /> Complete Master Lesson
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {CHEMISTRY_UNIT17_METADATA.title}
          </h1>
          <p className="mt-1 font-serif text-lg text-sky-950/80">
            {CHEMISTRY_UNIT17_METADATA.nepaliTitle}
          </p>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
            Master the six heavy industrial chemical manufactures of modern applied chemistry: the Haber-Bosch ammonia synthesis, Ostwald catalytic nitric acid process, Contact sulphuric acid process, Chlor-Alkali diaphragm cell electrolysis for sodium hydroxide, Solvay ammonia-soda process for sodium carbonate, and chemical fertilizers (primary NPK classification, superphosphates, and carbamide urea manufacture).
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
              {CHEMISTRY_UNIT17_NOTES.length} Theoretical Flowsheets
            </span>
            <span className="inline-flex items-center gap-2">
              <Calculator className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              {CHEMISTRY_UNIT17_WORKED.length} Worked Examples
            </span>
            <span className="inline-flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-700" aria-hidden="true" />
              {CHEMISTRY_UNIT17_MCQS.length} MCQs &amp; {CHEMISTRY_UNIT17_SHORT.length + CHEMISTRY_UNIT17_LONG.length} Written Questions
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
              {CHEMISTRY_UNIT17_NOTES.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="text-xs font-extrabold tracking-wider text-sky-800 uppercase">
                      Section {sec.lectureNumber <= 5 ? `17.1.${sec.lectureNumber}` : sec.lectureNumber === 6 ? '17.2' : '17.3'}
                    </span>
                    <span className="text-xs text-slate-500">CDC Grade 11 Applied Chemistry</span>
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
                      <ChemistryUnit17Visual type={sec.visual} />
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

          {/* MODULE 2: WORKED EXAMPLES */}
          {active === 'numericals' && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                    <Calculator className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-emerald-950">
                      Solved Industrial Stoichiometry &amp; Calculations
                    </h2>
                    <p className="text-xs sm:text-sm text-emerald-800 mt-1">
                      Comprehensive numerical calculations for Haber equilibrium yields, Ostwald acid volume conversions, Contact sulphur consumption, Faraday diaphragm electrolysis, Solvay mass balances, and urea biuret percentages.
                    </p>
                  </div>
                </div>
              </div>

              {CHEMISTRY_UNIT17_WORKED.map((ex, index) => (
                <div
                  key={ex.id}
                  id={ex.id}
                  className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Worked Example {index + 1}
                    </span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                      Industrial Process Stoichiometry
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg sm:text-xl font-bold text-slate-900">{ex.title}</h3>

                  <div className="mt-4 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Problem Statement</h4>
                    <div className="text-sm text-slate-800 leading-relaxed">
                      <MathRenderer content={ex.problem} />
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Step-by-Step Solution</h4>
                    {ex.steps.map((st, i) => (
                      <div key={i} className="text-sm text-slate-800 leading-relaxed pl-2 border-l-2 border-emerald-300">
                        <MathRenderer content={st} />
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-1">Final Result</h4>
                    <p className="text-sm font-semibold text-emerald-950">{ex.result}</p>
                    <p className="mt-1 text-xs text-emerald-800">{ex.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* MODULE 3: EXERCISES & PRACTICE */}
          {active === 'exercises' && (
            <div className="space-y-8">
              {/* SECTION A: MCQS */}
              <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">Section A</span>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">Multiple Choice Questions</h2>
                    <p className="text-xs text-slate-500 mt-1">
                      {CHEMISTRY_UNIT17_MCQS.length} Questions transcribed word-for-word from CDC curriculum textbook.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                      Score: {score} / {CHEMISTRY_UNIT17_MCQS.length}
                    </span>
                    <button
                      type="button"
                      onClick={resetMcqs}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Reset
                    </button>
                  </div>
                </div>

                {/* Inline Visual for MCQ 2 */}
                <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50/40 p-4">
                  <h4 className="text-xs font-bold text-sky-950 uppercase tracking-wider mb-2">
                    Reference Diagram for MCQ Question 2:
                  </h4>
                  <HaberProcessFlowsheetVisual />
                </div>

                {/* MCQ Search */}
                <div className="mt-4 relative">
                  <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={mcqSearch}
                    onChange={(e) => setMcqSearch(e.target.value)}
                    placeholder="Search MCQs by question or options..."
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-hidden"
                  />
                </div>

                {/* MCQ List */}
                <div className="mt-6 space-y-6">
                  {filteredMcqs.map((q) => {
                    const qIdx = q.originalIndex + 1;
                    const isChecked = checked[qIdx];
                    const chosen = selected[qIdx];
                    const outcome = getChemistryMcqOutcome(Boolean(isChecked), chosen, [q.correct]);

                    return (
                      <div
                        key={q.id}
                        id={q.id}
                        className="rounded-2xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5 text-sm"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-bold text-amber-800">MCQ {qIdx}</span>

                        </div>
                        <div className="mt-1 font-semibold text-slate-900">
                          <MathRenderer content={q.question} />
                          <ChemistryFigureForPrompt unit={17} question={q.question} figureId={'figureId' in q ? String(q.figureId || '') : undefined} />
                        </div>

                        {/* Options */}
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                          {q.choices.map((choice, cIdx) => (
                            <ChemistryMcqOption
                              key={cIdx}
                              name={`u17-mcq-${qIdx}`}
                              value={`${cIdx}`}
                              checked={Boolean(isChecked)}
                              selected={chosen === cIdx}
                              isCorrect={cIdx === q.correct}
                              letter={String.fromCharCode(65 + cIdx)}
                              onChange={() => {
                                setSelected((prev) => ({ ...prev, [qIdx]: cIdx }));
                                setChecked((prev) => ({ ...prev, [qIdx]: false }));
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
                              disabled={chosen === undefined}
                              onClick={() => setChecked((prev) => ({ ...prev, [qIdx]: true }))}
                              className="rounded-lg bg-sky-800 px-4 py-1.5 text-xs font-bold text-white hover:bg-sky-900 disabled:opacity-40 shadow-xs"
                            >
                              Check Answer
                            </button>
                          ) : (
                            <span className="text-xs font-semibold text-slate-500">Answer evaluated</span>
                          )}
                        </div>

                        {isChecked && (
                          <div className="mt-3">
                            <ChemistryMcqFeedback
                              outcome={outcome}
                              explanation={q.explanation}
                              correctAnswer={`${String.fromCharCode(65 + q.correct)}. ${q.choices[q.correct]}`}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION B: SHORT ANSWER QUESTIONS */}
              <div className="space-y-4">
                <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">Section B</span>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">Short Answer Questions</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Complete multi-part answers for all 11 textbook Short Answer Questions .
                  </p>
                </div>

                {/* Inline Solvay Diagram for Question 10 */}
                <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
                  <h4 className="text-sm font-bold text-sky-950 mb-2">
                    Reference Diagram for Short Answer Question 10 (Solvay Process Units A–E):
                  </h4>
                  <SolvayProcessFlowsheetVisual />
                </div>

                <div className="space-y-4">
                  {CHEMISTRY_UNIT17_SHORT.map((q, idx) => (
                    <WrittenQuestion key={q.id || idx} item={q} index={idx} category="short" />
                  ))}
                </div>
              </div>

              {/* SECTION C: LONG ANSWER QUESTIONS */}
              <div className="space-y-4">
                <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">Section C</span>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">Long Answer Questions</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Comprehensive technical answers for all 5 Long Answer Questions.
                  </p>
                </div>
                <div className="space-y-4">
                  {CHEMISTRY_UNIT17_LONG.map((q, idx) => (
                    <WrittenQuestion key={q.id || idx} item={q} index={idx + CHEMISTRY_UNIT17_SHORT.length} category="long" />
                  ))}
                </div>
              </div>

              {/* SECTION D: PROJECT WORK & FIELD ACTIVITIES */}
              <div className="space-y-4">
                <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">Section D</span>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    Project Work &amp; Industrial Synthesis Matrices
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Field investigations, comparative technical charts, and the 5-compound master industrial chemistry synthesis matrix.
                  </p>
                </div>
                {CHEMISTRY_UNIT17_ACTIVITIES.map((act) => (
                  <div key={act.id} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-800">{act.type}</span>
                      <span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
                        Curriculum Project
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-slate-900">{act.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-700 font-medium"><strong>Aim:</strong> {act.aim}</p>

                    <div className="mt-4 rounded-xl bg-slate-50 p-4 border border-slate-100">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Procedure</h4>
                      <ol className="list-decimal pl-5 space-y-1.5 text-xs text-slate-700">
                        {act.procedure.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="mt-4 rounded-xl bg-sky-50/60 p-4 border border-sky-100 text-xs text-slate-800">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900 mb-2">Technical Observations &amp; Comparison Table</h4>
                      <div className="overflow-x-auto">
                        <MathRenderer content={act.observations} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MODULE 4: IMPORTANT QUESTIONS */}
          {active === 'important' && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-purple-200 bg-purple-50/50 p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-sm">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-purple-950">
                      High-Yield NEB Board Examination Questions
                    </h2>
                    <p className="text-xs sm:text-sm text-purple-800 mt-1">
                      Curated examination focus covering Le Chatelier’s principle in Haber synthesis, oleum formation vs. acid fog, Solvay K2CO3 limitation, biuret phytotoxicity, and superphosphates.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {CHEMISTRY_UNIT17_IMPORTANT.map((q, idx) => (
                  <WrittenQuestion key={q.id || idx} item={q} index={idx} category="important" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  ))}</ChemistryQuestionContext.Provider></ChemistryPreviewContext.Provider>;
}
