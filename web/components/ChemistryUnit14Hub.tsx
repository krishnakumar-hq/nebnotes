'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, RotateCcw, Search, Sparkles, CheckCircle2, ChevronRight, Layers, Flame, Beaker } from 'lucide-react';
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
import {
  ChemistryUnit14Visual,
  OrbitalBondingInspector,
  MarkovnikovPeroxideSimulator,
  OzonolysisCleavageSimulator,
  TestTubeUnsaturationLab
} from './ChemistryUnit14Visuals';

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
    className: 'border-indigo-200 bg-indigo-50 text-indigo-950'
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

  const checkedCount = Object.values(checked).filter(Boolean).length;

  const filteredMcqs = CHEMISTRY_UNIT14_MCQS.map((q, idx) => ({ ...q, originalIndex: idx })).filter(
    (q) =>
      q.question.toLowerCase().includes(mcqSearch.toLowerCase()) ||
      q.choices.some((c) => c.toLowerCase().includes(mcqSearch.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#fbfaf5] text-slate-900 font-sans pb-16">
      {/* Top Banner Navigation */}
      <div className="border-b border-amber-100 bg-white/80 backdrop-blur-md sticky top-0 z-30 shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link
            href="/subjects/g11-sci-chem"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:text-teal-950 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Grade 11 Chemistry</span>
          </Link>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
            Unit 14 • Hydrocarbons
          </span>
        </div>
      </div>

      {/* Main Header Hero */}
      <header className="max-w-6xl mx-auto px-4 pt-8 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/70 text-teal-900 text-xs font-bold border border-teal-200">
              <Sparkles className="w-3.5 h-3.5 text-teal-700" />
              <span>Grade 11 Organic Chemistry</span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              {CHEMISTRY_UNIT14_METADATA.title}
            </h1>
            <p className="text-sm font-semibold text-slate-600 mt-1 font-nepali">
              {CHEMISTRY_UNIT14_METADATA.nepaliTitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs">
              <strong>{CHEMISTRY_UNIT14_METADATA.totalSections}</strong> Theory Sections
            </span>
            <span className="bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs">
              <strong>{CHEMISTRY_UNIT14_METADATA.totalWorkedExamples}</strong> Worked Mechanisms
            </span>
            <span className="bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs">
              <strong>{CHEMISTRY_UNIT14_METADATA.totalMcqs}</strong> MCQs
            </span>
            <span className="bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs">
              <strong>{CHEMISTRY_UNIT14_METADATA.totalShortAnswer + CHEMISTRY_UNIT14_METADATA.totalLongAnswer}</strong> Exercises
            </span>
          </div>
        </div>

        {/* 4-Tab Navigation Selector */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {modules.map((m) => {
            const isActive = active === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActive(m.id)}
                className={`flex flex-col p-3 rounded-2xl border text-left transition-all ${
                  isActive
                    ? 'border-teal-500 bg-white ring-2 ring-teal-400 shadow-md scale-[1.02]'
                    : 'border-slate-200 bg-white/70 hover:bg-white hover:border-slate-300'
                }`}
              >
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Module</span>
                <span className={`text-base font-extrabold mt-0.5 ${isActive ? 'text-teal-900' : 'text-slate-800'}`}>
                  {m.label}
                </span>
                <span className="text-[11px] text-slate-500 mt-1 line-clamp-1">{m.description}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Body */}
      <main className="max-w-6xl mx-auto px-4 mt-2">
        {/* MODULE 1: THEORETICAL NOTES */}
        {active === 'notes' && (
          <div className="space-y-6">
            {CHEMISTRY_UNIT14_NOTES.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-8 shadow-xs"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                  <span className="text-xs font-extrabold tracking-wider text-teal-700 uppercase">
                    Section {sec.number}
                  </span>
                  <span className="text-xs text-slate-500">CDC Grade 11 Chemistry</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">{sec.title}</h2>

                {/* Core Learning Outcomes */}
                <div className="my-4 rounded-2xl bg-teal-50/60 border border-teal-100 p-4">
                  <h3 className="text-xs font-bold text-teal-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-700" />
                    Key Curriculum Learning Outcomes
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-700">
                    {sec.learningOutcomes.map((lo, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-teal-600 font-bold">•</span>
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

                {/* Markdown Theory Content with MathRenderer */}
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
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 sm:p-5">
              <h2 className="text-lg font-bold text-indigo-950 flex items-center gap-2">
                <Calculator className="h-5 w-5 text-indigo-700" />
                Solved Analytical Reactions, Retrosyntheses & Mechanisms
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                Step-by-step chemical deductions demonstrating molar mass bar diagram conversions, Markovnikov vs. Kharasch additions, retrosynthetic ozonolysis double-bond determinations, and multi-step synthesis from methane to ethyne/ethene.
              </p>
            </div>

            {CHEMISTRY_UNIT14_WORKED.map((w) => (
              <div
                key={w.id}
                className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                    Worked Reaction Example {w.number}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">Step-by-Step Analytical Working</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-2">{w.title}</h3>

                <div className="mt-3 rounded-2xl bg-slate-50 p-4 border border-slate-200/80 text-sm text-slate-800">
                  <strong className="block text-xs uppercase tracking-wider text-slate-600 mb-1">Problem Statement:</strong>
                  <MathRenderer content={w.problem} />
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                    <span className="font-bold text-slate-700 block mb-1">Given Information:</span>
                    <ul className="space-y-1 text-slate-600">
                      {w.givenData.map((g, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-indigo-600 font-bold">•</span>
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                    <span className="font-bold text-slate-700 block mb-1">Governing Principle / Rule:</span>
                    <p className="font-mono text-indigo-900">{w.formula}</p>
                  </div>
                </div>

                {/* Steps */}
                <div className="mt-4 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Step-by-Step Deduction:</span>
                  <div className="rounded-2xl bg-indigo-50/30 border border-indigo-100 p-4 space-y-2 text-xs sm:text-sm text-slate-800">
                    {w.steps.map((st, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="rounded-full bg-indigo-200/80 px-2 py-0.5 text-[11px] font-bold text-indigo-900">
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
            <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Section A • Objective Assessment</span>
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
                            className="rounded-lg bg-teal-700 px-4 py-1.5 text-xs font-bold text-white hover:bg-teal-800 disabled:opacity-40 shadow-xs"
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

            {/* Practical Project Work */}
            <section className="rounded-3xl border border-teal-200 bg-white p-5 sm:p-7 shadow-xs">
              <div className="flex items-center gap-2 border-b border-teal-100 pb-3">
                <Beaker className="h-5 w-5 text-teal-700" />
                <div>
                  <span className="text-xs font-bold text-teal-800 uppercase tracking-wider">Curriculum Project Work</span>
                  <h3 className="text-lg font-bold text-slate-900">Daily Life Hydrocarbon Classification Inventory (Textbook p. 642)</h3>
                </div>
              </div>
              <div className="mt-4 prose prose-slate max-w-none text-xs sm:text-sm">
                <p className="font-semibold text-slate-700">{CHEMISTRY_UNIT14_ACTIVITIES[0].question}</p>
                <div className="mt-3">
                  <MathRenderer content={CHEMISTRY_UNIT14_ACTIVITIES[0].answer} />
                </div>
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
      </main>
    </div>
  );
}
