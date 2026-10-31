'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  PHYSICS_CHAPTER3_METADATA,
  PHYSICS_CHAPTER3_NOTES,
  PHYSICS_CHAPTER3_WORKED_EXAMPLES,
  PHYSICS_CHAPTER3_PROJECT_WORK,
  PHYSICS_CHAPTER3_MCQS,
  PHYSICS_CHAPTER3_EXERCISES_WRITTEN,
  PHYSICS_CHAPTER3_REVISION_CONCEPTS,
  PhysicsChapter3Module,
  PhysicsWrittenQuestion,
  PhysicsMcq,
} from '../../shared/data/physicsChapter3Learning';
import { MathRenderer } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import {
  DistanceDisplacementVisual,
  SpeedVelocityVisual,
  MotionGraphsVisual,
  RelativeVelocityVisual,
  EquationsOfMotionDerivationVisual,
  FreeFallGravityVisual,
  ProjectileMotionVisual,
  ExerciseGraphVisual,
} from './PhysicsChapter3Visuals';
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
  Compass,
  FileText,
  Sliders,
  Layers,
  Award,
  BookMarked,
  Info,
  Activity,
} from 'lucide-react';

interface ModuleTab {
  id: PhysicsChapter3Module;
  label: string;
  icon: React.ElementType;
  desc: string;
}

const MODULE_TABS: ModuleTab[] = [
  {
    id: 'notes',
    label: 'Notes & Concepts',
    icon: BookOpen,
    desc: 'Six complete theoretical sections, displacement vs distance, motion graphs, relative velocity, and projectile motion derivations.',
  },
  {
    id: 'numericals',
    label: 'Solved Examples & Numericals',
    icon: Calculator,
    desc: 'Six source-based worked examples with harmonic mean proof, catch-up kinetics, polynomial derivatives, and oblique projectiles.',
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    icon: HelpCircle,
    desc: 'All 18 interactive textbook MCQs, structured derivations, Questions 19–40 with all subparts, and Project Work 3.1.',
  },
  {
    id: 'important',
    label: 'Important Questions & Revision',
    icon: Sparkles,
    desc: 'High-yield board examination questions, kinematic formula cheat sheet, projectile theorems, and common pitfall avoidance.',
  },
];

export function PhysicsChapter3Hub() {
  const [activeModule, setActiveModule] = useState<PhysicsChapter3Module>('notes');
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  // MCQ state: { [qId]: selectedChoiceIndex }
  const [mcqSelected, setMcqSelected] = useState<Record<string, number>>({});
  const [mcqChecked, setMcqChecked] = useState<Record<string, boolean>>({});

  const handleMcqSelect = (mcqId: string, choiceIndex: number) => {
    setMcqSelected((prev) => ({ ...prev, [mcqId]: choiceIndex }));
    setMcqChecked((prev) => ({ ...prev, [mcqId]: false }));
  };

  const handleMcqCheck = (mcqId: string) => {
    setMcqChecked((prev) => ({ ...prev, [mcqId]: true }));
  };

  const handleMcqResetAll = () => {
    setMcqSelected({});
    setMcqChecked({});
  };

  const mcqScore = useMemo(() => {
    let score = 0;
    PHYSICS_CHAPTER3_MCQS.forEach((mcq) => {
      if (mcqChecked[mcq.id] && mcqSelected[mcq.id] === mcq.correctIndex) {
        score++;
      }
    });
    return score;
  }, [mcqChecked, mcqSelected]);

  const mcqAttempted = Object.keys(mcqChecked).filter((k) => mcqChecked[k]).length;

  return (
    <main className="min-h-screen bg-[#f4f9fd] pb-20">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Navigation & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-4">
          <Breadcrumb
            items={[
              { label: 'Grade 11 Physics', href: '/subjects/g11-sci-physics' },
              { label: 'Chapter 3: Kinematics', href: '/subjects/g11-sci-physics/chapters/g11-phy-c03' },
            ]}
          />

          <div className="flex items-center gap-2">
            {/* Font Size Toggle */}
            <div className="flex rounded-xl bg-white p-1 border border-sky-100 text-xs shadow-2xs">
              <button
                type="button"
                onClick={() => setFontSize('normal')}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
                  fontSize === 'normal' ? 'bg-sky-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontSize('large')}
                className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                  fontSize === 'large' ? 'bg-sky-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                A+
              </button>
            </div>

            <Link
              href="/subjects/g11-sci-physics"
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-900 shadow-2xs hover:bg-sky-50 transition-all"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Physics Hub</span>
            </Link>
          </div>
        </div>

        {/* Chapter Hero */}
        <header className="relative mt-6 overflow-hidden rounded-3xl border border-sky-200 bg-linear-to-br from-white via-sky-50/50 to-blue-50/70 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-white px-3.5 py-1 text-xs font-bold text-sky-900 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
              NEB Grade 11 Physics • Chapter 3
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <Clock className="h-3.5 w-3.5 text-sky-600" />
              Estimated Study Time: {PHYSICS_CHAPTER3_METADATA.estimatedStudyTimeMinutes} mins
            </span>
          </div>

          <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {PHYSICS_CHAPTER3_METADATA.title}
              </h1>
              <p className="mt-1 text-sm font-semibold text-sky-800">{PHYSICS_CHAPTER3_METADATA.nepaliTitle}</p>
              <p className="mt-2.5 max-w-2xl text-xs sm:text-sm text-slate-600 leading-relaxed">
                Comprehensive study notes on 1D and 2D translational kinematics: distance vs displacement, slope and area
                graphical integration, relative velocity in one and two dimensions, algebraic and graphical equations of
                motion, vertical free fall under gravity, and horizontal and oblique projectile motion.
              </p>
            </div>

            {/* Quick Stats Pill Grid */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-2 shrink-0">
              <div className="rounded-2xl border border-sky-100 bg-white/90 p-3 text-center shadow-2xs">
                <span className="block text-xl font-extrabold text-sky-800">
                  {PHYSICS_CHAPTER3_METADATA.totalSections}
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Core Theory</span>
              </div>
              <div className="rounded-2xl border border-sky-100 bg-white/90 p-3 text-center shadow-2xs">
                <span className="block text-xl font-extrabold text-sky-800">
                  {PHYSICS_CHAPTER3_METADATA.totalWorkedExamples}
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Worked Examples</span>
              </div>
              <div className="rounded-2xl border border-sky-100 bg-white/90 p-3 text-center shadow-2xs">
                <span className="block text-xl font-extrabold text-sky-800">
                  {PHYSICS_CHAPTER3_METADATA.totalMcqs}
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Interactive MCQs</span>
              </div>
              <div className="rounded-2xl border border-sky-100 bg-white/90 p-3 text-center shadow-2xs">
                <span className="block text-xl font-extrabold text-sky-800">
                  {PHYSICS_CHAPTER3_METADATA.totalWrittenQuestions}
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Written Problems</span>
              </div>
            </div>
          </div>
        </header>

        {/* Four-Module Tab Navigation */}
        <nav
          aria-label="Chapter Modules"
          className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {MODULE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveModule(tab.id)}
                className={`flex flex-col text-left rounded-2xl border p-4 transition-all ${
                  isActive
                    ? 'border-sky-500 bg-white shadow-md ring-2 ring-sky-200'
                    : 'border-sky-100 bg-white/80 hover:bg-white hover:border-sky-200 shadow-2xs'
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
              {/* Theory Sections */}
              {PHYSICS_CHAPTER3_NOTES.map((sec) => (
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
                  {sec.visualId === 'visual-intro-motion' && (
                    <div className="space-y-6">
                      <DistanceDisplacementVisual />
                    </div>
                  )}
                  {sec.visualId === 'visual-distance-displacement' && (
                    <div className="space-y-6">
                      <DistanceDisplacementVisual />
                      <SpeedVelocityVisual />
                    </div>
                  )}
                  {sec.visualId === 'visual-motion-graphs' && <MotionGraphsVisual />}
                  {sec.visualId === 'visual-relative-velocity' && <RelativeVelocityVisual />}
                  {sec.visualId === 'visual-equations-derivation' && (
                    <div className="space-y-6">
                      <EquationsOfMotionDerivationVisual />
                      <FreeFallGravityVisual />
                    </div>
                  )}
                  {sec.visualId === 'visual-projectile-simulation' && <ProjectileMotionVisual />}

                  {/* Markdown Theory Content */}
                  <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4">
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
                <strong className="text-sky-900">Academic Standard:</strong> All 6 worked examples from the primary
                textbook are presented with step-by-step arithmetic, given parameters, formula selection, substitution with
                proper units, and quadrant validation checks.
              </div>

              {PHYSICS_CHAPTER3_WORKED_EXAMPLES.map((ex) => (
                <article
                  key={ex.id}
                  className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition-all sm:p-8 space-y-5"
                >
                  <div className="border-b border-sky-50 pb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-900">
                      Problem {ex.id.replace('ex-3-', 'Example ')}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">Textbook Source-Based</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">{ex.title}</h3>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-xs sm:text-sm text-slate-800 leading-relaxed font-sans">
                    <strong className="text-slate-900 block mb-1">Problem Statement:</strong>
                    <MathRenderer content={ex.problem} />
                  </div>

                  {/* Given & Required Panel */}
                  {ex.given && (
                    <div className="grid gap-3 sm:grid-cols-2 rounded-xl bg-sky-50/40 p-4 border border-sky-100 text-xs">
                      <div>
                        <span className="font-bold text-sky-900 uppercase tracking-wider text-[10px] block mb-1">
                          Given Parameters:
                        </span>
                        <ul className="space-y-1 text-slate-700">
                          {Object.entries(ex.given).map(([key, val]) => (
                            <li key={key} className="flex justify-between border-b border-sky-100 pb-0.5">
                              <span className="font-medium text-slate-600">{key}:</span>
                              <MathRenderer content={`$${val}$`} />
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="font-bold text-sky-900 uppercase tracking-wider text-[10px] block mb-1">
                          Required Target:
                        </span>
                        <p className="text-slate-800 font-semibold">{ex.required}</p>
                      </div>
                    </div>
                  )}

                  {/* Formula Panel */}
                  {ex.formula && (
                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50/80 px-4 py-2.5 text-xs text-sky-950 font-mono">
                      <span className="font-bold uppercase tracking-wider text-[10px] text-sky-700">
                        Formula:
                      </span>
                      <MathRenderer content={`$$${ex.formula}$$`} />
                    </div>
                  )}

                  {/* Step-by-Step Solution */}
                  <div className="space-y-2 border-l-2 border-sky-300 pl-4 text-xs sm:text-sm text-slate-800">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 block mb-1">
                      Step-by-Step Derivation & Calculation:
                    </span>
                    {ex.steps.map((step, idx) => (
                      <div key={idx} className="leading-relaxed">
                        <MathRenderer content={step} />
                      </div>
                    ))}
                  </div>

                  {/* Final Result Card */}
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-xs sm:text-sm font-bold text-emerald-950 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                      <span>Calculated Final Result:</span>
                    </div>
                    <div className="font-mono text-emerald-900">
                      <MathRenderer content={ex.result.startsWith('$') ? ex.result : `$${ex.result}$`} />
                    </div>
                  </div>

                  {ex.explanation && (
                    <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <strong>Methodology Insight:</strong> {ex.explanation}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}

          {/* ============================================================= */}
          {/* MODULE 3: EXERCISES & PRACTICE */}
          {/* ============================================================= */}
          {activeModule === 'exercises' && (
            <div className="space-y-10">
              {/* SECTION A: MCQs */}
              <section className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sky-100 pb-4">
                  <div>
                    <span className="rounded-full bg-sky-100 text-sky-900 px-3 py-1 text-xs font-bold">
                      Exercise Section A
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                      18 Multiple Choice Questions
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Complete verbatim MCQs from primary CDC textbook with official answer keys and step-by-step explanations.
                    </p>
                  </div>

                  {/* Score pill */}
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs text-sky-950 font-semibold">
                      Score: <strong className="text-sky-700">{mcqScore}</strong> / {PHYSICS_CHAPTER3_MCQS.length}
                    </div>
                    {mcqAttempted > 0 && (
                      <button
                        type="button"
                        onClick={handleMcqResetAll}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {PHYSICS_CHAPTER3_MCQS.map((mcq) => {
                    const selectedIdx = mcqSelected[mcq.id];
                    const isChecked = mcqChecked[mcq.id];
                    const isCorrect = isChecked && selectedIdx === mcq.correctIndex;

                    return (
                      <div
                        key={mcq.id}
                        id={mcq.id}
                        className={`rounded-2xl border p-5 transition-all flex flex-col justify-between ${
                          isChecked
                            ? isCorrect
                              ? 'border-emerald-200 bg-emerald-50/20'
                              : 'border-rose-200 bg-rose-50/20'
                            : 'border-sky-100 bg-white shadow-2xs hover:border-sky-200'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 border-b border-sky-50 pb-2 mb-3">
                            <span className="text-xs font-bold text-sky-900">
                              Question {mcq.questionNumber}
                            </span>
                            {isChecked && (
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                  isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {isCorrect ? 'Correct (+1)' : 'Incorrect (0)'}
                              </span>
                            )}
                          </div>

                          <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                            <MathRenderer content={mcq.question} />
                          </div>

                          {/* Exercise graph if relevant */}
                          {mcq.id === 'mcq-13' && <ExerciseGraphVisual graphId="fig-3-16" />}
                          {mcq.id === 'mcq-14' && <ExerciseGraphVisual graphId="fig-3-17" />}

                          {/* Options */}
                          <div className="mt-4 space-y-2">
                            {mcq.choices.map((choice, cIdx) => {
                              const isSelected = selectedIdx === cIdx;
                              let btnClass = 'border-slate-200 bg-white text-slate-700 hover:bg-sky-50';

                              if (isChecked) {
                                if (cIdx === mcq.correctIndex) {
                                  btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                                } else if (isSelected) {
                                  btnClass = 'border-rose-500 bg-rose-50 text-rose-900 line-through';
                                } else {
                                  btnClass = 'border-slate-100 bg-slate-50 text-slate-400';
                                }
                              } else if (isSelected) {
                                btnClass = 'border-sky-600 bg-sky-50 text-sky-950 font-bold ring-2 ring-sky-200';
                              }

                              return (
                                <button
                                  key={cIdx}
                                  type="button"
                                  disabled={isChecked}
                                  onClick={() => handleMcqSelect(mcq.id, cIdx)}
                                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all flex items-center justify-between ${btnClass}`}
                                >
                                  <span>
                                    <MathRenderer content={choice} />
                                  </span>
                                  {isChecked && cIdx === mcq.correctIndex && (
                                    <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                                  )}
                                  {isChecked && isSelected && !isCorrect && (
                                    <X className="h-4 w-4 text-rose-600 shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Card Footer: Action & Explanation */}
                        <div className="mt-4 border-t border-sky-50 pt-3">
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
                            <span className="text-[11px] text-slate-500 font-medium block mt-2">
                              <strong>Concept Rule: </strong>
                              {mcq.ruleCitation}
                            </span>
                          )}

                          {isChecked && mcq.explanation && (
                            <div className="mt-2.5 rounded-xl bg-white p-3 border border-slate-200 text-xs text-slate-700 leading-relaxed font-sans">
                              <strong className="text-slate-900 block mb-0.5">Solution & Verification:</strong>
                              <MathRenderer content={mcq.explanation} />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* SECTION B: WRITTEN EXERCISES (Q19 to Q40) */}
              <section className="space-y-6 pt-6 border-t border-sky-100">
                <div>
                  <span className="rounded-full bg-sky-100 text-sky-900 px-3 py-1 text-xs font-bold">
                    Exercise Section B
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                    Structured Problems, Derivations & Numericals (Questions 19–40)
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Every question is preserved with its complete prompt, lettered subparts, and rigorous mathematical working.
                  </p>
                </div>

                <div className="space-y-6">
                  {PHYSICS_CHAPTER3_EXERCISES_WRITTEN.map((q) => (
                    <article
                      key={q.id}
                      id={q.id}
                      className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition-all sm:p-8 space-y-4"
                    >
                      <div className="border-b border-sky-50 pb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-bold text-sky-900">
                          Question {q.questionNumber}
                        </span>
                        <span className="text-xs text-slate-400 capitalize">{q.category} Question</span>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900">{q.title}</h4>

                      <div className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                        <MathRenderer content={q.prompt} />
                      </div>

                      {/* Associated graph visual if present */}
                      {q.id === 'q-19' && <ExerciseGraphVisual graphId="fig-3-20" />}
                      {q.id === 'q-26' && <ExerciseGraphVisual graphId="fig-3-21" />}
                      {q.id === 'q-28' && <ExerciseGraphVisual graphId="fig-3-22" />}

                      {/* Subparts Rendering */}
                      {q.subparts && q.subparts.length > 0 && (
                        <div className="space-y-4 pt-2">
                          {q.subparts.map((sub, sIdx) => (
                            <div
                              key={sIdx}
                              className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 space-y-2 text-xs sm:text-sm"
                            >
                              <div className="flex items-start gap-2">
                                <span className="rounded-full bg-sky-700 text-white h-5 w-5 grid place-items-center text-[10px] font-bold shrink-0 mt-0.5">
                                  {sub.label}
                                </span>
                                <div className="font-semibold text-slate-900">
                                  <MathRenderer content={sub.prompt} />
                                </div>
                              </div>

                              <div className="pl-7 space-y-2 text-slate-700 font-sans">
                                <div className="rounded-xl bg-white p-3 border border-slate-200 text-xs text-slate-800 leading-relaxed">
                                  <strong className="text-slate-900 block mb-1">Answer / Derivation:</strong>
                                  <MathRenderer content={sub.answer} />
                                </div>

                                {sub.steps && sub.steps.length > 0 && (
                                  <div className="space-y-1.5 border-l-2 border-sky-300 pl-3 text-xs text-slate-800">
                                    <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 block">
                                      Mathematical Steps:
                                    </span>
                                    {sub.steps.map((st, stepIdx) => (
                                      <div key={stepIdx}>
                                        <MathRenderer content={st} />
                                      </div>
                                    ))}
                                  </div>
                                )}

                                {sub.result && (
                                  <div className="rounded-xl bg-emerald-50 p-2.5 border border-emerald-200 text-xs text-emerald-950 font-bold flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                                    <span>Result:</span>
                                    <MathRenderer
                                      content={sub.result.startsWith('$') ? sub.result : `$${sub.result}$`}
                                    />
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Standalone problem fields if no subparts */}
                      {(!q.subparts || q.subparts.length === 0) && (
                        <div className="space-y-3 pt-2">
                          {q.formula && (
                            <div className="rounded-xl bg-sky-50/80 p-2.5 border border-sky-200 font-mono text-sky-900 text-xs">
                              <strong>Formula: </strong>
                              <MathRenderer content={`$$${q.formula}$$`} />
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
                              <MathRenderer content={q.result.startsWith('$') ? q.result : `$${q.result}$`} />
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
                    </article>
                  ))}
                </div>
              </section>

              {/* SECTION C: PROJECT WORK 3.1 */}
              <section className="rounded-3xl border border-sky-200 bg-linear-to-br from-white via-sky-50/40 to-blue-50/60 p-6 shadow-sm sm:p-8 space-y-5">
                <div className="border-b border-sky-100 pb-3 flex items-center justify-between">
                  <span className="rounded-full bg-sky-700 text-white px-3 py-1 text-xs font-bold">
                    Prescribed Project Work
                  </span>
                  <span className="text-xs text-slate-500 font-medium">Field Investigation</span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">{PHYSICS_CHAPTER3_PROJECT_WORK.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    <strong>Objective: </strong>{PHYSICS_CHAPTER3_PROJECT_WORK.objective}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl bg-white p-4 border border-sky-100 shadow-2xs space-y-2">
                    <span className="font-bold text-sky-900 uppercase tracking-wider text-[10px] block">
                      Required Materials
                    </span>
                    <ul className="list-disc pl-4 space-y-1 text-slate-700">
                      {PHYSICS_CHAPTER3_PROJECT_WORK.materials.map((m, idx) => (
                        <li key={idx}>{m}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-white p-4 border border-sky-100 shadow-2xs space-y-2">
                    <span className="font-bold text-sky-900 uppercase tracking-wider text-[10px] block">
                      Procedural Method
                    </span>
                    <ol className="list-decimal pl-4 space-y-1 text-slate-700">
                      {PHYSICS_CHAPTER3_PROJECT_WORK.procedure.map((p, idx) => (
                        <li key={idx}>{p}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-200 text-xs text-emerald-950 font-semibold space-y-1.5">
                  <span className="font-bold text-emerald-900 uppercase tracking-wider text-[10px] block">
                    Experimental Verification & Theoretical Law
                  </span>
                  <p>
                    <MathRenderer content={`$$${PHYSICS_CHAPTER3_PROJECT_WORK.finalResult}$$`} />
                  </p>
                  <p className="text-[11px] font-normal text-emerald-800">
                    {PHYSICS_CHAPTER3_PROJECT_WORK.notes}
                  </p>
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
                <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-900">
                  Curriculum Revision Sheet
                </span>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  Kinematics Formula & Concept Mastery
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Essential definitions, motion equations, graph rules, and projectile theorems for NEB board examination excellence.
                </p>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {PHYSICS_CHAPTER3_REVISION_CONCEPTS.map((concept) => (
                    <div
                      key={concept.id}
                      className="rounded-2xl border border-sky-100 bg-sky-50/30 p-5 space-y-3 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 border-b border-sky-100 pb-2">
                          <span className="text-xs font-bold text-slate-900">{concept.title}</span>
                          <span className="text-[10px] font-extrabold uppercase bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full">
                            {concept.tag}
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-slate-600 leading-relaxed font-medium">
                          {concept.summary}
                        </p>
                        <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                          {concept.bulletPoints.map((bp, bpIdx) => (
                            <li key={bpIdx} className="flex items-start gap-1.5">
                              <span className="text-sky-600 font-bold">•</span>
                              <MathRenderer content={bp} />
                            </li>
                          ))}
                        </ul>
                      </div>

                      {concept.keyFormula && (
                        <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-2.5 text-center font-mono text-xs font-bold text-sky-900">
                          <MathRenderer content={`$$${concept.keyFormula}$$`} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
