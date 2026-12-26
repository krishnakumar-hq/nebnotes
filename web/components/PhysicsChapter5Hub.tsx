'use client';

import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { usePhysicsLessonMcqs } from '../hooks/usePhysicsLessonMcqs';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { analyticsTracker } from '../lib/analytics/tracker';
import {
  PHYSICS_CHAPTER5_METADATA,
  PHYSICS_CHAPTER5_NOTES,
  PHYSICS_CHAPTER5_WORKED_EXAMPLES,
  PHYSICS_CHAPTER5_PROJECT_WORK,
  PHYSICS_CHAPTER5_EXERCISES_WRITTEN,
  PHYSICS_CHAPTER5_REVISION_CONCEPTS,
  PhysicsChapter5Module,
  PhysicsWrittenQuestion,
  PhysicsMcq,
} from '../../shared/data/physicsChapter5Learning';
import { MathRenderer, ensureDisplayMath, ensureInlineMath } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import {
  SmallMovingVehicleVisual,
  AngledPullWorkVisual,
  SpringVariableForceVisual,
  PendulumConservationVisual,
  CollisionDynamicsVisual,
  Fig51WorkConceptSVG,
  Fig52aAnalyticalVariableForceSVG,
  Fig52bGraphicalVariableForceSVG,
  Fig53KineticEnergyGainSVG,
  Fig54PotentialEnergyConceptSVG,
  Fig55OscillatorEnergyCurvesSVG,
  Fig56bFreeFallConservationSVG,
  Fig59ConservativePathsSVG,
  Fig517OneDimensionalCollisionSVG,
  Fig519RollerCoasterTrackSVG,
  MCQ10GraphsSVG,
} from './PhysicsChapter5Visuals';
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
  id: PhysicsChapter5Module;
  label: string;
  icon: React.ElementType;
  desc: string;
}

const MODULE_TABS: ModuleTab[] = [
  {
    id: 'notes',
    label: 'Notes & Theory',
    icon: BookOpen,
    desc: 'Work definitions, constant & variable force, power, kinetic & potential energy, conservation laws, collisions',
  },
  {
    id: 'numericals',
    label: 'Solved Examples',
    icon: Calculator,
    desc: '10 step-by-step textbook worked examples with formulas and verified numerical solutions',
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    icon: HelpCircle,
    desc: '12 interactive MCQs, 26 structured written problems (Q13–Q38) & Projects 5.1 & 5.2',
  },
  {
    id: 'important',
    label: 'Revision & Key Topics',
    icon: Sparkles,
    desc: '5 high-yield revision cards, core principles, comparisons, and formula summaries',
  },
];

export function PhysicsChapter5Hub({ previewItem }: { previewItem?: ManagedSiteContent }) {
  const { items: PHYSICS_CHAPTER5_MCQS, check: checkLessonMcq, error: lessonMcqError } = usePhysicsLessonMcqs('g11-phy-c05', previewItem);
  const [activeModule, setActiveModule] = useState<PhysicsChapter5Module>('notes');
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
      { label: 'Chapter 5: Work, Energy & Power', href: '/subjects/g11-sci-physics/chapters/g11-phy-c05' },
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
        questionId: `phy-c5-${mcqId}`,
        selectedOption: String(sel),
        timeTakenMs: 0,
        context: { educationLevel: 'school', subjectId: 'physics', unitId: 'chapter-5', topicId: 'chapter-5' },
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
    let score = 0;
    PHYSICS_CHAPTER5_MCQS.forEach((mcq) => {
      if (checkedMcqs[mcq.id] && selectedAnswers[mcq.id] === mcq.correctIndex) {
        score++;
      }
    });
    return score;
  }, [checkedMcqs, selectedAnswers, PHYSICS_CHAPTER5_MCQS]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-sky-200 selection:text-sky-900 pb-20">
      {/* Top Header / Breadcrumb Bar */}
      <div className="border-b border-sky-100 bg-white/80 backdrop-blur-md sticky top-0 z-30">
        <div className="mx-auto w-full px-3.5 py-3 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <Breadcrumb items={breadcrumbItems} />
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFontSize(fontSize === 'normal' ? 'large' : 'normal')}
              className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50/50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition"
              title="Toggle reading font size"
            >
              <Sliders size={13} />
              <span>{fontSize === 'normal' ? 'Larger text' : 'Normal text'}</span>
            </button>
            <Link
              href="/subjects/g11-sci-physics"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 transition"
            >
              <ArrowLeft size={13} />
              <span>Back to Physics Hub</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-sky-200 bg-gradient-to-br from-sky-50 via-sky-100/60 to-white pt-10 pb-12">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl pointer-events-none" />
        <div className="absolute right-1/3 -bottom-20 h-64 w-64 rounded-full bg-blue-100/30 blur-2xl pointer-events-none" />

        <div className="mx-auto w-full px-3.5 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 border border-sky-300 px-3 py-1 text-xs font-bold text-sky-900 shadow-2xs">
              <Zap size={13} className="text-sky-700" />
              <span>Grade 11 Physics • Chapter 5</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-300 px-2.5 py-1 text-xs font-semibold text-emerald-900">
              <CheckCircle2 size={12} className="text-emerald-700" />
              <span>Mechanics Module</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700">
              <Clock size={12} />
              <span>NEB Curricular Standard</span>
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Work, Energy & Power
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
            Comprehensive source-based notes, work done by constant and variable forces, power calculations, kinetic and potential energy derivations, the Work-Energy Theorem, conservation of mechanical energy in free fall and pendulums, and one-dimensional elastic and inelastic collisions.
          </p>

          {/* Quick Stats Badges */}
          <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white/80 px-3 py-1.5 shadow-2xs backdrop-blur-xs">
              <BookOpen size={14} className="text-sky-700" />
              <span>8 Theory Units</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white/80 px-3 py-1.5 shadow-2xs backdrop-blur-xs">
              <Calculator size={14} className="text-sky-700" />
              <span>10 Worked Examples</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white/80 px-3 py-1.5 shadow-2xs backdrop-blur-xs">
              <HelpCircle size={14} className="text-sky-700" />
              <span>12 MCQs & 26 Exercises</span>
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
              {PHYSICS_CHAPTER5_NOTES.map((sec) => (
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
                  {sec.visualId === 'visual-work-concept' && (
                    <div className="space-y-4">
                      <Fig51WorkConceptSVG />
                    </div>
                  )}
                  {sec.visualId === 'visual-constant-force-angle' && (
                    <div className="space-y-4">
                      <AngledPullWorkVisual />
                    </div>
                  )}
                  {sec.visualId === 'visual-variable-force-spring' && (
                    <div className="space-y-4">
                      <Fig52aAnalyticalVariableForceSVG />
                      <Fig52bGraphicalVariableForceSVG />
                      <SpringVariableForceVisual />
                    </div>
                  )}
                  {sec.visualId === 'visual-power-vehicle' && (
                    <div className="space-y-4">
                      <SmallMovingVehicleVisual />
                    </div>
                  )}
                  {sec.visualId === 'visual-kinetic-energy-derivation' && (
                    <div className="space-y-4">
                      <Fig53KineticEnergyGainSVG />
                    </div>
                  )}
                  {sec.visualId === 'visual-potential-energy-oscillator' && (
                    <div className="space-y-4">
                      <Fig54PotentialEnergyConceptSVG />
                      <Fig55OscillatorEnergyCurvesSVG />
                    </div>
                  )}
                  {sec.visualId === 'visual-conservation-freefall' && (
                    <div className="space-y-4">
                      <PendulumConservationVisual />
                      <Fig56bFreeFallConservationSVG />
                    </div>
                  )}
                  {sec.visualId === 'visual-collisions-1d' && (
                    <div className="space-y-4">
                      <Fig59ConservativePathsSVG />
                      <Fig517OneDimensionalCollisionSVG />
                      <CollisionDynamicsVisual />
                    </div>
                  )}

                  {/* Body Content with LaTeX Renderer */}
                  <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-headings:font-bold prose-p:leading-relaxed prose-li:my-1 text-slate-700">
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
              <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5">
                <h3 className="text-base font-bold text-sky-950 flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-sky-700" />
                  <span>Textbook Solved Numerical Problems (Independent Step-by-Step Verification)</span>
                </h3>
                <p className="mt-1 text-xs text-sky-900 leading-relaxed">
                  Every worked example from the CDC textbook solved with explicit given parameters, governing physical laws, analytical derivations, unit checks, and physical interpretations.
                </p>
              </div>

              <div className="grid gap-6">
                {PHYSICS_CHAPTER5_WORKED_EXAMPLES.map((example, idx) => (
                  <div
                    key={example.id}
                    id={example.id}
                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="grid h-7 w-7 place-items-center rounded-lg bg-sky-700 text-xs font-bold text-white shadow-2xs">
                          {idx + 1}
                        </span>
                        <h4 className="text-base font-bold text-slate-900">{example.title}</h4>
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                        Worked Example {idx + 1}
                      </span>
                    </div>

                    {/* Problem Statement */}
                    <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80 text-slate-800 leading-relaxed">
                      <strong className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Problem Statement:
                      </strong>
                      <MathRenderer content={example.problem} />
                    </div>

                    {/* Structured Given & Required Grid */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      {example.given && (
                        <div className="rounded-2xl border border-sky-100 bg-sky-50/40 p-3.5 text-xs">
                          <span className="font-bold text-sky-900 block mb-1.5 uppercase tracking-wide text-[10px]">
                            Given Parameters:
                          </span>
                          <dl className="space-y-1">
                            {Object.entries(example.given).map(([key, val]) => (
                              <div key={key} className="flex justify-between border-b border-sky-100/60 pb-1">
                                <dt className="text-slate-600 font-medium"><MathRenderer content={key} />:</dt>
                                <dd className="font-bold text-slate-900">
                                  <MathRenderer content={ensureInlineMath(val)} />
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      )}

                      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-xs space-y-2">
                        {example.required && (
                          <div>
                            <span className="font-bold text-slate-700 block text-[10px] uppercase tracking-wide">
                              Required Output:
                            </span>
                            <span className="font-semibold text-slate-900">
                              <MathRenderer content={example.required} />
                            </span>
                          </div>
                        )}
                        {example.formula && (
                          <div className="border-t border-slate-100 pt-2">
                            <span className="font-bold text-slate-700 block text-[10px] uppercase tracking-wide">
                              Governing Equations:
                            </span>
                            <span className="font-mono text-sky-800 font-bold">
                              <MathRenderer content={ensureDisplayMath(example.formula)} />
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Step-by-Step Calculation */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                        Analytical Solution Steps:
                      </span>
                      <ol className="space-y-2 text-xs sm:text-sm text-slate-700 list-decimal list-inside bg-slate-50/60 rounded-2xl p-4 border border-slate-100">
                        {example.steps.map((step, sIdx) => (
                          <li key={sIdx} className="leading-relaxed">
                            <MathRenderer content={step} />
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Final Result Card */}
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-emerald-950 uppercase tracking-wide">
                        Verified Result:
                      </span>
                      <span className="font-mono font-extrabold text-emerald-900 text-sm sm:text-base">
                        <MathRenderer content={ensureInlineMath(example.result)} />
                      </span>
                    </div>

                    {/* Takeaway / Interpretation */}
                    {example.explanation && (
                      <div className="rounded-xl border border-sky-100 bg-sky-50/30 p-3 text-xs text-slate-600 leading-relaxed flex items-start gap-2">
                        <Info className="h-4 w-4 shrink-0 text-sky-700 mt-0.5" />
                        <div>
                          <strong>Physical Takeaway:</strong> <MathRenderer content={example.explanation} />
                        </div>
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
              {/* SECTION A: MCQS */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-sky-50 border border-sky-200 p-5">
                  <div>
                    <h3 className="text-base font-bold text-sky-950 flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-sky-700" />
                      <span>Section A: 12 Interactive Multiple Choice Questions</span>
                    </h3>
                    <p className="mt-1 text-xs text-sky-900">
                      Answer all questions to test your conceptual understanding. Click a choice to select, then check your answer.
                    </p>
                  </div>
                  <div className="rounded-xl bg-white px-3 py-1.5 border border-sky-200 text-xs font-extrabold text-sky-950 shadow-2xs">
                    Score: {mcqScore} / {PHYSICS_CHAPTER5_MCQS.length}
                  </div>
                </div>

                <div className="grid gap-6">
                  {lessonMcqError && <p role="alert" className="text-sm text-rose-700">{lessonMcqError}</p>}
                {PHYSICS_CHAPTER5_MCQS.map((mcq) => {
                    const selectedIdx = selectedAnswers[mcq.id];
                    const isChecked = checkedMcqs[mcq.id];
                    const isCorrect = isChecked && selectedIdx === mcq.correctIndex;

                    return (
                      <div
                        key={mcq.id}
                        id={mcq.id}
                        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all sm:p-7"
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                          <span className="rounded-full bg-sky-50 border border-sky-200 px-3 py-0.5 text-xs font-extrabold text-sky-800">
                            Question {mcq.questionNumber}
                          </span>
                          {isChecked && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                isCorrect
                                  ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                  : 'bg-rose-100 text-rose-900 border border-rose-300'
                              }`}
                            >
                              {isCorrect ? <Check size={12} /> : <X size={12} />}
                              <span>{isCorrect ? 'Correct' : 'Incorrect'}</span>
                            </span>
                          )}
                        </div>

                        {/* Question Text */}
                        <div className="mt-2 font-bold text-slate-900 leading-relaxed text-sm sm:text-base">
                          <MathRenderer content={mcq.question} />
                        </div>

                        {/* Embedded Fig for MCQ 10 */}
                        {mcq.id === 'mcq-5-10' && (
                          <div className="mt-3">
                            <MCQ10GraphsSVG />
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
                            <button
                              type="button"
                              onClick={() => handleMcqReset(mcq.id)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-sky-700"
                            >
                              <RotateCcw size={13} />
                              <span>Try Again</span>
                            </button>
                          )}
                        </div>

                        {/* Explanation Box */}
                        {isChecked && (
                          <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs leading-relaxed space-y-1.5 animate-fadeIn">
                            <span className="font-bold text-slate-900 block">Explanation & Physical Law:</span>
                            <div className="text-slate-700">
                              <MathRenderer content={mcq.explanation} />
                            </div>
                            {mcq.ruleCitation && (
                              <span className="text-[11px] text-sky-800 font-semibold block pt-1 border-t border-slate-200/60">
                                📌 {mcq.ruleCitation}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION B: 26 WRITTEN QUESTIONS (Q13–Q38) */}
              <div className="space-y-6">
                <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5">
                  <h3 className="text-base font-bold text-sky-950 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-sky-700" />
                    <span>Section B: 26 Structured Questions & Numericals (Q13 to Q38)</span>
                  </h3>
                  <p className="mt-1 text-xs text-sky-900">
                    Complete source solutions with all lettered subparts, analytical proofs, step-by-step working, and diagrams.
                  </p>
                </div>

                <div className="space-y-6">
                  {PHYSICS_CHAPTER5_EXERCISES_WRITTEN.map((q) => {
                    const isExpanded = !!expandedQuestions[q.id];

                    return (
                      <div
                        key={q.id}
                        id={q.id}
                        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                          <div className="flex items-center gap-2">
                            <span className="grid h-7 w-7 place-items-center rounded-lg bg-slate-800 text-xs font-bold text-white shadow-2xs">
                              {q.questionNumber}
                            </span>
                            <h4 className="text-base font-bold text-slate-900">{q.title}</h4>
                          </div>
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                            {q.category}
                          </span>
                        </div>

                        {/* Full Question Stem */}
                        <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80 text-slate-800 font-medium text-sm leading-relaxed">
                          <MathRenderer content={q.prompt} />
                        </div>

                        {/* Embedded Diagram if Q15 */}
                        {q.diagramId === 'fig-5-19-roller-coaster' && (
                          <div className="my-3">
                            <Fig519RollerCoasterTrackSVG />
                          </div>
                        )}

                        {/* Subparts Rendering */}
                        {q.subparts && q.subparts.length > 0 && (
                          <div className="space-y-4 pt-2">
                            {q.subparts.map((sub, sIdx) => (
                              <div
                                key={sIdx}
                                className="rounded-2xl border border-sky-100 bg-white p-4 shadow-2xs space-y-2.5"
                              >
                                <div className="flex items-start gap-2">
                                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-sky-100 text-xs font-bold text-sky-900">
                                    {sub.label}
                                  </span>
                                  <span className="font-bold text-slate-900 text-xs sm:text-sm">
                                    <MathRenderer content={sub.prompt} />
                                  </span>
                                </div>

                                {/* Answer Text */}
                                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-8">
                                  <MathRenderer content={sub.answer} />
                                </div>

                                {/* Steps if available */}
                                {sub.steps && sub.steps.length > 0 && (
                                  <div className="pl-8 pt-1">
                                    <ol className="space-y-1.5 text-xs text-slate-600 list-decimal list-inside bg-slate-50 p-3 rounded-xl border border-slate-100">
                                      {sub.steps.map((st, stIdx) => (
                                        <li key={stIdx}>
                                          <MathRenderer content={st} />
                                        </li>
                                      ))}
                                    </ol>
                                  </div>
                                )}

                                {/* Result pill */}
                                {sub.result && (
                                  <div className="pl-8 pt-1">
                                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-bold text-emerald-900">
                                      <span>Result:</span>
                                      <MathRenderer content={ensureInlineMath(sub.result)} />
                                    </span>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Single Question Solution (if no subparts) */}
                        {(!q.subparts || q.subparts.length === 0) && (
                          <div className="space-y-3 pt-2">
                            {q.given && Object.keys(q.given).length > 0 && (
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
                              <div className="space-y-2">
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                                  Step-by-Step Working:
                                </span>
                                <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-decimal list-inside bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                  {q.steps.map((st, stIdx) => (
                                    <li key={stIdx} className="leading-relaxed">
                                      <MathRenderer content={st} />
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            )}

                            {q.result && (
                              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold text-emerald-950 uppercase tracking-wide">
                                  Verified Answer:
                                </span>
                                <span className="font-mono font-extrabold text-emerald-900 text-sm">
                                  <MathRenderer content={ensureInlineMath(q.result)} />
                                </span>
                              </div>
                            )}

                            {q.explanation && (
                              <div className="rounded-xl border border-sky-100 bg-sky-50/40 p-3 text-xs text-slate-600 leading-relaxed flex items-start gap-2">
                                <Info className="h-4 w-4 shrink-0 text-sky-700 mt-0.5" />
                                <div>
                                  <strong>Physical Analysis:</strong> <MathRenderer content={q.explanation} />
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION C: 2 PRESCRIBED PROJECTS */}
              <div className="space-y-6">
                <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5">
                  <h3 className="text-base font-bold text-sky-950 flex items-center gap-2">
                    <BookMarked className="h-5 w-5 text-sky-700" />
                    <span>Section C: Prescribed Laboratory Project Work (Projects 5.1 & 5.2)</span>
                  </h3>
                  <p className="mt-1 text-xs text-sky-900">
                    Official curriculum experimental protocols designed for school laboratories and practical reports.
                  </p>
                </div>

                <div className="grid gap-6">
                  {PHYSICS_CHAPTER5_PROJECT_WORK.map((proj, pIdx) => (
                    <div
                      key={proj.id}
                      className="rounded-3xl border border-sky-200 bg-white p-6 shadow-sm sm:p-7 space-y-4"
                    >
                      <div className="flex items-center gap-2 border-b border-sky-100 pb-3">
                        <span className="grid h-7 w-7 place-items-center rounded-lg bg-sky-700 text-xs font-bold text-white shadow-2xs">
                          P{pIdx + 1}
                        </span>
                        <h4 className="text-base font-bold text-slate-900">{proj.title}</h4>
                      </div>

                      <div className="rounded-2xl bg-sky-50/60 p-4 border border-sky-100 text-xs sm:text-sm text-sky-950 leading-relaxed">
                        <strong className="block text-[11px] font-bold uppercase tracking-wider text-sky-900 mb-1">
                          Objective:
                        </strong>
                        <MathRenderer content={proj.objective} />
                      </div>

                      {/* Materials List */}
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                          Apparatus & Materials Required:
                        </span>
                        <ul className="grid gap-2 sm:grid-cols-2 text-xs text-slate-700">
                          {proj.materials.map((mat, mIdx) => (
                            <li key={mIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                              <span>{mat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Step-by-Step Procedure */}
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                          Experimental Procedure:
                        </span>
                        <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-decimal list-inside bg-slate-50 p-4 rounded-2xl border border-slate-100">
                          {proj.procedure.map((pr, prIdx) => (
                            <li key={prIdx} className="leading-relaxed">
                              <MathRenderer content={pr} />
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Data & Calculations */}
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                          Data Reduction & Governing Equations:
                        </span>
                        <div className="space-y-1.5 text-xs text-slate-700 bg-white p-3.5 rounded-2xl border border-sky-100">
                          {proj.dataCalculations.map((dc, dcIdx) => (
                            <div key={dcIdx} className="leading-relaxed">
                              <MathRenderer content={dc} />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Final Result & Conclusion */}
                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs sm:text-sm text-emerald-950">
                        <strong className="block font-bold uppercase tracking-wider text-[11px] text-emerald-900 mb-1">
                          Conclusion & Inference:
                        </strong>
                        <MathRenderer content={proj.finalResult} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================= */}
          {/* MODULE 4: IMPORTANT QUESTIONS & REVISION */}
          {/* ============================================================= */}
          {activeModule === 'important' && (
            <div className="space-y-6">
              <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5">
                <h3 className="text-base font-bold text-sky-950 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-sky-700" />
                  <span>Curriculum Revision & High-Yield Concept Cards</span>
                </h3>
                <p className="mt-1 text-xs text-sky-900">
                  Consolidated revision cards highlighting core definitions, mathematical proofs, and common exam distinctions.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {PHYSICS_CHAPTER5_REVISION_CONCEPTS.map((concept) => (
                  <div
                    key={concept.id}
                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-sky-300 transition-all space-y-3 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 mb-2.5">
                        <span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-[11px] font-bold text-sky-800">
                          {concept.tag}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">NEB High Yield</span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900">{concept.title}</h4>
                      <div className="text-xs text-slate-600 mt-1.5 leading-relaxed"><MathRenderer content={concept.summary} /></div>

                      <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                        {concept.bulletPoints.map((bp, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-1.5">
                            <span className="text-sky-600 font-bold shrink-0">•</span>
                            <span>
                              <MathRenderer content={bp} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {concept.keyFormula && (
                      <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/70 p-2.5 text-center font-mono font-bold text-sky-950 text-xs">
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
