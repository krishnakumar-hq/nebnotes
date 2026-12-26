'use client';

import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { usePhysicsLessonMcqs } from '../hooks/usePhysicsLessonMcqs';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  PHYSICS_CHAPTER4_METADATA,
  PHYSICS_CHAPTER4_NOTES,
  PHYSICS_CHAPTER4_WORKED_EXAMPLES,
  PHYSICS_CHAPTER4_PROJECT_WORK,
  PHYSICS_CHAPTER4_EXERCISES_WRITTEN,
  PHYSICS_CHAPTER4_REVISION_CONCEPTS,
  PhysicsChapter4Module,
  PhysicsWrittenQuestion,
  PhysicsMcq,
} from '../../shared/data/physicsChapter4Learning';
import { MathRenderer, ensureDisplayMath, ensureInlineMath } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import {
  ForceTimeImpulseVisual,
  ImpulseContactTimeVisual,
  MomentumConservationVisual,
  AtwoodMachineVisual,
  TorqueEquilibriumVisual,
  SolidFrictionTransitionVisual,
  ActionReactionStaticDiagram,
  HorseCartStaticDiagram,
  ElevatorCasesStaticDiagram,
  ExerciseFigureVisual,
} from './PhysicsChapter4Visuals';
import { analyticsTracker } from '../lib/analytics/tracker';
import {
  BookOpen,
  Calculator,
  HelpCircle,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Check,
  X,
  Zap,
  FileText,
  Sliders,
  Layers,
  Award,
  BookMarked,
  Info,
} from 'lucide-react';

interface ModuleTab {
  id: PhysicsChapter4Module;
  label: string;
  icon: React.ElementType;
  desc: string;
}

const MODULE_TABS: ModuleTab[] = [
  {
    id: 'notes',
    label: 'Notes & Concepts',
    icon: BookOpen,
    desc: 'Six core theoretical sections: Newton’s laws, momentum & impulse, conservation proofs, torque & equilibrium, and solid friction.',
  },
  {
    id: 'numericals',
    label: 'Solved Examples & Numericals',
    icon: Calculator,
    desc: 'Nine source-based worked examples with wall rebounds, rocket thrust, 2D force vectors, Atwood pulley systems, and couple torque.',
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    icon: HelpCircle,
    desc: 'All 18 interactive textbook MCQs, structured derivations, Questions 21–45 with all subparts, and Project Work 4.',
  },
  {
    id: 'important',
    label: 'Important Questions & Revision',
    icon: Sparkles,
    desc: 'High-yield board examination questions, dynamic formula cheat sheet, friction vs repose theorems, and pitfall avoidance.',
  },
];

export function PhysicsChapter4Hub({ previewItem }: { previewItem?: ManagedSiteContent }) {
  const { items: PHYSICS_CHAPTER4_MCQS, check: checkLessonMcq, error: lessonMcqError } = usePhysicsLessonMcqs('g11-phy-c04', previewItem);
  const [activeModule, setActiveModule] = useState<PhysicsChapter4Module>('notes');
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  // MCQ state: { [qId]: selectedChoiceIndex }
  const [mcqSelected, setMcqSelected] = useState<Record<string, number>>({});
  const [mcqChecked, setMcqChecked] = useState<Record<string, boolean>>({});

  const handleMcqSelect = (mcqId: string, choiceIndex: number) => {
    setMcqSelected((prev) => ({ ...prev, [mcqId]: choiceIndex }));
    setMcqChecked((prev) => ({ ...prev, [mcqId]: false }));
  };

  const handleMcqCheck = async (mcqId: string) => {
    const selected = mcqSelected[mcqId];
    if (selected !== undefined && await checkLessonMcq(mcqId, selected)) handleMcqCheckLocal(mcqId);
  };

  const handleMcqCheckLocal = (mcqId: string) => {
    setMcqChecked((prev) => ({ ...prev, [mcqId]: true }));
    const sel = mcqSelected[mcqId];
    if (sel !== undefined) {
      if (!previewItem && mcqId.startsWith('mcq-')) analyticsTracker.trackMcqAttempt({
        questionId: `phy-c4-${mcqId}`,
        selectedOption: String(sel),
        timeTakenMs: 0,
        context: { educationLevel: 'school', subjectId: 'physics', unitId: 'chapter-4', topicId: 'chapter-4' },
      });
    }
  };

  const handleMcqResetAll = () => {
    setMcqSelected({});
    setMcqChecked({});
  };

  const mcqScore = useMemo(() => {
    let score = 0;
    PHYSICS_CHAPTER4_MCQS.forEach((mcq) => {
      if (mcqChecked[mcq.id] && mcqSelected[mcq.id] === mcq.correctIndex) {
        score++;
      }
    });
    return score;
  }, [mcqChecked, mcqSelected, PHYSICS_CHAPTER4_MCQS]);

  const mcqAttempted = Object.keys(mcqChecked).filter((k) => mcqChecked[k]).length;

  return (
    <main className="min-h-screen bg-[#f4f9fd] pb-20">
      <div className="mx-auto w-full px-3.5 py-6 sm:px-6 lg:px-8">
        {/* Navigation & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/subjects/g11-sci-physics"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-800 hover:text-sky-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Physics Table of Contents</span>
          </Link>

          {/* Reading Controls */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Text Size:</span>
            <div className="inline-flex rounded-lg border border-sky-200 bg-white p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setFontSize('normal')}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                  fontSize === 'normal'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-sky-800'
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontSize('large')}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                  fontSize === 'large'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-sky-800'
                }`}
              >
                A+
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <Breadcrumb
            items={[
              { label: 'Grade 11', href: '/grades/11' },
              { label: 'Physics', href: '/subjects/g11-sci-physics' },
              { label: 'Chapter 4: Dynamics' },
            ]}
          />
        </div>

        {/* Hero Section */}
        <header className="relative mt-6 overflow-hidden rounded-3xl border border-sky-100 bg-linear-to-br from-sky-50 via-white to-blue-50/40 p-6 shadow-sm sm:p-10">
          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3 py-1 text-xs font-extrabold text-sky-800 shadow-2xs">
              <Zap className="h-3.5 w-3.5 text-sky-600" />
              <span>Grade 11 Physics • Mechanics (Unit 1)</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Chapter 4: Dynamics
            </h1>
            <p className="mt-1 text-lg font-semibold text-sky-700">
              {PHYSICS_CHAPTER4_METADATA.nepaliTitle}
            </p>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
              Complete, source-accurate study module on Newton’s three laws of motion, quantitative force derivation, linear momentum and impulse-momentum theorem, isolated conservation proofs, torque and rotational equilibrium, solid friction regimes, and angle of repose.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                <Clock className="h-3.5 w-3.5 text-sky-600" />
                Est. Study Time: 180 mins
              </span>
              <span className="rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                6 Theory Sections
              </span>
              <span className="rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                9 Worked Examples
              </span>
              <span className="rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                18 Interactive MCQs
              </span>
              <span className="rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                Questions 21–45 (Full Working)
              </span>
              <span className="rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                Project Work 4
              </span>
            </div>
          </div>
        </header>

        {/* 4-Module Navigation Tabs */}
        <nav className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Learning Modules">
          {MODULE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveModule(tab.id)}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-sky-500 bg-white shadow-md ring-2 ring-sky-400/30'
                    : 'border-sky-100 bg-white/70 hover:border-sky-300 hover:bg-white'
                }`}
              >
                <div
                  className={`grid h-9 w-9 place-items-center rounded-xl transition-colors ${
                    isActive ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="mt-3 text-sm font-bold text-slate-900">{tab.label}</span>
                <span className="mt-1 line-clamp-2 text-xs text-slate-500">{tab.desc}</span>
              </button>
            );
          })}
        </nav>

        {/* Module Content Switcher */}
        <div className={`mt-8 ${fontSize === 'large' ? 'text-base' : 'text-sm'}`}>
          {/* ============================================================= */}
          {/* MODULE 1: NOTES & CONCEPTS */}
          {/* ============================================================= */}
          {activeModule === 'notes' && (
            <div className="space-y-8">
              {PHYSICS_CHAPTER4_NOTES.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition-all sm:p-8 space-y-6"
                >
                  <div className="border-b border-sky-50 pb-4">
                    <span className="inline-block rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-extrabold text-sky-800">
                      Section {sec.sectionNumber}
                    </span>
                    <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      {sec.title}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-slate-500">{sec.summary}</p>
                  </div>

                  {/* Learning Outcomes Checklist */}
                  {sec.learningOutcomes && sec.learningOutcomes.length > 0 && (
                    <div className="rounded-2xl border border-sky-100 bg-sky-50/50 p-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-900 block mb-2">
                        Core Learning Outcomes:
                      </span>
                      <ul className="grid gap-2 sm:grid-cols-2 text-xs text-slate-700">
                        {sec.learningOutcomes.map((outcome, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Interactive Visual Insertions */}
                  {sec.visualId === 'visual-impulse-force-time' && (
                    <div className="space-y-6">
                      <ForceTimeImpulseVisual />
                      <ImpulseContactTimeVisual />
                    </div>
                  )}
                  {sec.visualId === 'visual-momentum-conservation' && (
                    <div className="space-y-6">
                      <MomentumConservationVisual />
                    </div>
                  )}
                  {sec.visualId === 'visual-newton-laws-fbd' && (
                    <div className="space-y-6">
                      <ActionReactionStaticDiagram />
                      <HorseCartStaticDiagram />
                      <AtwoodMachineVisual />
                      <ElevatorCasesStaticDiagram />
                    </div>
                  )}
                  {sec.visualId === 'visual-torque-equilibrium' && (
                    <div className="space-y-6">
                      <TorqueEquilibriumVisual />
                    </div>
                  )}
                  {sec.visualId === 'visual-solid-friction-repose' && (
                    <div className="space-y-6">
                      <SolidFrictionTransitionVisual />
                    </div>
                  )}

                  {/* Section Markdown & Mathematical Content */}
                  <div className="prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-4">
                    <MathRenderer content={sec.content} />
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* ============================================================= */}
          {/* MODULE 2: SOLVED EXAMPLES & NUMERICALS */}
          {/* ============================================================= */}
          {activeModule === 'numericals' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-950 sm:text-sm">
                <strong className="text-sky-900">Academic Standard:</strong> All 9 worked examples and sample problems from the CDC 2024 textbook are presented with step-by-step arithmetic, given parameters, formula selection, substitution with proper units, and dimensional/physical validation checks.
              </div>

              <div className="grid gap-6">
                {PHYSICS_CHAPTER4_WORKED_EXAMPLES.map((ex, idx) => (
                  <div
                    key={ex.id}
                    className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition-all sm:p-8"
                  >
                    <div className="flex items-center justify-between border-b border-sky-50 pb-3">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                        Worked Example {idx + 1}
                      </span>
                      <span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-[11px] font-bold text-sky-900">
                        Step-by-Step Solution
                      </span>
                    </div>

                    {/* Problem Statement */}
                    <h3 className="mt-3 text-lg font-bold text-slate-900 sm:text-xl">
                      <MathRenderer content={ex.problem} />
                    </h3>

                    {/* Given & Required */}
                    {ex.given && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-2 rounded-xl bg-slate-50/70 p-4 border border-slate-200 text-xs">
                        <div>
                          <span className="font-bold text-slate-900 uppercase tracking-wider text-[10px] block mb-1">
                            Given Data
                          </span>
                          <ul className="space-y-1 text-slate-700">
                            {Object.entries(ex.given).map(([k, v]) => (
                              <li key={k}>
                                <strong><MathRenderer content={k} />:</strong> <MathRenderer content={ensureInlineMath(v)} />
                              </li>
                            ))}
                          </ul>
                        </div>
                        {ex.required && (
                          <div>
                            <span className="font-bold text-slate-900 uppercase tracking-wider text-[10px] block mb-1">
                              Required Target
                            </span>
                            <div className="text-slate-700">
                              <MathRenderer content={ex.required.startsWith('$') ? ex.required : `$${ex.required}$`} />
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Formula Panel */}
                    {ex.formula && (
                      <div className="mt-4 flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50/80 px-4 py-2.5 text-xs text-sky-950 font-mono">
                        <span className="font-bold uppercase tracking-wider text-[10px] text-sky-700">
                          Formula:
                        </span>
                        <MathRenderer content={ensureDisplayMath(ex.formula)} />
                      </div>
                    )}

                    {/* Step-by-Step Working */}
                    <div className="mt-5 space-y-2 border-l-2 border-sky-300 pl-4 text-xs sm:text-sm text-slate-800">
                      <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 block mb-2">
                        Step-by-Step Solution:
                      </span>
                      {ex.steps.map((st, sIdx) => (
                        <div key={sIdx} className="leading-relaxed">
                          <MathRenderer content={st} />
                        </div>
                      ))}
                    </div>

                    {/* Final Result Callout */}
                    <div className="mt-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs sm:text-sm">
                      <div className="flex items-center gap-2 font-bold text-emerald-950">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>Calculated Final Result:</span>
                        <MathRenderer content={ensureInlineMath(ex.result)} />
                      </div>
                    </div>

                    {/* Pedagogical Explanation Box */}
                    {ex.explanation && (
                      <div className="mt-3 text-xs text-slate-600 bg-slate-50/80 p-3 rounded-xl border border-slate-100">
                        <strong>Insight: </strong>
                        <MathRenderer content={ex.explanation} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================= */}
          {/* MODULE 3: EXERCISES & PRACTICE */}
          {/* ============================================================= */}
          {activeModule === 'exercises' && (
            <div className="space-y-10">
              {/* SECTION A: 18 INTERACTIVE MCQS */}
              <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-sky-100 pb-4">
                  <div>
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-800">
                      Exercise Section A
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                      18 Multiple Choice Questions
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Complete verbatim MCQs from CDC textbook with official answer keys and step-by-step explanations.
                    </p>
                  </div>

                  {/* Score pill */}
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs text-sky-950 font-semibold">
                      Score: <strong className="text-sky-700">{mcqScore}</strong> / {PHYSICS_CHAPTER4_MCQS.length}
                    </div>
                    {mcqAttempted > 0 && (
                      <button
                        type="button"
                        onClick={handleMcqResetAll}
                        className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-sky-800 transition-colors"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid gap-6">
                  {lessonMcqError && <p role="alert" className="text-sm text-rose-700">{lessonMcqError}</p>}
                {PHYSICS_CHAPTER4_MCQS.map((mcq) => {
                    const selectedIdx = mcqSelected[mcq.id];
                    const isChecked = mcqChecked[mcq.id];
                    const isCorrect = selectedIdx === mcq.correctIndex;

                    return (
                      <div
                        key={mcq.id}
                        className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 transition-all"
                      >
                        <div className="flex items-center justify-between text-xs font-extrabold text-sky-800">
                          <span>Question {mcq.questionNumber}</span>
                          <span className="text-slate-400 font-normal">Textbook MCQ</span>
                        </div>

                        {/* Question Text */}
                        <div className="mt-2 font-bold text-slate-900 leading-relaxed text-sm sm:text-base">
                          <MathRenderer content={mcq.question} />
                        </div>

                        {/* Embedded Exercise Figures if relevant */}
                        {mcq.id === 'mcq-12' && (
                          <div className="mt-3">
                            <ExerciseFigureVisual figureId="fig-4-13" />
                          </div>
                        )}
                        {mcq.id === 'mcq-14' && (
                          <div className="mt-3">
                            <ExerciseFigureVisual figureId="fig-4-14" />
                          </div>
                        )}

                        {/* Choices Grid */}
                        <div className="mt-4 grid gap-2 sm:grid-cols-2">
                          {mcq.choices.map((choice, cIdx) => {
                            const isThisSelected = selectedIdx === cIdx;
                            const isThisCorrect = cIdx === mcq.correctIndex;

                            let choiceStyle = 'border-slate-200 bg-white text-slate-800 hover:border-sky-300';
                            if (isChecked) {
                              if (isThisCorrect) {
                                choiceStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold ring-1 ring-emerald-400';
                              } else if (isThisSelected && !isThisCorrect) {
                                choiceStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                              } else {
                                choiceStyle = 'opacity-60 border-slate-200 bg-white';
                              }
                            } else if (isThisSelected) {
                              choiceStyle = 'border-sky-500 bg-sky-50/60 text-sky-950 font-bold ring-1 ring-sky-300';
                            }

                            return (
                              <button
                                key={cIdx}
                                type="button"
                                onClick={() => handleMcqSelect(mcq.id, cIdx)}
                                className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${choiceStyle}`}
                              >
                                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-inherit text-xs font-bold">
                                  {String.fromCharCode(65 + cIdx)}
                                </span>
                                <span className="leading-snug">
                                  <MathRenderer content={choice} />
                                </span>
                                {isChecked && isThisCorrect && (
                                  <Check className="ml-auto h-4 w-4 text-emerald-600 shrink-0" />
                                )}
                                {isChecked && isThisSelected && !isThisCorrect && (
                                  <X className="ml-auto h-4 w-4 text-rose-600 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Action / Evaluation row */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/60 pt-3">
                          {!isChecked ? (
                            <button
                              type="button"
                              disabled={selectedIdx === undefined}
                              onClick={() => handleMcqCheck(mcq.id)}
                              className="rounded-xl bg-sky-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-sky-800 disabled:opacity-40 transition-all"
                            >
                              Check Answer
                            </button>
                          ) : (
                            <div className="flex items-center gap-2">
                              {isCorrect ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
                                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                                  Correct!
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-900">
                                  <X className="h-3.5 w-3.5 text-rose-600" />
                                  Incorrect. Correct option: {String.fromCharCode(65 + mcq.correctIndex)}
                                </span>
                              )}
                            </div>
                          )}

                          {mcq.ruleCitation && (
                            <span className="text-[11px] text-slate-500 font-medium">
                              Principle: {mcq.ruleCitation}
                            </span>
                          )}
                        </div>

                        {/* Evaluated Explanation Box */}
                        {isChecked && (
                          <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
                            <strong className="text-sky-950">Explanation: </strong>
                            <MathRenderer content={mcq.explanation} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* SECTION B: WRITTEN & NUMERICAL EXERCISES (Q21 to Q45) */}
              <section className="space-y-6">
                <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8">
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-800">
                    Exercise Section B
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                    25 Structured & Numerical Questions (Questions 21–45)
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    Faithfully preserving every textbook question, subpart, derivation, numerical calculation, and free-body diagram solution.
                  </p>
                </div>

                <div className="grid gap-6">
                  {PHYSICS_CHAPTER4_EXERCISES_WRITTEN.map((q) => (
                    <div
                      key={q.id}
                      className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 transition-all"
                    >
                      <div className="flex items-center justify-between border-b border-sky-50 pb-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                          Question {q.questionNumber}
                        </span>
                        <span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-[11px] font-bold text-sky-900 capitalize">
                          {q.category} Question
                        </span>
                      </div>

                      {/* Title & Prompt */}
                      <h4 className="mt-3 text-base font-bold text-slate-900 sm:text-lg">
                        {q.title}
                      </h4>
                      <div className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <MathRenderer content={q.prompt} />
                      </div>

                      {/* Exercise Visual for Questions 28, 34, 45 */}
                      {q.id === 'q-28' && (
                        <div className="mt-4">
                          <ForceTimeImpulseVisual />
                        </div>
                      )}
                      {q.id === 'q-34' && (
                        <div className="mt-4">
                          <ExerciseFigureVisual figureId="fig-4-15" />
                        </div>
                      )}
                      {q.id === 'q-45' && (
                        <div className="mt-4">
                          <ExerciseFigureVisual figureId="fig-4-16" />
                        </div>
                      )}

                      {/* Subparts Rendering */}
                      {q.subparts && q.subparts.length > 0 && (
                        <div className="mt-5 space-y-4">
                          {q.subparts.map((sub, sIdx) => (
                            <div
                              key={sIdx}
                              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                            >
                              <div className="flex items-center gap-2">
                                <span className="grid h-6 w-6 place-items-center rounded-lg bg-sky-700 text-xs font-bold text-white shrink-0">
                                  {sub.label}
                                </span>
                                <div className="font-bold text-slate-900 text-xs sm:text-sm">
                                  <MathRenderer content={sub.prompt} />
                                </div>
                              </div>

                              {/* Subpart steps */}
                              {sub.steps && sub.steps.length > 0 && (
                                <div className="mt-2 space-y-1.5 border-l-2 border-sky-300 pl-3.5 text-xs text-slate-800">
                                  {sub.steps.map((st, stepIdx) => (
                                    <div key={stepIdx}>
                                      <MathRenderer content={st} />
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Subpart result */}
                              {sub.result && (
                                <div className="rounded-xl bg-emerald-50 p-2.5 border border-emerald-200 text-xs text-emerald-950 font-bold flex items-center gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                                  <span>Result:</span>
                                  <MathRenderer content={ensureInlineMath(sub.result)} />
                                </div>
                              )}

                              {/* Subpart textual answer */}
                              {sub.answer && (
                                <div className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-xl border border-slate-100">
                                  <strong className="text-slate-900">Model Answer: </strong>
                                  <MathRenderer content={sub.answer} />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Standalone Problem (Without subparts) */}
                      {(!q.subparts || q.subparts.length === 0) && (
                        <div className="mt-4 space-y-3">
                          {q.given && (
                            <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 text-xs">
                              <span className="font-bold text-slate-900 uppercase tracking-wider text-[10px] block mb-1">
                                Given Information
                              </span>
                              <ul className="space-y-1 text-slate-700">
                                {Object.entries(q.given).map(([k, v]) => (
                                  <li key={k}>
                                    <strong><MathRenderer content={k} />:</strong> <MathRenderer content={ensureInlineMath(v)} />
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {q.formula && (
                            <div className="rounded-xl bg-sky-50/80 p-2.5 border border-sky-200 font-mono text-sky-900 text-xs">
                              <strong>Formula: </strong>
                              <MathRenderer content={ensureDisplayMath(q.formula)} />
                            </div>
                          )}

                          {q.steps && q.steps.length > 0 && (
                            <div className="space-y-1.5 border-l-2 border-sky-300 pl-3.5 text-xs sm:text-sm text-slate-800">
                              <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 block mb-1">
                                Step-by-Step Derivation / Solution:
                              </span>
                              {q.steps.map((st, stepIdx) => (
                                <div key={stepIdx}>
                                  <MathRenderer content={st} />
                                </div>
                              ))}
                            </div>
                          )}

                          {q.result && (
                            <div className="rounded-xl bg-emerald-50 p-3 border border-emerald-200 text-xs font-bold text-emerald-950 flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                              <span>Calculated Result:</span>
                              <MathRenderer content={ensureInlineMath(q.result)} />
                            </div>
                          )}

                          {q.explanation && (
                            <div className="rounded-xl bg-slate-50 p-3 border border-slate-200 text-xs text-slate-600">
                              <strong>Physical Insight: </strong>
                              <MathRenderer content={q.explanation} />
                            </div>
                          )}

                          {q.answer && (
                            <div className="rounded-xl bg-white p-3 border border-slate-200 text-xs text-slate-700">
                              <strong className="text-slate-900">Answer: </strong>
                              <MathRenderer content={q.answer} />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION C: PROJECT WORK 4 */}
              <section className="rounded-3xl border border-sky-200 bg-linear-to-br from-white via-sky-50/40 to-blue-50/60 p-6 shadow-sm sm:p-8 space-y-5">
                <div className="border-b border-sky-100 pb-3 flex items-center justify-between">
                  <span className="rounded-full bg-sky-700 text-white px-3 py-1 text-xs font-bold">
                    Prescribed Project Work
                  </span>
                  <span className="text-xs text-slate-500 font-medium">Laboratory & Field Investigation</span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">{PHYSICS_CHAPTER4_PROJECT_WORK.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    <strong>Objective: </strong>{PHYSICS_CHAPTER4_PROJECT_WORK.objective}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl bg-white p-4 border border-sky-100 shadow-2xs space-y-2">
                    <span className="font-bold text-sky-900 uppercase tracking-wider text-[10px] block">
                      Required Materials
                    </span>
                    <ul className="list-disc pl-4 space-y-1 text-slate-700">
                      {PHYSICS_CHAPTER4_PROJECT_WORK.materials.map((m, idx) => (
                        <li key={idx}>{m}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-white p-4 border border-sky-100 shadow-2xs space-y-2">
                    <span className="font-bold text-sky-900 uppercase tracking-wider text-[10px] block">
                      Procedural Steps
                    </span>
                    <ol className="list-decimal pl-4 space-y-1 text-slate-700">
                      {PHYSICS_CHAPTER4_PROJECT_WORK.procedure.map((p, idx) => (
                        <li key={idx}>{p}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="rounded-xl bg-white p-4 border border-sky-100 shadow-2xs space-y-2 text-xs">
                  <span className="font-bold text-sky-900 uppercase tracking-wider text-[10px] block">
                    Analytical Calculations & Limiting Friction Rankings
                  </span>
                  <div className="space-y-1.5 text-slate-800">
                    {PHYSICS_CHAPTER4_PROJECT_WORK.dataCalculations.map((calc, idx) => (
                      <div key={idx}>
                        <MathRenderer content={calc} />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 text-emerald-900 font-bold text-xs">
                    Result: <MathRenderer content={`$$${PHYSICS_CHAPTER4_PROJECT_WORK.finalResult}$$`} />
                  </div>
                  {PHYSICS_CHAPTER4_PROJECT_WORK.notes && (
                    <p className="text-[11px] font-normal text-slate-600 mt-1">
                      {PHYSICS_CHAPTER4_PROJECT_WORK.notes}
                    </p>
                  )}
                </div>
              </section>
            </div>
          )}

          {/* ============================================================= */}
          {/* MODULE 4: IMPORTANT QUESTIONS & REVISION */}
          {/* ============================================================= */}
          {activeModule === 'important' && (
            <div className="space-y-8">
              <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8">
                <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-800">
                  Revision & Exam Readiness
                </span>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  Dynamics Formula & Concept Mastery
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Essential definitions, Newton’s laws, momentum conservation, torque principles, and friction laws for NEB board examination excellence.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {PHYSICS_CHAPTER4_REVISION_CONCEPTS.map((concept) => (
                  <div
                    key={concept.id}
                    className="flex flex-col justify-between rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition-all sm:p-7 space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-sky-50 pb-2">
                        <span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-[10px] font-bold text-sky-900">
                          {concept.tag}
                        </span>
                      </div>
                      <h4 className="mt-3 text-lg font-bold text-slate-900">{concept.title}</h4>
                      <div className="mt-1 text-xs text-slate-500 leading-relaxed"><MathRenderer content={concept.summary} /></div>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-700">
                      {concept.bulletPoints.map((bp, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-sky-600 mt-0.5" />
                          <div>
                            <MathRenderer content={bp} />
                          </div>
                        </li>
                      ))}
                    </ul>

                    {concept.keyFormula && (
                      <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-2.5 text-center font-mono text-xs font-bold text-sky-900">
                        <MathRenderer content={ensureDisplayMath(concept.keyFormula)} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
