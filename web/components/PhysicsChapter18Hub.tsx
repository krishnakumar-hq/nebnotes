'use client';

import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { usePhysicsLessonMcqs } from '../hooks/usePhysicsLessonMcqs';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  PHYSICS_CHAPTER18_METADATA,
  PHYSICS_CHAPTER18_NOTES,
  PHYSICS_CHAPTER18_WORKED_EXAMPLES,
  PHYSICS_CHAPTER18_PROJECT_WORK,
  PHYSICS_CHAPTER18_EXERCISES_WRITTEN,
  PHYSICS_CHAPTER18_REVISION_CONCEPTS,
  PhysicsChapter18Module,
} from '../../shared/data/physicsChapter18Learning';
import { MathRenderer } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import {
  DispersionSpectrumAnimation,
  ChromaticAberrationLensSVG,
  AchromaticDoubletSVG,
  DirectVisionAndAchromaticPrismsSVG,
} from './PhysicsChapter18Visuals';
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
} from 'lucide-react';

interface ModuleTab {
  id: PhysicsChapter18Module;
  label: string;
  icon: React.ElementType;
  desc: string;
}

const MODULE_TABS: ModuleTab[] = [
  {
    id: 'notes',
    label: 'Notes & Theory',
    icon: BookOpen,
    desc: 'Cause of dispersion, Cauchy formula, angular dispersion, dispersive power, chromatic aberration & achromatism',
  },
  {
    id: 'numericals',
    label: 'Solved Examples',
    icon: Calculator,
    desc: '4 step-by-step worked examples covering dispersive powers, chromatic aberration & crown-flint achromatic doublets',
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    icon: HelpCircle,
    desc: '8 textbook MCQs with official keys, 13 structured written questions (Q9–Q21) & optical survey project work',
  },
  {
    id: 'important',
    label: 'Revision & Key Topics',
    icon: Sparkles,
    desc: '5 core high-yield revision cards, Cauchy relations, doublet rules, and board examination master summaries',
  },
];

export function PhysicsChapter18Hub({ previewItem }: { previewItem?: ManagedSiteContent }) {
  const { items: PHYSICS_CHAPTER18_MCQS, check: checkLessonMcq, error: lessonMcqError } = usePhysicsLessonMcqs('g11-phy-c18', previewItem);
  const [activeModule, setActiveModule] = useState<PhysicsChapter18Module>('notes');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedMcqs, setCheckedMcqs] = useState<Record<string, boolean>>({});
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({});
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  const breadcrumbItems = useMemo(
    () => [
      { label: 'Home', href: '/' },
      { label: 'Physics', href: '/subjects/physics' },
      { label: 'Chapter 18: Dispersion', href: '/subjects/physics/chapter-18' },
    ],
    []
  );

  const handleSelectOption = (mcqId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [mcqId]: optionIndex }));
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
        questionId: `phy-c18-${mcqId}`,
        selectedOption: String(sel),
        timeTakenMs: 0,
        context: { educationLevel: 'school', subjectId: 'physics', unitId: 'chapter-18', topicId: 'chapter-18' },
      });
    }
  };

  const handleResetMcqs = () => {
    setSelectedAnswers({});
    setCheckedMcqs({});
  };

  const toggleQuestion = (id: string) => {
    setExpandedQuestions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllQuestions = () => {
    const all: Record<string, boolean> = {};
    PHYSICS_CHAPTER18_EXERCISES_WRITTEN.forEach((q) => {
      all[q.id] = true;
    });
    setExpandedQuestions(all);
  };

  const collapseAllQuestions = () => {
    setExpandedQuestions({});
  };

  // Score Calculation
  const correctCount = useMemo(() => {
    return PHYSICS_CHAPTER18_MCQS.reduce((acc, mcq) => {
      if (checkedMcqs[mcq.id] && selectedAnswers[mcq.id] === mcq.correctIndex) {
        return acc + 1;
      }
      return acc;
    }, 0);
  }, [checkedMcqs, selectedAnswers, PHYSICS_CHAPTER18_MCQS]);

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-800 ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}>
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-sky-100 bg-white">
        <div className="mx-auto w-full px-3.5 py-3 sm:px-6">
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </div>

      {/* Hero Banner with Sky-Blue Design System */}
      <section className="border-b border-sky-100 bg-gradient-to-br from-sky-50 via-white to-sky-50/40">
        <div className="mx-auto w-full px-3.5 py-8 sm:px-6 sm:py-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-100/70 px-3 py-1 text-xs font-semibold text-sky-800">
                <span className="flex h-2 w-2 rounded-full bg-sky-600 animate-pulse" />
                NEB Grade 11 Physics &bull; Unit 18
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Dispersion
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Splitting of white light, Cauchy&apos;s dispersion formula, angular dispersion, dispersive power of optical media, chromatic aberration in simple lenses, and achromatic lens doublets.
              </p>
            </div>

            {/* Quick Stats Badges */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:flex md:flex-col lg:grid lg:grid-cols-2">
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Theory Sections</span>
                <p className="text-lg font-bold text-sky-700">{PHYSICS_CHAPTER18_NOTES.length} Sections</p>
              </div>
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Worked Examples</span>
                <p className="text-lg font-bold text-sky-700">{PHYSICS_CHAPTER18_WORKED_EXAMPLES.length} Problems</p>
              </div>
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Practice MCQs</span>
                <p className="text-lg font-bold text-sky-700">{PHYSICS_CHAPTER18_MCQS.length} Questions</p>
              </div>
              <div className="rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">Written Exercises</span>
                <p className="text-lg font-bold text-sky-700">{PHYSICS_CHAPTER18_EXERCISES_WRITTEN.length} Problems</p>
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
                Core Chapter Notes & Theoretical Formulations
              </h3>
              <p className="mt-1 text-xs text-sky-700">
                Curriculum Development Centre Grade 11 Physics verified notes covering dispersion origins, Cauchy&apos;s relation, pure spectra, angular dispersion, dispersive power, and achromatism.
              </p>
            </div>

            {/* Interactive Dispersion & Spectrum Engine */}
            <DispersionSpectrumAnimation />

            {/* Theory Sections */}
            <div className="grid grid-cols-1 gap-6">
              {PHYSICS_CHAPTER18_NOTES.map((sec) => (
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

                  {sec.id === 'sec-18-7' && <ChromaticAberrationLensSVG />}
                  {sec.id === 'sec-18-8' && (
                    <>
                      <AchromaticDoubletSVG />
                      <DirectVisionAndAchromaticPrismsSVG />
                    </>
                  )}

                  <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Key Competencies Tested
                    </span>
                    <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {sec.learningOutcomes.map((outcome, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="h-3.5 w-3.5 text-sky-600 shrink-0 mt-0.5" />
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
                Step-by-Step Worked Numerical Problems
              </h3>
              <p className="mt-1 text-xs text-sky-700">
                Textbook sample problems solved with full given-data lists, formula selections, mathematical steps, unit conversions, and reasonableness checks.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {PHYSICS_CHAPTER18_WORKED_EXAMPLES.map((ex, idx) => (
                <article
                  key={ex.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-sky-300 hover:shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="rounded-md bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
                      Worked Example {idx + 1}
                    </span>
                    <h4 className="text-base font-bold text-slate-900">{ex.title}</h4>
                  </div>

                  {/* Problem Statement */}
                  <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/40 p-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-900">
                      Problem Statement
                    </span>
                    <div className="mt-1 text-sm font-medium text-slate-800 leading-relaxed">
                      <MathRenderer content={ex.problem} />
                    </div>
                  </div>

                  {/* Given Parameters */}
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

                  {/* Formula */}
                  {ex.formula && (
                    <div className="mt-3 text-xs text-slate-600">
                      <span className="font-semibold">Governing Formula:</span>{' '}
                      <span className="font-mono text-sky-800">
                        <MathRenderer inline content={`$${ex.formula}$`} />
                      </span>
                    </div>
                  )}

                  {/* Steps */}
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

                  {/* Final Result */}
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                      Final Result
                    </span>
                    <p className="mt-0.5 text-base font-extrabold text-emerald-800 font-mono">
                      {ex.result}
                    </p>
                    <p className="mt-1 text-xs text-emerald-700">{ex.explanation}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* MODULE 3: EXERCISES & PRACTICE */}
        {activeModule === 'exercises' && (
          <div className="space-y-8">
            {/* Subsection A: Textbook MCQs */}
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
                <div>
                  <h3 className="text-base font-bold text-sky-900">
                    Official Multiple Choice Questions (MCQs 1–8)
                  </h3>
                  <p className="text-xs text-sky-700">
                    Interactive practice with official Curriculum Development Centre textbook answer keys and complete explanations.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-sky-800 border border-sky-200">
                    Score: {correctCount} / {PHYSICS_CHAPTER18_MCQS.length}
                  </span>
                  <button
                    onClick={handleResetMcqs}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {lessonMcqError && <p role="alert" className="text-sm text-rose-700">{lessonMcqError}</p>}
                {PHYSICS_CHAPTER18_MCQS.map((mcq) => {
                  const selected = selectedAnswers[mcq.id];
                  const isChecked = checkedMcqs[mcq.id];
                  const isCorrect = selected === mcq.correctIndex;

                  return (
                    <div
                      key={mcq.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-sky-300"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-800">
                          Question {mcq.questionNumber}
                        </span>
                      </div>

                      <div className="mt-2.5 text-sm font-medium text-slate-900 leading-relaxed">
                        <MathRenderer content={mcq.question} />
                      </div>

                      {/* Options Grid */}
                      <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {mcq.choices.map((choice, idx) => {
                          const isOptionSelected = selected === idx;
                          let btnStyle = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';

                          if (isChecked) {
                            if (idx === mcq.correctIndex) {
                              btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold ring-1 ring-emerald-500';
                            } else if (isOptionSelected) {
                              btnStyle = 'border-rose-400 bg-rose-50 text-rose-900 ring-1 ring-rose-400';
                            }
                          } else if (isOptionSelected) {
                            btnStyle = 'border-sky-500 bg-sky-50 text-sky-900 ring-1 ring-sky-500 font-semibold';
                          }

                          return (
                            <button
                              key={idx}
                              onClick={() => handleSelectOption(mcq.id, idx)}
                              className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition ${btnStyle}`}
                            >
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-slate-300 font-mono text-[11px] font-bold text-slate-600 bg-white">
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <div className="mt-0.5 leading-relaxed">
                                <MathRenderer content={choice} />
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Check Button & Detailed Explanation */}
                      <div className="mt-3.5 flex flex-wrap items-center gap-3">
                        {selected !== undefined && !isChecked && (
                          <button
                            onClick={() => handleCheckAnswer(mcq.id)}
                            className="rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-sky-700 transition"
                          >
                            Check Answer
                          </button>
                        )}
                        {isChecked && (
                          <div
                            className={`flex items-center gap-1.5 text-xs font-bold ${
                              isCorrect ? 'text-emerald-700' : 'text-rose-600'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <Check className="h-4 w-4" />
                                <span>Correct!</span>
                              </>
                            ) : (
                              <>
                                <X className="h-4 w-4" />
                                <span>Incorrect (Correct: {String.fromCharCode(65 + mcq.correctIndex)})</span>
                              </>
                            )}
                          </div>
                        )}
                      </div>

                      {isChecked && (
                        <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50/60 p-3 text-xs leading-relaxed text-slate-700">
                          <strong className="text-sky-900">Explanation: </strong>
                          <MathRenderer content={mcq.explanation} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Subsection B: Written Exercises */}
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
                <div>
                  <h3 className="text-base font-bold text-sky-900">
                    Textbook Written Problems (Questions 9–21)
                  </h3>
                  <p className="text-xs text-sky-700">
                    Structured problems with comprehensive subparts (a), (b), (c) covering dispersion proofs, Cauchy calculations, and achromatic doublets.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={expandAllQuestions}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
                  >
                    Expand All
                  </button>
                  <button
                    onClick={collapseAllQuestions}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
                  >
                    Collapse All
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {PHYSICS_CHAPTER18_EXERCISES_WRITTEN.map((q) => {
                  const isExpanded = expandedQuestions[q.id];

                  return (
                    <article
                      key={q.id}
                      className="rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-sky-300"
                    >
                      <div
                        onClick={() => toggleQuestion(q.id)}
                        className="flex cursor-pointer items-start justify-between p-5 select-none"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-800">
                              Question {q.questionNumber}
                            </span>
                            <span className="text-xs font-medium text-slate-500">
                              {q.category} &bull; {q.subparts ? `${q.subparts.length} Subparts` : 'Numerical Problem'}
                            </span>
                          </div>
                          <div className="mt-1 text-sm font-semibold text-slate-900">
                            <MathRenderer content={q.prompt} />
                          </div>
                        </div>
                        <button
                          aria-label={isExpanded ? 'Collapse Question' : 'Expand Question'}
                          className="text-slate-400 hover:text-slate-600 ml-2 mt-1"
                        >
                          {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="border-t border-slate-100 p-5 space-y-4 bg-slate-50/40">
                          {q.subparts && (
                            <div className="space-y-3">
                              {q.subparts.map((sub, idx) => (
                                <div
                                  key={sub.label}
                                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2"
                                >
                                  <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-600 font-mono text-[11px] font-bold text-white">
                                      {sub.label}
                                    </span>
                                    <div className="text-xs font-medium text-slate-800">
                                      <MathRenderer content={sub.prompt} />
                                    </div>
                                  </div>
                                  <div className="text-xs leading-relaxed text-slate-700 pl-7 space-y-1">
                                    <MathRenderer content={sub.answer} />
                                    {sub.steps && (
                                      <div className="mt-2 space-y-1">
                                        <div className="text-[11px] font-bold text-slate-600">Calculation Steps:</div>
                                        <ol className="list-decimal pl-4 space-y-1 text-slate-700">
                                          {sub.steps.map((st, sIdx) => (
                                            <li key={sIdx}><MathRenderer content={st} /></li>
                                          ))}
                                        </ol>
                                      </div>
                                    )}
                                    {sub.result && (
                                      <div className="mt-2 text-xs font-mono font-bold text-emerald-700">
                                        Result: {sub.result}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {!q.subparts && (
                            <div className="space-y-3 text-xs">
                              {q.given && (
                                <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3.5">
                                  <div className="font-bold text-sky-950 uppercase tracking-wide text-[11px] mb-1.5">
                                    Given Data
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                                    {Object.entries(q.given).map(([k, v]) => (
                                      <div key={k} className="flex items-center gap-1.5">
                                        <span className="h-1.5 w-1.5 rounded-full bg-sky-500 shrink-0" />
                                        <span><strong>{k}:</strong> <MathRenderer inline content={String(v)} /></span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {q.formula && (
                                <div className="rounded-xl border border-slate-200 bg-white p-3">
                                  <span className="font-bold text-slate-600 text-[11px] uppercase tracking-wide">
                                    Formula Applied:
                                  </span>
                                  <div className="mt-1 font-mono text-slate-900">
                                    <MathRenderer content={q.formula} />
                                  </div>
                                </div>
                              )}

                              {q.steps && (
                                <div className="space-y-1.5">
                                  <span className="font-bold text-slate-700 text-[11px] uppercase tracking-wide">
                                    Step-by-Step Calculation:
                                  </span>
                                  <ol className="list-decimal pl-5 space-y-1.5 text-slate-700">
                                    {q.steps.map((st, sIdx) => (
                                      <li key={sIdx}><MathRenderer content={st} /></li>
                                    ))}
                                  </ol>
                                </div>
                              )}

                              {q.result && (
                                <div className="rounded-xl border-2 border-emerald-400 bg-emerald-50/80 p-3 text-emerald-950 font-bold font-mono">
                                  Final Answer: {q.result}
                                </div>
                              )}

                              {q.answer && (
                                <div className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700 leading-relaxed">
                                  <MathRenderer content={q.answer} />
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Subsection C: Project Work */}
            <section className="rounded-2xl border border-sky-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <span className="rounded-md bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
                  Project Work {PHYSICS_CHAPTER18_PROJECT_WORK.projectNumber}
                </span>
                <h4 className="text-base font-bold text-slate-900">
                  {PHYSICS_CHAPTER18_PROJECT_WORK.title}
                </h4>
              </div>

              <div className="mt-3 text-xs text-slate-700 leading-relaxed">
                <MathRenderer content={PHYSICS_CHAPTER18_PROJECT_WORK.instructions} />
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3.5">
                  <h5 className="text-xs font-bold text-sky-950 uppercase tracking-wide mb-2">
                    Apparatus Required
                  </h5>
                  <ul className="text-xs text-slate-600 space-y-1">
                    {PHYSICS_CHAPTER18_PROJECT_WORK.apparatus.map((app, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-500 shrink-0" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5">
                  <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-2">
                    Methodology & Precautions
                  </h5>
                  <p className="text-xs text-slate-600 leading-relaxed mb-2">
                    {PHYSICS_CHAPTER18_PROJECT_WORK.methodology}
                  </p>
                  <p className="text-[11px] text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-200">
                    <strong>Precaution:</strong> {PHYSICS_CHAPTER18_PROJECT_WORK.precautions}
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* MODULE 4: REVISION & KEY TOPICS */}
        {activeModule === 'important' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
              <h3 className="text-base font-bold text-sky-900">
                High-Yield Revision & Board Examination Mastery
              </h3>
              <p className="mt-1 text-xs text-sky-700">
                Core analytical summaries, critical distinctions, board exam pitfalls, and essential formula sheets for rapid recall.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {PHYSICS_CHAPTER18_REVISION_CONCEPTS.map((card) => (
                <div
                  key={card.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-sky-300"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <h4 className="text-sm font-bold text-slate-900">{card.title}</h4>
                    <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-800">
                      {card.category}
                    </span>
                  </div>

                  <div className="mt-3 text-xs leading-relaxed text-slate-700">
                    <MathRenderer content={card.content} />
                  </div>

                  <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/60 p-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800">
                      Crucial Board Exam Takeaway
                    </span>
                    <p className="mt-1 text-xs text-slate-700 italic">
                      {card.boardExamRelevance}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
