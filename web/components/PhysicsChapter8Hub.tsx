'use client';

import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { usePhysicsLessonMcqs } from '../hooks/usePhysicsLessonMcqs';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  PHYSICS_CHAPTER8_METADATA,
  PHYSICS_CHAPTER8_NOTES,
  PHYSICS_CHAPTER8_WORKED_EXAMPLES,
  PHYSICS_CHAPTER8_PROJECT_WORK,
  PHYSICS_CHAPTER8_EXERCISES_WRITTEN,
  PHYSICS_CHAPTER8_REVISION_CONCEPTS,
  PhysicsChapter8Module,
  PhysicsWrittenQuestion,
  PhysicsMcq,
} from '../../shared/data/physicsChapter8Learning';
import { MathRenderer, ensureDisplayMath, ensureInlineMath } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import {
  HookesLawSpringAnimation,
  StressStrainCurveSVG,
  SearlesApparatusSVG,
  PoissonsRatioSVG,
  ElasticHysteresisSVG,
} from './PhysicsChapter8Visuals';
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
  Maximize2,
} from 'lucide-react';

interface ModuleTab {
  id: PhysicsChapter8Module;
  label: string;
  icon: React.ElementType;
  desc: string;
}

const MODULE_TABS: ModuleTab[] = [
  {
    id: 'notes',
    label: 'Notes & Theory',
    icon: BookOpen,
    desc: 'Hooke’s law, stress & strain, Young’s/Bulk/Shear moduli, Searle’s method, strain energy & hysteresis',
  },
  {
    id: 'numericals',
    label: 'Solved Examples',
    icon: Calculator,
    desc: '5 verified step-by-step textbook numerical derivations and solutions with real physical parameters',
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    icon: HelpCircle,
    desc: '12 interactive MCQs, 17 structured and numerical problems (Q13–Q29) & Project 7.1',
  },
  {
    id: 'important',
    label: 'Revision & Key Topics',
    icon: Sparkles,
    desc: '5 high-yield revision cards, core principles, comparisons, and formula summaries',
  },
];

export function PhysicsChapter8Hub({ previewItem }: { previewItem?: ManagedSiteContent }) {
  const { items: PHYSICS_CHAPTER8_MCQS, check: checkLessonMcq, error: lessonMcqError } = usePhysicsLessonMcqs('g11-phy-c08', previewItem);
  const [activeModule, setActiveModule] = useState<PhysicsChapter8Module>('notes');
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
      { label: 'Chapter 8: Elasticity', href: '/subjects/g11-sci-physics/chapters/g11-phy-c08' },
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
        questionId: `phy-c8-${mcqId}`,
        selectedOption: String(sel),
        timeTakenMs: 0,
        context: { educationLevel: 'school', subjectId: 'physics', unitId: 'chapter-8', topicId: 'chapter-8' },
      });
    }
  };

  const handleResetMcqs = () => {
    setSelectedAnswers({});
    setCheckedMcqs({});
  };

  // MCQ Score Calculation
  const mcqScore = useMemo(() => {
    let score = 0;
    PHYSICS_CHAPTER8_MCQS.forEach((mcq) => {
      if (checkedMcqs[mcq.id] && selectedAnswers[mcq.id] === mcq.correctIndex) {
        score++;
      }
    });
    return score;
  }, [checkedMcqs, selectedAnswers, PHYSICS_CHAPTER8_MCQS]);

  return (
    <div className={`min-h-screen bg-[#F8FAFC] text-slate-800 ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}>
      {/* Top Banner Navigation */}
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
                <Maximize2 className="h-3.5 w-3.5 text-sky-600" />
                <span>Mechanics • Chapter 8</span>
              </div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Elasticity
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Hooke’s law, mechanical stress and strain, Young’s, Bulk, and Shear moduli, Searle’s experimental method, elastic potential energy, Poisson’s ratio, and stress-strain analysis.
              </p>
            </div>

            {/* Quick Stats Badges */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:flex md:flex-col lg:grid lg:grid-cols-2">
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Theory Sections</span>
                <p className="text-lg font-bold text-sky-700">12 Sections</p>
              </div>
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Worked Examples</span>
                <p className="text-lg font-bold text-sky-700">5 Problems</p>
              </div>
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Practice MCQs</span>
                <p className="text-lg font-bold text-sky-700">12 Questions</p>
              </div>
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Written Problems</span>
                <p className="text-lg font-bold text-sky-700">17 Exercises</p>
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
        {/* ======================================================== */}
        {/* MODULE 1: NOTES & THEORY */}
        {/* ======================================================== */}
        {activeModule === 'notes' && (
          <div className="space-y-8">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
              <h3 className="text-base font-bold text-sky-900">
                Core Chapter Notes & Theoretical Derivations
              </h3>
              <p className="mt-1 text-xs text-sky-700">
                Aligned with Curriculum Development Centre Grade 11 Physics curriculum. Covers molecular mechanisms, Hooke’s law, moduli, and energy proofs.
              </p>
            </div>

            {/* Interactive Spring Simulation */}
            <HookesLawSpringAnimation />

            {/* High-Precision Stress-Strain Curve */}
            <StressStrainCurveSVG />

            {/* Theory Sections */}
            <div className="grid grid-cols-1 gap-6">
              {PHYSICS_CHAPTER8_NOTES.map((sec) => (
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

                  {/* Section Visual Embeds */}
                  {sec.id === 'sec-8-6' && <SearlesApparatusSVG />}
                  {sec.id === 'sec-8-8' && <PoissonsRatioSVG />}
                  {sec.id === 'sec-8-11' && <ElasticHysteresisSVG />}

                  {/* Learning Outcomes Checklist */}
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

        {/* ======================================================== */}
        {/* MODULE 2: SOLVED EXAMPLES & NUMERICALS */}
        {/* ======================================================== */}
        {activeModule === 'numericals' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
              <h3 className="text-base font-bold text-sky-900">
                Step-by-Step Textbook Worked Examples
              </h3>
              <p className="mt-1 text-xs text-sky-700">
                Every official sample problem with full mathematical substitutions, unit conversions, intermediate steps, and physical interpretations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {PHYSICS_CHAPTER8_WORKED_EXAMPLES.map((ex, idx) => (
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

        {/* ======================================================== */}
        {/* MODULE 3: EXERCISES & PRACTICE */}
        {/* ======================================================== */}
        {activeModule === 'exercises' && (
          <div className="space-y-10">
            {/* MCQ Quiz Section */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
                <div>
                  <h3 className="text-base font-bold text-sky-900">
                    Official Multiple Choice Questions (MCQs 1–12)
                  </h3>
                  <p className="text-xs text-sky-700">
                    Test your understanding with complete interactive feedback derived from the textbook answer key.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-sky-800 shadow-xs">
                    Score: {mcqScore} / {PHYSICS_CHAPTER8_MCQS.length}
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
                {PHYSICS_CHAPTER8_MCQS.map((mcq) => {
                  const selectedIdx = selectedAnswers[mcq.id];
                  const isChecked = checkedMcqs[mcq.id];
                  const isCorrect = isChecked && selectedIdx === mcq.correctIndex;
                  const isWrong = isChecked && selectedIdx !== undefined && selectedIdx !== mcq.correctIndex;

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
                  Comprehensive Written Exercises (Questions 13–29)
                </h3>
                <p className="mt-1 text-xs text-sky-700">
                  All structured conceptual questions, step-by-step mathematical proofs, and verified numerical solutions with no omitted parts.
                </p>
              </div>

              <div className="space-y-4">
                {PHYSICS_CHAPTER8_EXERCISES_WRITTEN.map((q) => {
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

                          {/* Subparts (a, b, c) */}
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

                          {/* Single Numerical Body */}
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

                              {q.result && (
                                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs">
                                  <span className="font-bold uppercase tracking-wider text-emerald-900">Verified Answer:</span>
                                  <p className="mt-0.5 text-sm font-extrabold text-emerald-800 font-mono">
                                    {q.result}
                                  </p>
                                  {q.explanation && (
                                    <p className="mt-1 text-slate-600">{q.explanation}</p>
                                  )}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Project Work Subsection */}
            <section className="space-y-4">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                <h3 className="text-base font-bold text-amber-900">
                  Practical & Project Work (Project 7.1)
                </h3>
                <p className="mt-1 text-xs text-amber-700">
                  Laboratory investigation to measure and compare Young’s modulus of common engineering wires.
                </p>
              </div>

              {PHYSICS_CHAPTER8_PROJECT_WORK.map((proj) => (
                <div key={proj.id} className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs space-y-4">
                  <h4 className="text-base font-bold text-slate-900">{proj.title}</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Objective:</strong> {proj.objective}
                  </p>

                  <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-2">
                    <span className="font-bold text-slate-700">Apparatus & Materials:</span>
                    <ul className="list-disc pl-4 space-y-1 text-slate-600">
                      {proj.materials.map((m, idx) => (
                        <li key={idx}>{m}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 text-xs">
                    <span className="font-bold text-slate-700">Step-by-Step Procedure:</span>
                    <ol className="list-decimal pl-5 space-y-1 text-slate-700">
                      {proj.procedure.map((p, idx) => (
                        <li key={idx}>{p}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-xl border border-amber-100 bg-amber-50/60 p-3 text-xs text-amber-950">
                    <strong>Calculations & Conclusion:</strong> {proj.finalResult}
                  </div>
                </div>
              ))}
            </section>
          </div>
        )}

        {/* ======================================================== */}
        {/* MODULE 4: REVISION & KEY TOPICS */}
        {/* ======================================================== */}
        {activeModule === 'important' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
              <h3 className="text-base font-bold text-sky-900">
                High-Yield Revision & Formula Summary Cards
              </h3>
              <p className="mt-1 text-xs text-sky-700">
                Quick recap of foundational laws, core formulas, physical comparisons, and high-frequency exam points.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {PHYSICS_CHAPTER8_REVISION_CONCEPTS.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-sky-300 hover:shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-800">
                      {rev.tag}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{rev.title}</h4>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{rev.summary}</p>

                  <ul className="space-y-1.5 pl-4 list-disc text-xs text-slate-700">
                    {rev.bulletPoints.map((bp, bIdx) => (
                      <li key={bIdx}>{bp}</li>
                    ))}
                  </ul>

                  {rev.keyFormula && (
                    <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-2.5 text-center font-mono text-xs text-sky-900">
                      <MathRenderer inline content={`$${rev.keyFormula}$`} />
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
