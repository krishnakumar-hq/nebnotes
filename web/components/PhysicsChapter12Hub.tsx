'use client';

import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { usePhysicsLessonMcqs } from '../hooks/usePhysicsLessonMcqs';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  PHYSICS_CHAPTER12_METADATA,
  PHYSICS_CHAPTER12_NOTES,
  PHYSICS_CHAPTER12_WORKED_EXAMPLES,
  PHYSICS_CHAPTER12_PROJECT_WORK,
  PHYSICS_CHAPTER12_EXERCISES_WRITTEN,
  PHYSICS_CHAPTER12_REVISION_CONCEPTS,
  PhysicsChapter12Module,
} from '../../shared/data/physicsChapter12Learning';
import { MathRenderer } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import {
  ThermalConductionSlabAnimation,
  SearlesApparatusConductionSVG,
  FerryBlackBodyCavitySVG,
  SeaAndLandBreezeSVG,
} from './PhysicsChapter12Visuals';
import { analyticsTracker } from '../lib/analytics/tracker';
import {
  BookOpen,
  Calculator,
  HelpCircle,
  Sparkles,
  CheckCircle2,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Check,
  X,
  Flame,
} from 'lucide-react';

interface ModuleTab {
  id: PhysicsChapter12Module;
  label: string;
  icon: React.ElementType;
  desc: string;
}

const MODULE_TABS: ModuleTab[] = [
  {
    id: 'notes',
    label: 'Notes & Theory',
    icon: BookOpen,
    desc: 'Thermal conduction, Fourier law, Searle apparatus, convection, black body radiation, Stefan-Boltzmann law & solar constant',
  },
  {
    id: 'numericals',
    label: 'Solved Examples',
    icon: Calculator,
    desc: '6 verified step-by-step textbook worked examples covering conduction rates, temperature gradients, radiation and Stefan law',
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    icon: HelpCircle,
    desc: '15 interactive MCQs, 9 comprehensive written problems (Q15-Q23) & CDC Project Work 12.1',
  },
  {
    id: 'important',
    label: 'Revision & Key Topics',
    icon: Sparkles,
    desc: '5 high-yield revision cards, core thermodynamic laws, radiation comparisons, and solar constant formulas',
  },
];

export function PhysicsChapter12Hub({ previewItem }: { previewItem?: ManagedSiteContent }) {
  const { items: PHYSICS_CHAPTER12_MCQS, check: checkLessonMcq, error: lessonMcqError } = usePhysicsLessonMcqs('g11-phy-c12', previewItem);
  const [activeModule, setActiveModule] = useState<PhysicsChapter12Module>('notes');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedMcqs, setCheckedMcqs] = useState<Record<string, boolean>>({});
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({});
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  const breadcrumbItems = useMemo(
    () => [
      { label: 'Home', href: '/' },
      { label: 'Subjects', href: '/subjects' },
      { label: 'Grade 11 Physics', href: '/subjects/g11-sci-physics' },
      { label: 'Chapter 12: Rate of Heat Flow', href: '/subjects/g11-sci-physics/chapters/g11-phy-c12' },
    ],
    [],
  );

  const toggleQuestion = (id: string) => {
    setExpandedQuestions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectAnswer = (mcqId: string, choiceIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [mcqId]: choiceIdx }));
    setCheckedMcqs((prev) => ({ ...prev, [mcqId]: false }));
  };

  const handleCheckAnswer = async (mcqId: string) => {
    const selected = selectedAnswers[mcqId];
    if (selected !== undefined && await checkLessonMcq(mcqId, selected)) handleCheckAnswerLocal(mcqId);
  };

  const handleCheckAnswerLocal = (mcqId: string) => {
    setCheckedMcqs((prev) => ({ ...prev, [mcqId]: true }));
    const sel = selectedAnswers[mcqId];
    if (sel !== undefined) {
      if (!previewItem && mcqId.startsWith('mcq-')) analyticsTracker.trackMcqAttempt({
        questionId: `phy-c12-${mcqId}`,
        selectedOption: String(sel),
        timeTakenMs: 0,
        context: { educationLevel: 'school', subjectId: 'physics', unitId: 'chapter-12', topicId: 'chapter-12' },
      });
    }
  };

  const handleResetMcqs = () => {
    setSelectedAnswers({});
    setCheckedMcqs({});
  };

  const mcqScore = useMemo(() => {
    let score = 0;
    PHYSICS_CHAPTER12_MCQS.forEach((mcq) => {
      if (checkedMcqs[mcq.id] && selectedAnswers[mcq.id] === mcq.correctIndex) {
        score++;
      }
    });
    return score;
  }, [checkedMcqs, selectedAnswers, PHYSICS_CHAPTER12_MCQS]);

  return (
    <div className={`min-h-screen bg-[#F8FAFC] text-slate-800 ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}>
      <header className="sticky top-0 z-40 border-b border-sky-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto w-full px-3.5 py-3 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <Breadcrumb items={breadcrumbItems} />
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFontSize((f) => (f === 'normal' ? 'large' : 'normal'))}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Font: {fontSize === 'normal' ? 'Standard' : 'Large'}
              </button>
              <Link
                href="/subjects/g11-sci-physics"
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 transition hover:bg-sky-100"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Subject Hub
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Header */}
      <section className="border-b border-sky-100 bg-gradient-to-b from-sky-50/80 via-white to-[#F8FAFC] py-8 sm:py-12">
        <div className="mx-auto w-full px-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-semibold text-sky-800 shadow-sm">
                <Flame className="h-3.5 w-3.5 text-sky-600" />
                <span>Heat & Thermodynamics • Chapter 12</span>
              </div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Rate of Heat Flow
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Thermal conduction, Fourier law of heat conduction, temperature gradient, Searle apparatus, natural and forced convection, black body radiation, Kirchhoff law, Stefan-Boltzmann law, and solar constant.
              </p>
            </div>

            {/* Quick Stats Badges */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:flex md:flex-col lg:grid lg:grid-cols-2">
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Theory Sections</span>
                <p className="text-lg font-bold text-sky-700">{PHYSICS_CHAPTER12_NOTES.length} Sections</p>
              </div>
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Worked Examples</span>
                <p className="text-lg font-bold text-sky-700">{PHYSICS_CHAPTER12_WORKED_EXAMPLES.length} Problems</p>
              </div>
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Practice MCQs</span>
                <p className="text-lg font-bold text-sky-700">{PHYSICS_CHAPTER12_MCQS.length} Questions</p>
              </div>
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Written Exercises</span>
                <p className="text-lg font-bold text-sky-700">{PHYSICS_CHAPTER12_EXERCISES_WRITTEN.length} Problems</p>
              </div>
            </div>
          </div>

          {/* Module Navigation Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 border-b border-sky-100 pb-1">
            {MODULE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeModule === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveModule(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:bg-sky-50/50'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-sky-600'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="mx-auto w-full px-3.5 py-8 sm:px-6">
        {/* MODULE 1: NOTES & THEORY */}
        {activeModule === 'notes' && (
          <div className="space-y-8">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
              <h3 className="text-base font-bold text-sky-900">
                Core Chapter Notes & Mathematical Formulations
              </h3>
              <p className="mt-1 text-xs text-sky-700">
                Curriculum Development Centre Grade 11 Physics verified notes covering conduction, convection, radiation laws, Searle apparatus, and black body physics.
              </p>
            </div>

            {/* Interactive Conduction Simulation */}
            <ThermalConductionSlabAnimation />

            {/* Theory Sections */}
            <div className="grid grid-cols-1 gap-6">
              {PHYSICS_CHAPTER12_NOTES.map((sec) => (
                <article
                  key={sec.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-sky-300 hover:shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-800">
                        Section {sec.sectionNumber}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">{sec.title}</h3>
                    </div>
                  </div>

                  <p className="mt-3 text-xs font-semibold text-sky-700">{sec.summary}</p>

                  <div className="mt-4 prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-4 border-t border-sky-50 pt-4">
                    <MathRenderer content={sec.content} />
                  </div>

                  {sec.id === 'sec-12-6' && <SearlesApparatusConductionSVG />}
                  {sec.id === 'sec-12-7' && <SeaAndLandBreezeSVG />}
                  {sec.id === 'sec-12-10' && <FerryBlackBodyCavitySVG />}

                  <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Key Competencies Tested
                    </span>
                    <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {sec.learningOutcomes.map((outcome, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-sky-600 mt-0.5" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* MODULE 2: SOLVED EXAMPLES & NUMERICALS */}
        {activeModule === 'numericals' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
              <h3 className="text-base font-bold text-sky-900">
                Step-by-Step Textbook Worked Examples
              </h3>
              <p className="mt-1 text-xs text-sky-700">
                Official textbook sample problems with complete mathematical substitutions, unit conversions, and physical interpretations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {PHYSICS_CHAPTER12_WORKED_EXAMPLES.map((ex, idx) => (
                <div
                  key={ex.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-sky-300 hover:shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="rounded-md bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
                      Worked Example {idx + 1}
                    </span>
                    <h4 className="text-base font-bold text-slate-900">{ex.title}</h4>
                  </div>

                  <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/40 p-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-900">Problem Statement</span>
                    <div className="mt-1 text-sm leading-relaxed text-slate-800">
                      <MathRenderer content={ex.problem} />
                    </div>
                  </div>

                  {ex.given && (
                    <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                      <span className="text-xs font-bold text-slate-700">Given Values:</span>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {Object.entries(ex.given).map(([k, v]) => (
                          <div key={k} className="text-xs">
                            <span className="font-semibold text-slate-600">{k}:</span>{' '}
                            <span className="font-mono text-slate-800">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {ex.formula && (
                    <div className="mt-3 text-xs text-slate-600">
                      <span className="font-semibold">Governing Formula:</span>{' '}
                      <span className="font-mono text-sky-800">
                        <MathRenderer inline content={`$${ex.formula}$`} />
                      </span>
                    </div>
                  )}

                  <div className="mt-4 space-y-2">
                    <span className="text-xs font-bold text-slate-700">Solution Steps:</span>
                    <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-slate-700">
                      {ex.steps.map((st, sIdx) => (
                        <li key={sIdx}>
                          <MathRenderer content={st} />
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">Final Result</span>
                    <p className="mt-0.5 text-base font-extrabold text-emerald-800 font-mono">
                      {ex.result}
                    </p>
                    <p className="mt-1 text-xs text-emerald-700">{ex.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MODULE 3: EXERCISES & PRACTICE */}
        {activeModule === 'exercises' && (
          <div className="space-y-10">
            {/* MCQ Quiz Section */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
                <div>
                  <h3 className="text-base font-bold text-sky-900">
                    Official Multiple Choice Questions (MCQs 1–15)
                  </h3>
                  <p className="text-xs text-sky-700">
                    Interactive practice with explanations directly aligned with the CDC textbook answer key.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-sky-800 shadow-xs">
                    Score: {mcqScore} / {PHYSICS_CHAPTER12_MCQS.length}
                  </div>
                  <button
                    onClick={handleResetMcqs}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {lessonMcqError && <p role="alert" className="text-sm text-rose-700">{lessonMcqError}</p>}
                {PHYSICS_CHAPTER12_MCQS.map((mcq) => {
                  const selectedIdx = selectedAnswers[mcq.id];
                  const isChecked = checkedMcqs[mcq.id];
                  const isCorrect = isChecked && selectedIdx === mcq.correctIndex;

                  return (
                    <div
                      key={mcq.id}
                      className={`rounded-2xl border p-5 transition shadow-xs ${
                        isChecked
                          ? isCorrect
                            ? 'border-emerald-300 bg-emerald-50/30'
                            : 'border-rose-300 bg-rose-50/30'
                          : 'border-slate-200 bg-white hover:border-sky-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-800">
                          MCQ {mcq.questionNumber}
                        </span>
                        {isChecked && (
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-bold ${
                              isCorrect ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <Check className="h-3.5 w-3.5" /> Correct
                              </>
                            ) : (
                              <>
                                <X className="h-3.5 w-3.5" /> Incorrect
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      <p className="mt-2.5 text-sm font-semibold text-slate-800">
                        {mcq.question}
                      </p>

                      <div className="mt-3 space-y-2">
                        {mcq.choices.map((choice, cIdx) => {
                          const isThisSelected = selectedIdx === cIdx;
                          let choiceStyle = 'border-slate-200 hover:bg-slate-50 text-slate-700';

                          if (isChecked) {
                            if (cIdx === mcq.correctIndex) {
                              choiceStyle = 'border-emerald-500 bg-emerald-100/70 text-emerald-900 font-bold';
                            } else if (isThisSelected) {
                              choiceStyle = 'border-rose-400 bg-rose-100/70 text-rose-900 line-through';
                            }
                          } else if (isThisSelected) {
                            choiceStyle = 'border-sky-500 bg-sky-50 text-sky-900 font-semibold';
                          }

                          return (
                            <button
                              key={cIdx}
                              onClick={() => handleSelectAnswer(mcq.id, cIdx)}
                              className={`w-full rounded-xl border p-2.5 text-left text-xs transition flex items-center justify-between ${choiceStyle}`}
                            >
                              <span>
                                <strong className="mr-1.5 text-slate-500">
                                  {String.fromCharCode(65 + cIdx)}.
                                </strong>
                                {choice}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-3 flex items-center justify-between pt-2">
                        <button
                          onClick={() => handleCheckAnswer(mcq.id)}
                          disabled={selectedIdx === undefined}
                          className="rounded-lg bg-sky-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-sky-700 disabled:opacity-40"
                        >
                          Check Answer
                        </button>
                      </div>

                      {isChecked && (
                        <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50/70 p-3 text-xs text-sky-900 leading-relaxed">
                          <strong>Official Rationale:</strong> {mcq.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Written Structured & Numerical Problems */}
            <section className="space-y-6">
              <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
                <h3 className="text-base font-bold text-sky-900">
                  Comprehensive Written Exercises (Questions 15–23)
                </h3>
                <p className="mt-1 text-xs text-sky-700">
                  All textbook conceptual and numerical problems with lettered subparts, derivations, and calculated answers.
                </p>
              </div>

              <div className="space-y-4">
                {PHYSICS_CHAPTER12_EXERCISES_WRITTEN.map((q) => {
                  const isExpanded = expandedQuestions[q.id] ?? true;

                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-sky-300"
                    >
                      <div
                        onClick={() => toggleQuestion(q.id)}
                        className="flex cursor-pointer items-center justify-between gap-3 border-b border-slate-100 pb-3"
                      >
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-800">
                            Question {q.questionNumber}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                            {q.category}
                          </span>
                          <h4 className="text-sm font-bold text-slate-900">{q.title}</h4>
                        </div>
                        <button className="text-slate-400 hover:text-slate-600">
                          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="mt-4 space-y-4 text-sm">
                          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-sm sm:text-base text-slate-800">
                            <MathRenderer content={q.prompt} />
                          </div>

                          {q.subparts && (
                            <div className="space-y-3 pl-2">
                              {q.subparts.map((sp, spIdx) => (
                                <div key={spIdx} className="rounded-xl border border-sky-100 bg-white p-3.5 shadow-2xs">
                                  <div className="flex items-start gap-2">
                                    <span className="font-bold text-sky-700">{sp.label}</span>
                                    <div className="flex-1 space-y-2">
                                      <p className="font-semibold text-slate-800">
                                        <MathRenderer inline content={sp.prompt} />
                                      </p>
                                      <div className="rounded-lg bg-sky-50/40 p-2.5 text-xs leading-relaxed text-slate-700">
                                        <MathRenderer content={sp.answer} />
                                      </div>
                                      {sp.steps && (
                                        <div className="space-y-1">
                                          <span className="text-[11px] font-bold text-slate-600">Calculation Steps:</span>
                                          <ol className="list-decimal pl-4 text-xs space-y-1 text-slate-700">
                                            {sp.steps.map((st, i) => (
                                              <li key={i}><MathRenderer content={st} /></li>
                                            ))}
                                          </ol>
                                        </div>
                                      )}
                                      {sp.result && (
                                        <div className="text-xs font-bold text-emerald-700 font-mono">
                                          Final Result: {sp.result}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {!q.subparts && (
                            <div className="space-y-3">
                              {q.given && (
                                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                                  <span className="text-xs font-bold text-slate-600">Given Data:</span>
                                  <div className="mt-1 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs">
                                    {Object.entries(q.given).map(([k, v]) => (
                                      <div key={k}>
                                        <span className="font-semibold text-slate-600">{k}:</span>{' '}
                                        <span className="font-mono text-slate-800">{v}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {q.formula && (
                                <div className="text-xs text-slate-600">
                                  <span className="font-semibold">Formula:</span>{' '}
                                  <span className="font-mono text-sky-800">
                                    <MathRenderer inline content={`$${q.formula}$`} />
                                  </span>
                                </div>
                              )}

                              {q.steps && (
                                <div className="space-y-1">
                                  <span className="text-xs font-bold text-slate-700">Working:</span>
                                  <ol className="list-decimal pl-5 text-xs space-y-1 text-slate-700">
                                    {q.steps.map((st, sIdx) => (
                                      <li key={sIdx}><MathRenderer content={st} /></li>
                                    ))}
                                  </ol>
                                </div>
                              )}

                              <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3.5">
                                <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                                  Answer / Conclusion
                                </span>
                                {q.result && (
                                  <p className="mt-0.5 font-mono text-sm font-bold text-emerald-800">
                                    {q.result}
                                  </p>
                                )}
                                <div className="mt-1 text-xs text-emerald-700 leading-relaxed">
                                  <MathRenderer content={q.answer} />
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Project Work Section */}
            {PHYSICS_CHAPTER12_PROJECT_WORK.length > 0 && (
              <section className="space-y-4">
                <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
                  <h3 className="text-base font-bold text-sky-900">
                    CDC Laboratory & Practical Project Work
                  </h3>
                  <p className="mt-1 text-xs text-sky-700">
                    Curriculum prescribed investigation and experimental study.
                  </p>
                </div>
                <div className="space-y-4">
                  {PHYSICS_CHAPTER12_PROJECT_WORK.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                    >
                      <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
                          {proj.title}
                        </span>
                      </div>
                      <p className="mt-3 text-xs font-semibold text-slate-700">{proj.objective}</p>
                      <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-700 leading-relaxed">
                        <ul className="list-disc pl-4 space-y-1">
                          {proj.procedure.map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-3 text-xs text-slate-600">
                        <strong>Expected Outcome:</strong> {proj.finalResult}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* MODULE 4: REVISION & KEY TOPICS */}
        {activeModule === 'important' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
              <h3 className="text-base font-bold text-sky-900">
                High-Yield Revision & Board Examination Hot Topics
              </h3>
              <p className="mt-1 text-xs text-sky-700">
                Essential thermal conduction derivations, black body laws, radiation formulas, and common exam traps.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {PHYSICS_CHAPTER12_REVISION_CONCEPTS.map((concept) => (
                <div
                  key={concept.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-sky-300 hover:shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <h4 className="text-base font-bold text-slate-900">{concept.title}</h4>
                    <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-800">
                      {concept.tag || 'Revision'}
                    </span>
                  </div>

                  <div className="mt-3 text-xs leading-relaxed text-slate-700">
                    <MathRenderer content={concept.summary} />
                  </div>

                  {concept.keyFormula && (
                    <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/60 p-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-900">
                        Key Exam Formula
                      </span>
                      <p className="mt-1 text-xs font-semibold text-sky-800">
                        <MathRenderer content={`$${concept.keyFormula}$`} />
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
