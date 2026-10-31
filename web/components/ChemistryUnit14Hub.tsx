'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, RotateCcw, Search, Sparkles, CheckCircle2, Award, Beaker } from 'lucide-react';
import {
  CHEMISTRY_UNIT14_METADATA,
  CHEMISTRY_UNIT14_NOTES,
  CHEMISTRY_UNIT14_WORKED,
  CHEMISTRY_UNIT14_MCQS,
  CHEMISTRY_UNIT14_SHORT,
  CHEMISTRY_UNIT14_LONG,
  CHEMISTRY_UNIT14_ACTIVITIES,
  CHEMISTRY_UNIT14_IMPORTANT,
  ChemistryUnit14Module,
  ChemistryUnit14Question
} from '../../shared/data/chemistryUnit14Learning';
import { ChemistryQuestionCard } from './ChemistryQuestionCard';
import { MathRenderer } from './MathRenderer';
import { ChemistryMcqFeedback, ChemistryMcqOption } from './ChemistryMcqFeedback';
import { getChemistryMcqOutcome } from '../lib/chemistryMcqFeedback';
import { ChemistryUnit14Visual } from './ChemistryUnit14Visuals';

const modules: { id: ChemistryUnit14Module; label: string; description: string; className: string }[] = [
  {
    id: 'notes',
    label: 'Notes',
    description: 'Comprehensive CDC curriculum notes across alkanes, alkenes, alkynes, unsaturation tests, and Kolbe electrolysis.',
    className: 'border-sky-200 bg-sky-50 text-sky-950'
  },
  {
    id: 'numericals',
    label: 'Solved Reactions & Analysis',
    description: 'Step-by-step reaction mechanisms, Markovnikov/peroxide regioselectivity, retrosynthetic ozonolysis, and hydrocarbon synthesis.',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-950'
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    description: '10 interactive textbook MCQs, 11 short answer questions, 5 long answer questions & practical project work.',
    className: 'border-amber-200 bg-amber-50 text-amber-950'
  },
  {
    id: 'important',
    label: 'Important Questions',
    description: 'High-yield NEB examination review covering Markovnikov mechanism, alkyne acidity, Kolbe electrolysis, and distinctions.',
    className: 'border-purple-200 bg-purple-50 text-purple-950'
  }
];

function AlkaneMassesBarChart() {
  return (
    <div className="my-3 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-sky-100">
        <span className="text-xs font-bold text-sky-900 uppercase tracking-wider">
          Molecular Mass Comparison of Adjacent Homologues
        </span>
        <span className="text-[11px] font-semibold text-slate-500">Curriculum Hydrocarbon Classification Chart</span>
      </div>
      <div className="flex justify-center">
        <svg
          viewBox="0 0 340 180"
          className="w-full max-w-sm h-auto"
          role="img"
          aria-label="Bar chart showing molecular masses: Compound A = 16 g/mol, Compound B = 30 g/mol, Compound C = 44 g/mol with step difference of 14 g/mol"
        >
          <line x1="50" y1="20" x2="310" y2="20" stroke="#e2e8f0" strokeDasharray="3 3" />
          <line x1="50" y1="55" x2="310" y2="55" stroke="#e2e8f0" strokeDasharray="3 3" />
          <line x1="50" y1="90" x2="310" y2="90" stroke="#e2e8f0" strokeDasharray="3 3" />
          <line x1="50" y1="125" x2="310" y2="125" stroke="#e2e8f0" strokeDasharray="3 3" />
          
          <text x="42" y="24" textAnchor="end" fontSize="10" fill="#64748b" fontWeight="600">50</text>
          <text x="42" y="59" textAnchor="end" fontSize="10" fill="#64748b" fontWeight="600">38</text>
          <text x="42" y="94" textAnchor="end" fontSize="10" fill="#64748b" fontWeight="600">25</text>
          <text x="42" y="129" textAnchor="end" fontSize="10" fill="#64748b" fontWeight="600">12</text>
          <text x="42" y="153" textAnchor="end" fontSize="10" fill="#64748b" fontWeight="600">0</text>

          <line x1="50" y1="150" x2="310" y2="150" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="50" y1="20" x2="50" y2="150" stroke="#94a3b8" strokeWidth="1.5" />

          <rect x="75" y="108.4" width="45" height="41.6" rx="4" fill="#0284c7" />
          <text x="97.5" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">16</text>
          <text x="97.5" y="165" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">A (CH₄)</text>

          <rect x="155" y="72" width="45" height="78" rx="4" fill="#0d9488" />
          <text x="177.5" y="65" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">30</text>
          <text x="177.5" y="165" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">B (C₂H₆)</text>

          <rect x="235" y="35.6" width="45" height="114.4" rx="4" fill="#6366f1" />
          <text x="257.5" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4338ca">44</text>
          <text x="257.5" y="165" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">C (C₃H₈)</text>

          <text x="136" y="95" textAnchor="middle" fontSize="9" fontWeight="700" fill="#d97706">+14 u</text>
          <text x="216" y="60" textAnchor="middle" fontSize="9" fontWeight="700" fill="#d97706">+14 u</text>
        </svg>
      </div>
      <div className="mt-2 text-center text-xs text-slate-600 font-medium">
        <MathRenderer content="Constant homologous mass increment: $\Delta M = 14\text{ u}$ ($-\mathrm{CH}_2-$ unit), matching alkane series formula $\mathrm{C}_n\mathrm{H}_{2n+2}$." />
      </div>
    </div>
  );
}

function WrittenQuestion({
  item,
  index,
  category
}: {
  item: ChemistryUnit14Question;
  index: number;
  category: 'short' | 'long' | 'important';
}) {
  return (
    <ChemistryQuestionCard
      id={`u14-${category}-${index + 1}`}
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

export function ChemistryUnit14Hub() {
  const [active, setActive] = useState<ChemistryUnit14Module>('notes');
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [mcqSearch, setMcqSearch] = useState('');

  const resetMcqs = () => {
    setSelected({});
    setChecked({});
  };

  const score = CHEMISTRY_UNIT14_MCQS.reduce(
    (total, q, index) => total + (checked[index + 1] && selected[index + 1] === q.correct ? 1 : 0),
    0
  );

  const filteredMcqs = CHEMISTRY_UNIT14_MCQS.map((q, idx) => ({ ...q, originalIndex: idx })).filter(
    (q) =>
      !mcqSearch ||
      q.question.toLowerCase().includes(mcqSearch.toLowerCase()) ||
      q.choices.some((c) => c.toLowerCase().includes(mcqSearch.toLowerCase()))
  );

  return (
    <main className="min-h-screen overflow-x-clip bg-[#fbfaf5] pb-16 text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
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
              Grade 11 Chemistry · Unit 14
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3 w-3" /> Complete Master Lesson
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {CHEMISTRY_UNIT14_METADATA.title}
          </h1>
          <p className="mt-1 font-serif text-lg text-sky-950/80">
            {CHEMISTRY_UNIT14_METADATA.nepaliTitle}
          </p>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
            Comprehensive curriculum coverage of saturated and unsaturated aliphatic hydrocarbons: alkanes, alkenes, and alkynes. Structure, isomerism, laboratory and industrial preparations, Kolbe&apos;s electrolytic decarboxylation, electrophilic additions, Markovnikov and anti-Markovnikov regioselectivity, peroxide mechanism thermodynamics, ozonolysis oxidative cleavage, acidic terminal acetylenes, and chemical tests for unsaturation.
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
              {CHEMISTRY_UNIT14_NOTES.length} Theoretical Sections
            </span>
            <span className="inline-flex items-center gap-2">
              <Calculator className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              {CHEMISTRY_UNIT14_WORKED.length} Worked Reactions
            </span>
            <span className="inline-flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-700" aria-hidden="true" />
              {CHEMISTRY_UNIT14_MCQS.length} MCQs &amp; {CHEMISTRY_UNIT14_SHORT.length + CHEMISTRY_UNIT14_LONG.length} Written Questions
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
              {CHEMISTRY_UNIT14_NOTES.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="text-xs font-extrabold tracking-wider text-sky-800 uppercase">
                      Section 14.{sec.lectureNumber}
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
                      <ChemistryUnit14Visual type={sec.visual as any} />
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

          {/* MODULE 2: SOLVED REACTIONS & WORKED EXAMPLES */}
          {active === 'numericals' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4 sm:p-5">
                <h2 className="text-lg font-bold text-emerald-950 flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-emerald-700" />
                  Solved Analytical Reactions, Retrosyntheses &amp; Mechanisms
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Step-by-step chemical deductions demonstrating molar mass bar diagram conversions, Markovnikov vs. Kharasch additions, retrosynthetic ozonolysis double-bond determinations, and multi-step synthesis from methane to ethyne/ethene.
                </p>
              </div>

              {CHEMISTRY_UNIT14_WORKED.map((w, idx) => (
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
                    <h3 className="text-xl font-extrabold text-slate-900">Textbook Multiple Choice Questions (MCQs)</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-900 border border-amber-200">
                      Score: <strong>{score}</strong> / {CHEMISTRY_UNIT14_MCQS.length}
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
                    placeholder="Filter MCQs by reaction, reagent, or rule..."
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
                          <span className="text-[11px] text-slate-400">{q.sourceId}</span>
                        </div>
                        <div className="mt-1 font-semibold text-slate-900">
                          <MathRenderer content={q.question} />
                        </div>
                        {qNum === 2 && <AlkaneMassesBarChart />}

                        {/* Options */}
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                          {q.choices.map((choice, cIdx) => (
                            <ChemistryMcqOption
                              key={cIdx}
                              name={`u14-mcq-${qNum}`}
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
                  <h3 className="text-xl font-bold text-slate-900">Textbook Short Answer Questions (11 Questions)</h3>
                </div>
                <div className="space-y-4">
                  {CHEMISTRY_UNIT14_SHORT.map((item, idx) => (
                    <WrittenQuestion key={item.sourceId} item={item} index={idx} category="short" />
                  ))}
                </div>
              </section>

              {/* Long Answer Questions */}
              <section className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Section C • Comprehensive Derivations</span>
                  <h3 className="text-xl font-bold text-slate-900">Textbook Long Answer Questions (5 Questions)</h3>
                </div>
                <div className="space-y-4">
                  {CHEMISTRY_UNIT14_LONG.map((item, idx) => (
                    <WrittenQuestion key={item.sourceId} item={item} index={idx} category="long" />
                  ))}
                </div>
              </section>

              {/* Practical Project Work & Activities */}
              <section className="rounded-3xl border border-sky-200 bg-white p-5 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 border-b border-sky-100 pb-3">
                  <Beaker className="h-5 w-5 text-sky-700" />
                  <div>
                    <span className="text-xs font-bold text-sky-800 uppercase tracking-wider">Curriculum Project Work &amp; Laboratory Activities</span>
                    <h3 className="text-lg font-bold text-slate-900">{CHEMISTRY_UNIT14_ACTIVITIES[0].title}</h3>
                  </div>
                </div>
                <div className="mt-4 space-y-4 text-xs sm:text-sm text-slate-700">
                  <div className="rounded-xl bg-sky-50/50 border border-sky-100 p-4">
                    <strong className="text-sky-950 block text-xs uppercase tracking-wider mb-1">Aim &amp; Objective:</strong>
                    <p>{CHEMISTRY_UNIT14_ACTIVITIES[0].aim}</p>
                  </div>
                  <div>
                    <strong className="text-slate-900 block text-xs uppercase tracking-wider mb-2">Experimental Procedure:</strong>
                    <ol className="list-decimal list-inside space-y-1.5 pl-1">
                      {CHEMISTRY_UNIT14_ACTIVITIES[0].procedure.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                    <strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1">Observations &amp; Classification Analysis:</strong>
                    <MathRenderer content={CHEMISTRY_UNIT14_ACTIVITIES[0].observations} />
                  </div>
                  {CHEMISTRY_UNIT14_ACTIVITIES[0].safetyNote && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-amber-900">
                      <strong>Safety &amp; Environmental Precaution:</strong> {CHEMISTRY_UNIT14_ACTIVITIES[0].safetyNote}
                    </div>
                  )}
                </div>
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
                  Carefully selected revision questions targeting past NEB board patterns, Markovnikov mechanisms, alkyne acidity comparisons, retrosynthetic ozonolysis double-bond localization, and Kolbe electrolysis half-reactions.
                </p>
              </div>

              <div className="space-y-4">
                {CHEMISTRY_UNIT14_IMPORTANT.map((item, idx) => (
                  <WrittenQuestion key={item.sourceId} item={item} index={idx} category="important" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
