'use client';

import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { usePhysicsLessonMcqs } from '../hooks/usePhysicsLessonMcqs';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { analyticsTracker } from '../lib/analytics/tracker';
import {
  PHYSICS_CHAPTER7_METADATA,
  PHYSICS_CHAPTER7_NOTES,
  PHYSICS_CHAPTER7_WORKED_EXAMPLES,
  PHYSICS_CHAPTER7_PROJECT_WORK,
  PHYSICS_CHAPTER7_EXERCISES_WRITTEN,
  PHYSICS_CHAPTER7_REVISION_CONCEPTS,
  PhysicsChapter7Module,
  PhysicsWrittenQuestion,
  PhysicsMcq,
} from '../../shared/data/physicsChapter7Learning';
import { MathRenderer, ensureDisplayMath, ensureInlineMath } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import {
  GravitationalAttractionVisual,
  SatelliteOrbitalMotionVisual,
  EscapeVelocityVisual,
  GeostationarySatelliteVisual,
  GPSTrilaterationVisual,
  Fig71GravitationalForceSVG,
  Fig74FieldLinesSVG,
  Fig75FieldPotentialGraphSVG,
  Fig79DepthVariationSVG,
  Fig710DepthGraphSVG,
  Fig719EnergyCurvesGraphSVG,
} from './PhysicsChapter7Visuals';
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
  Globe,
} from 'lucide-react';

interface ModuleTab {
  id: PhysicsChapter7Module;
  label: string;
  icon: React.ElementType;
  desc: string;
}

const MODULE_TABS: ModuleTab[] = [
  {
    id: 'notes',
    label: 'Notes & Theory',
    icon: BookOpen,
    desc: 'Newton’s law, gravitational field & potential, variation of g, satellite mechanics, escape velocity & GPS',
  },
  {
    id: 'numericals',
    label: 'Solved Examples',
    icon: Calculator,
    desc: '8 step-by-step textbook worked examples with verified mathematical derivations and solutions',
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    icon: HelpCircle,
    desc: '15 interactive MCQs, 20 structured written problems (Q16–Q37) & Projects 6.1 & 6.2',
  },
  {
    id: 'important',
    label: 'Revision & Key Topics',
    icon: Sparkles,
    desc: '5 high-yield revision cards, core principles, comparisons, and formula summaries',
  },
];

export function PhysicsChapter7Hub({ previewItem }: { previewItem?: ManagedSiteContent }) {
  const { items: PHYSICS_CHAPTER7_MCQS, check: checkLessonMcq, error: lessonMcqError } = usePhysicsLessonMcqs('g11-phy-c07', previewItem);
  const [activeModule, setActiveModule] = useState<PhysicsChapter7Module>('notes');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedMcqs, setCheckedMcqs] = useState<Record<string, boolean>>({});
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({});
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  // Breadcrumb items
  const breadcrumbItems = useMemo(
    () => [
      { label: 'Home', href: '/' },
      { label: 'Subjects', href: '/subjects' },
      { label: 'Grade 11 Physics', href: '/subjects/g11-sci-physics' },
      { label: 'Chapter 7: Gravitation', href: '/subjects/g11-sci-physics/chapters/g11-phy-c07' },
    ],
    []
  );

  // MCQ Handlers
  const handleMcqSelect = (mcqId: string, choiceIdx: number) => {
    if (checkedMcqs[mcqId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [mcqId]: choiceIdx }));
  };

  const handleMcqCheck = async (mcqId: string) => {
    const selected = selectedAnswers[mcqId];
    if (selected !== undefined && await checkLessonMcq(mcqId, selected)) handleMcqCheckLocal(mcqId);
  };

  const handleMcqCheckLocal = (mcqId: string) => {
    setCheckedMcqs((prev) => ({ ...prev, [mcqId]: true }));
    const sel = selectedAnswers[mcqId];
    if (sel !== undefined) {
      if (!previewItem && mcqId.startsWith('mcq-')) analyticsTracker.trackMcqAttempt({
        questionId: `phy-c7-${mcqId}`,
        selectedOption: String(sel),
        timeTakenMs: 0,
        context: { educationLevel: 'school', subjectId: 'physics', unitId: 'chapter-7', topicId: 'chapter-7' },
      });
    }
  };

  const handleMcqReset = (mcqId: string) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[mcqId];
      return next;
    });
    setCheckedMcqs((prev) => {
      const next = { ...prev };
      delete next[mcqId];
      return next;
    });
  };

  // Toggle structured question solution card
  const toggleQuestion = (qId: string) => {
    setExpandedQuestions((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  // MCQ Score statistics
  const mcqScore = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    PHYSICS_CHAPTER7_MCQS.forEach((mcq) => {
      if (checkedMcqs[mcq.id]) {
        attempted++;
        if (selectedAnswers[mcq.id] === mcq.correctIndex) {
          correct++;
        }
      }
    });
    return { attempted, correct, total: PHYSICS_CHAPTER7_MCQS.length };
  }, [checkedMcqs, selectedAnswers, PHYSICS_CHAPTER7_MCQS]);

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20 font-sans text-slate-800">
      {/* Top Header / Breadcrumb navigation */}
      <div className="border-b border-sky-100 bg-white/90 backdrop-blur-md sticky top-0 z-30">
        <div className="mx-auto flex w-full items-center justify-between px-3.5 py-3 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbItems} />
          <div className="flex items-center gap-3">
            {/* Font sizing controller */}
            <div className="hidden sm:flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50/50 p-1 text-xs">
              <button
                onClick={() => setFontSize('normal')}
                className={`rounded-lg px-2 py-1 font-semibold transition ${
                  fontSize === 'normal' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Standard font size"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`rounded-lg px-2 py-1 font-semibold transition ${
                  fontSize === 'large' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Large font size for easier reading"
              >
                A+
              </button>
            </div>
            <Link
              href="/subjects/g11-sci-physics"
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-800 transition hover:bg-sky-50 shadow-2xs"
            >
              <ArrowLeft size={14} />
              <span>Physics Hub</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Chapter Hero Banner */}
      <div className="relative overflow-hidden border-b border-sky-100 bg-gradient-to-b from-sky-50/80 via-white to-slate-50/50 py-10">
        <div className="mx-auto w-full px-3.5 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-100/60 px-3 py-1 text-xs font-bold text-sky-900">
            <span className="flex h-2 w-2 rounded-full bg-sky-600 animate-pulse"></span>
            Grade 11 Physics • Chapter 7
          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Gravitation
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
            Complete textbook-based notes, Newton’s law of universal gravitation, gravitational field intensity & potential, variation of acceleration due to gravity with altitude, depth, and Earth&apos;s rotation, center of mass and equilibrium, satellite orbital mechanics, geostationary orbits, escape velocity, and Global Positioning System (GPS).
          </p>

          {/* Quick Stats Badges */}
          <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white/80 px-3 py-1.5 shadow-2xs backdrop-blur-xs">
              <BookOpen size={14} className="text-sky-700" />
              <span>14 Theory Units</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white/80 px-3 py-1.5 shadow-2xs backdrop-blur-xs">
              <Calculator size={14} className="text-sky-700" />
              <span>8 Worked Examples</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white/80 px-3 py-1.5 shadow-2xs backdrop-blur-xs">
              <HelpCircle size={14} className="text-sky-700" />
              <span>15 MCQs & 20 Exercises</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white/80 px-3 py-1.5 shadow-2xs backdrop-blur-xs">
              <Sparkles size={14} className="text-sky-700" />
              <span>2 Lab Projects</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="mx-auto w-full px-3.5 sm:px-6 lg:px-8 mt-8">
        {/* Four-Module Tabs Navigation */}
        <nav className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Learning Modules">
          {MODULE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveModule(tab.id)}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-sky-500 bg-sky-50/80 shadow-md ring-2 ring-sky-400'
                    : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50 shadow-xs'
                }`}
              >
                <div
                  className={`grid h-9 w-9 place-items-center rounded-xl transition-all ${
                    isActive ? 'bg-sky-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon size={18} />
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
              {PHYSICS_CHAPTER7_NOTES.map((sec) => (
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
                  {sec.visualId === 'visual-newtons-law' && (
                    <div className="space-y-4">
                      <GravitationalAttractionVisual />
                      <Fig71GravitationalForceSVG />
                    </div>
                  )}

                  {sec.visualId === 'visual-field-strength-lines' && (
                    <div className="space-y-4">
                      <Fig74FieldLinesSVG />
                    </div>
                  )}

                  {sec.visualId === 'visual-gravitational-potential' && (
                    <div className="space-y-4">
                      <Fig75FieldPotentialGraphSVG />
                    </div>
                  )}

                  {sec.visualId === 'visual-variation-g-curve' && (
                    <div className="space-y-4">
                      <Fig79DepthVariationSVG />
                      <Fig710DepthGraphSVG />
                    </div>
                  )}

                  {sec.visualId === 'visual-satellite-orbit' && (
                    <div className="space-y-4">
                      <SatelliteOrbitalMotionVisual />
                    </div>
                  )}

                  {sec.visualId === 'visual-escape-velocity' && (
                    <div className="space-y-4">
                      <EscapeVelocityVisual />
                    </div>
                  )}

                  {sec.visualId === 'visual-satellite-energy-curves' && (
                    <div className="space-y-4">
                      <Fig719EnergyCurvesGraphSVG />
                    </div>
                  )}

                  {sec.visualId === 'visual-geostationary-orbit' && (
                    <div className="space-y-4">
                      <GeostationarySatelliteVisual />
                    </div>
                  )}

                  {sec.visualId === 'visual-gps-trilateration' && (
                    <div className="space-y-4">
                      <GPSTrilaterationVisual />
                    </div>
                  )}

                  {/* Section Markdown & Mathematical Content */}
                  <div className="prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-4 border-t border-sky-50 pt-4">
                    <MathRenderer content={sec.content} />
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* ============================================================= */}
          {/* MODULE 2: SOLVED EXAMPLES & NUMERICALS                        */}
          {/* ============================================================= */}
          {activeModule === 'numericals' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-950 flex items-center justify-between">
                <span>
                  Showing all <strong>8 official worked numerical examples</strong> with step-by-step verified derivations and physical unit checks.
                </span>
                <span className="font-bold font-mono text-sky-800">8 / 8 Verified</span>
              </div>

              <div className="space-y-6">
                {PHYSICS_CHAPTER7_WORKED_EXAMPLES.map((ex, idx) => (
                  <div
                    key={ex.id}
                    className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-50 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-bold text-white shadow-2xs">
                          Worked Example {idx + 1}
                        </span>
                        <h3 className="font-bold text-slate-900 text-base">{ex.title}</h3>
                      </div>
                    </div>

                    {/* Problem statement */}
                    <div className="rounded-2xl bg-slate-50/80 border border-slate-100 p-4 text-xs sm:text-sm text-slate-800 leading-relaxed">
                      <span className="font-bold text-slate-900 block mb-1">Problem Statement:</span>
                      <MathRenderer content={ex.problem} />
                    </div>

                    {/* Given parameters & target */}
                    <div className="grid gap-3 sm:grid-cols-2 text-xs">
                      {ex.given && (
                        <div className="rounded-xl border border-sky-100 bg-sky-50/40 p-3 space-y-1">
                          <span className="font-bold text-sky-950 block mb-1">Given Parameters:</span>
                          <ul className="space-y-1 text-slate-700">
                            {Object.entries(ex.given).map(([k, v]) => (
                              <li key={k} className="flex justify-between border-b border-sky-100/50 pb-0.5">
                                <span className="font-medium">{k}:</span>
                                <span className="font-mono font-semibold text-sky-900">
                                  <MathRenderer content={ensureInlineMath(v)} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 space-y-2">
                        {ex.required && (
                          <div>
                            <span className="font-bold text-slate-900 block">Required:</span>
                            <span className="text-slate-700">
                              <MathRenderer content={ensureInlineMath(ex.required)} />
                            </span>
                          </div>
                        )}
                        {ex.formula && (
                          <div>
                            <span className="font-bold text-slate-900 block">Formula Applied:</span>
                            <div className="mt-1 font-mono text-sky-800">
                              <MathRenderer content={ensureDisplayMath(ex.formula)} />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Stepwise calculation */}
                    {ex.steps && (
                      <div className="space-y-2.5 border-t border-slate-100 pt-3">
                        <span className="text-xs font-bold text-slate-900 block">Stepwise Calculation:</span>
                        <div className="space-y-2 pl-3 border-l-2 border-sky-300">
                          {ex.steps.map((step, sIdx) => (
                            <div key={sIdx} className="text-xs text-slate-700 leading-relaxed">
                              <MathRenderer content={step} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Verified Final Answer & Explanation */}
                    <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                        <span className="font-bold text-emerald-950">Final Answer: </span>
                        <span className="font-bold font-mono text-emerald-800">
                          <MathRenderer content={ensureInlineMath(ex.result)} />
                        </span>
                      </div>
                    </div>

                    {ex.explanation && (
                      <div className="rounded-xl bg-slate-50/80 border border-slate-200 p-3 text-xs text-slate-600">
                        <strong className="text-slate-800">Pedagogical Insight: </strong>
                        <MathRenderer content={ex.explanation} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================= */}
          {/* MODULE 3: EXERCISES & PRACTICE                                */}
          {/* ============================================================= */}
          {activeModule === 'exercises' && (
            <div className="space-y-10">
              {/* Part A: Interactive MCQs */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-4">
                  <div>
                    <h3 className="text-xl font-black text-slate-900">
                      Interactive Multiple Choice Questions
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      15 curriculum-aligned questions derived directly from the textbook exercise.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-sky-50 border border-sky-200 px-3 py-1.5 text-xs font-bold text-sky-900">
                      Score: {mcqScore.correct} / {mcqScore.attempted} (Total {mcqScore.total})
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  {lessonMcqError && <p role="alert" className="text-sm text-rose-700">{lessonMcqError}</p>}
                {PHYSICS_CHAPTER7_MCQS.map((mcq, idx) => {
                    const isChecked = checkedMcqs[mcq.id];
                    const selected = selectedAnswers[mcq.id];
                    const isCorrect = selected === mcq.correctIndex;

                    return (
                      <div
                        key={mcq.id}
                        className={`rounded-2xl border p-5 transition-all space-y-4 ${
                          isChecked
                            ? isCorrect
                              ? 'border-emerald-200 bg-emerald-50/20'
                              : 'border-rose-200 bg-rose-50/20'
                            : 'border-slate-200 bg-white hover:border-sky-200 shadow-2xs'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-sky-700">MCQ {idx + 1}</span>
                          {mcq.ruleCitation && (
                            <span className="text-slate-400 font-mono text-[11px]">{mcq.ruleCitation}</span>
                          )}
                        </div>

                        <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                          <MathRenderer content={mcq.question} />
                        </div>

                        {/* Options */}
                        <div className="space-y-2">
                          {mcq.choices.map((opt, oIdx) => {
                            const isThisSelected = selected === oIdx;
                            const isThisCorrect = mcq.correctIndex === oIdx;

                            let btnStyle = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                            if (isChecked) {
                              if (isThisCorrect) {
                                btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                              } else if (isThisSelected && !isCorrect) {
                                btnStyle = 'border-rose-500 bg-rose-50 text-rose-950 line-through';
                              }
                            } else if (isThisSelected) {
                              btnStyle = 'border-sky-500 bg-sky-50 text-sky-950 font-bold';
                            }

                            return (
                              <button
                                key={oIdx}
                                onClick={() => handleMcqSelect(mcq.id, oIdx)}
                                disabled={isChecked}
                                className={`w-full text-left rounded-xl border p-2.5 text-xs transition flex items-center justify-between ${btnStyle}`}
                              >
                                <span><MathRenderer content={opt} /></span>
                                {isChecked && isThisCorrect && (
                                  <Check size={14} className="text-emerald-600 shrink-0 ml-2" />
                                )}
                                {isChecked && isThisSelected && !isCorrect && (
                                  <X size={14} className="text-rose-600 shrink-0 ml-2" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center justify-between pt-1 text-xs">
                          {!isChecked ? (
                            <button
                              onClick={() => handleMcqCheck(mcq.id)}
                              disabled={selected === undefined}
                              className="px-3 py-1.5 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-700 transition disabled:opacity-40"
                            >
                              Check Answer
                            </button>
                          ) : (
                            <div className="flex items-center justify-between w-full">
                              <span className={`font-bold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                                {isCorrect ? 'Correct!' : `Incorrect (Option ${String.fromCharCode(65 + mcq.correctIndex)})`}
                              </span>
                              <button
                                onClick={() => handleMcqReset(mcq.id)}
                                className="flex items-center gap-1 text-slate-500 hover:text-slate-800 transition"
                              >
                                <RotateCcw size={13} />
                                <span>Retry</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Explanation block */}
                        {isChecked && (
                          <div
                            className={`rounded-xl p-3 text-xs leading-relaxed border ${
                              isCorrect
                                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                                : 'bg-rose-50/70 border-rose-200 text-rose-950'
                            }`}
                          >
                            <span className="font-bold block mb-0.5">Explanation:</span>
                            <MathRenderer content={mcq.explanation} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Part B: Structured Written Exercises */}
              <div className="space-y-6 pt-6 border-t border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black text-slate-900">
                      Structured Written Exercises & Numericals
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      20 complete textbook exercises with lettered subparts, mathematical derivations, and numerical calculations.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {PHYSICS_CHAPTER7_EXERCISES_WRITTEN.map((q, idx) => {
                    const isExpanded = expandedQuestions[q.id] ?? false;

                    return (
                      <div
                        key={q.id}
                        className="rounded-2xl border border-sky-100 bg-white overflow-hidden shadow-2xs transition-all"
                      >
                        <div
                          onClick={() => toggleQuestion(q.id)}
                          className="p-5 cursor-pointer hover:bg-sky-50/40 transition flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1.5 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="rounded-md bg-sky-100 text-sky-800 font-bold px-2 py-0.5 text-xs">
                                Question {idx + 1}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-400 uppercase">
                                {q.category || 'structured'}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-slate-900">{q.title || `Question ${idx + 1}`}</h4>
                            <div className="text-xs text-slate-700 leading-relaxed">
                              <MathRenderer content={q.prompt} />
                            </div>
                          </div>
                          <button
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition mt-1"
                            aria-label={isExpanded ? 'Collapse' : 'Expand'}
                          >
                            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                          </button>
                        </div>

                        {/* Expandable detailed solution */}
                        {isExpanded && (
                          <div className="p-5 border-t border-sky-50 bg-slate-50/50 space-y-4 text-xs">
                            {/* Subparts if present */}
                            {q.subparts && q.subparts.length > 0 ? (
                              <div className="space-y-3">
                                {q.subparts.map((sp, spIdx) => (
                                  <div
                                    key={spIdx}
                                    className="rounded-xl border border-sky-100 bg-white p-3.5 space-y-2"
                                  >
                                    <div className="flex items-center gap-2 font-bold text-sky-900">
                                      <span className="rounded bg-sky-100 px-1.5 py-0.5 text-sky-800">
                                        {sp.label}
                                      </span>
                                      <span><MathRenderer content={sp.prompt} /></span>
                                    </div>
                                    {sp.steps && sp.steps.length > 0 && (
                                      <div className="space-y-1 border-l-2 border-sky-200 pl-3 text-slate-700">
                                        {sp.steps.map((st, stIdx) => (
                                          <div key={stIdx}><MathRenderer content={st} /></div>
                                        ))}
                                      </div>
                                    )}
                                    {sp.result && (
                                      <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2 text-emerald-950 font-bold">
                                        Result: <MathRenderer content={ensureInlineMath(sp.result)} />
                                      </div>
                                    )}
                                    {sp.answer && (
                                      <div className="text-slate-700 leading-relaxed pl-2 border-l-2 border-sky-200">
                                        <MathRenderer content={sp.answer} />
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="space-y-3">
                                {q.answer && (
                                  <div className="rounded-xl border border-sky-100 bg-white p-4 text-slate-700 leading-relaxed">
                                    <MathRenderer content={q.answer} />
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Direct Steps if top-level */}
                            {q.steps && q.steps.length > 0 && (
                              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
                                <span className="font-bold text-slate-900 block">Stepwise Solution:</span>
                                <div className="space-y-1 text-slate-600 pl-2">
                                  {q.steps.map((st, stIdx) => (
                                    <div key={stIdx}>• <MathRenderer content={st} /></div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Top-level result */}
                            {q.result && (
                              <div className="rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-sky-950 font-bold flex items-center justify-between">
                                <span>Verified Solution:</span>
                                <span className="font-mono text-sky-800">
                                  <MathRenderer content={ensureInlineMath(q.result)} />
                                </span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Part C: Project Works */}
              <div className="space-y-6 pt-6 border-t border-slate-200">
                <h3 className="text-xl font-black text-slate-900">Laboratory Project Work</h3>
                <div className="grid gap-6 sm:grid-cols-2">
                  {PHYSICS_CHAPTER7_PROJECT_WORK.map((proj, pIdx) => (
                    <div
                      key={pIdx}
                      className="rounded-3xl border border-purple-100 bg-purple-50/30 p-6 space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <span className="rounded-md bg-purple-600 text-white px-2.5 py-1 text-xs font-bold inline-block">
                          Project {pIdx === 0 ? '6.1' : '6.2'}: {proj.title}
                        </span>
                        <p className="text-xs text-slate-700 leading-relaxed mt-1">{proj.objective}</p>
                      </div>

                      {proj.procedure && (
                        <div className="space-y-1 text-xs">
                          <span className="font-bold text-purple-950 block">Methodology & Procedure:</span>
                          <ul className="list-disc list-inside space-y-1 text-slate-600">
                            {proj.procedure.map((m, mIdx) => (
                              <li key={mIdx}>{m}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="rounded-xl bg-white border border-purple-200 p-3 text-xs text-purple-950 font-semibold">
                        <span>Expected Scientific Conclusion: </span>
                        {proj.finalResult}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================= */}
          {/* MODULE 4: IMPORTANT QUESTIONS & REVISION                      */}
          {/* ============================================================= */}
          {activeModule === 'important' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-950 sm:text-sm">
                High-yield revision cards and recurring board examination topics for Chapter 7 (Gravitation).
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {PHYSICS_CHAPTER7_REVISION_CONCEPTS.map((concept) => (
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
                      <div className="mt-1 text-xs text-slate-500 leading-relaxed">
                        <MathRenderer content={concept.summary} />
                      </div>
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
    </div>
  );
}
