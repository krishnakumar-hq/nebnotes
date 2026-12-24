'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import {
  PHYSICS_CHAPTER25_METADATA,
  PHYSICS_CHAPTER25_NOTES,
  PHYSICS_CHAPTER25_WORKED_EXAMPLES,
  PHYSICS_CHAPTER25_PROJECT_WORK,
  PHYSICS_CHAPTER25_EXERCISES_WRITTEN,
  PHYSICS_CHAPTER25_REVISION_CONCEPTS,
} from '../../shared/data/physicsChapter25Learning';
import { MathRenderer } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import {
  BohrEnergyLevelsHydrogenSimulator,
  EnergyBandStructureComparisonSVG,
  PNJunctionDepletionLayerSVG,
} from './PhysicsChapter25Visuals';
import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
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
  Zap,
} from 'lucide-react';

export type PhysicsChapter25Module = 'notes' | 'numericals' | 'exercises' | 'revision';

interface ModuleTab {
  id: PhysicsChapter25Module;
  label: string;
  icon: React.ElementType;
  desc: string;
}

const MODULE_TABS: ModuleTab[] = [
  {
    id: 'notes',
    label: 'Notes & Theory',
    icon: BookOpen,
    desc: 'Atomic energy levels, band theory of solids, intrinsic/extrinsic semiconductors, doping, and p-n junctions',
  },
  {
    id: 'numericals',
    label: 'Solved Examples',
    icon: Calculator,
    desc: '4 step-by-step worked examples covering hydrogen spectral emission, optical bandgap, and dopant concentrations',
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    icon: HelpCircle,
    desc: '12 curriculum MCQs with official keys plus 9 extensive conceptual and theoretical written problems',
  },
  {
    id: 'revision',
    label: 'Revision & Key Topics',
    icon: Sparkles,
    desc: 'Formula cheat sheets, bandgap comparisons, and NTC thermistor Arrhenius bandgap project investigation',
  },
];

type LessonMcq = { id: string; question: string; choices: string[]; correctIndex: number; explanation: string };

export function PhysicsChapter25Hub({ previewItem }: { previewItem?: ManagedSiteContent }) {
  const [remoteMcqs, setRemoteMcqs] = useState<LessonMcq[]>([]);
  const [mcqError, setMcqError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/school-lesson-mcqs?chapterId=g11-phy-c25', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Lesson questions are temporarily unavailable.');
        const data = await response.json() as { items: Array<{ id: string; questionText: string; options: Array<{ text: string }> }> };
        setRemoteMcqs(data.items.map((item) => ({ id: item.id, question: item.questionText,
          choices: item.options.map((option) => option.text), correctIndex: -1, explanation: '' })));
      }).catch((error: Error) => { if (!controller.signal.aborted) setMcqError(error.message); });
    return () => controller.abort();
  }, []);
  const PHYSICS_CHAPTER25_MCQS = useMemo(() => {
    if (previewItem?.subtype !== 'mcq') return remoteMcqs;
    const metadata = previewItem.metadata || {};
    const sourceId = String(metadata.sourceIdentifier || previewItem.id);
    const draft: LessonMcq = { id: sourceId, question: previewItem.body || previewItem.title,
      choices: ['A', 'B', 'C', 'D'].map((key) => String(metadata['mcq' + key] || '')),
      correctIndex: ['A', 'B', 'C', 'D'].indexOf(String(metadata.mcqCorrect || '')),
      explanation: String(metadata.mcqExplanation || '') };
    return [...remoteMcqs.filter((item) => item.id !== sourceId && item.id !== previewItem.id), draft];
  }, [remoteMcqs, previewItem]);
  const [activeTab, setActiveTab] = useState<PhysicsChapter25Module>('notes');
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({
    'note-25-1': true,
    'note-25-2': true,
    'note-25-5': true,
  });
  const [expandedExamples, setExpandedExamples] = useState<Record<string, boolean>>({
    'ex-25-1': true,
    'ex-25-2': true,
  });
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({
    'q-25-13': true,
    'q-25-15': true,
    'q-25-21': true,
  });

  // MCQ state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<string, boolean>>({});

  const toggleNote = (id: string) => {
    setExpandedNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExample = (id: string) => {
    setExpandedExamples((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleQuestion = (id: string) => {
    setExpandedQuestions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectMCQ = (mcqId: string, choiceIdx: number) => {
    if (submittedAnswers[mcqId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [mcqId]: choiceIdx }));
  };

  const handleSubmitMCQ = async (mcqId: string) => {
    const selected = selectedAnswers[mcqId];
    if (selected === undefined) return;
    if (previewItem?.subtype === 'mcq' && mcqId === String(previewItem.metadata?.sourceIdentifier || previewItem.id)) {
      setSubmittedAnswers((prev) => ({ ...prev, [mcqId]: true }));
      return;
    }
    setMcqError('');
    try {
      const response = await fetch('/api/school-lesson-mcqs', { method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapterId: 'g11-phy-c25', id: mcqId, option: String.fromCharCode(65 + selected) }) });
      if (!response.ok) throw new Error('This question is no longer available.');
      const data = await response.json() as { correctOption: string; explanation: string };
      setRemoteMcqs((items) => items.map((item) => item.id === mcqId
        ? { ...item, correctIndex: data.correctOption.charCodeAt(0) - 65, explanation: data.explanation } : item));
      setSubmittedAnswers((prev) => ({ ...prev, [mcqId]: true }));
      const originalId = mcqId.startsWith('physics:g11-phy-c25:') ? mcqId.slice('physics:g11-phy-c25:'.length) : '';
      if (!previewItem && originalId) analyticsTracker.trackMcqAttempt({
        questionId: 'phy-c25-' + originalId, selectedOption: String(selected), timeTakenMs: 0,
        context: { educationLevel: 'school', subjectId: 'physics', unitId: 'chapter-25', topicId: 'chapter-25' },
      });
    } catch (error) {
      setMcqError(error instanceof Error ? error.message : 'Could not check this answer.');
    }
  };

  const handleResetMCQ = (mcqId: string) => {
    setSelectedAnswers((prev) => {
      const updated = { ...prev };
      delete updated[mcqId];
      return updated;
    });
    setSubmittedAnswers((prev) => {
      const updated = { ...prev };
      delete updated[mcqId];
      return updated;
    });
  };

  const mcqScore = useMemo(() => {
    let correct = 0;
    PHYSICS_CHAPTER25_MCQS.forEach((mcq) => {
      if (submittedAnswers[mcq.id] && selectedAnswers[mcq.id] === mcq.correctIndex) {
        correct++;
      }
    });
    return {
      correct,
      total: PHYSICS_CHAPTER25_MCQS.length,
      attempted: Object.keys(submittedAnswers).length,
    };
  }, [PHYSICS_CHAPTER25_MCQS, selectedAnswers, submittedAnswers]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <header className="border-b border-sky-100 bg-white">
        <div className="mx-auto w-full px-3.5 py-6 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Grade 11 Physics', href: '/subjects/g11-sci-physics' },
              { label: 'Chapter 25: Energy Levels', href: '#' },
            ]}
          />
          <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
                <Zap className="h-3.5 w-3.5 text-sky-600" />
                Unit 25 · {PHYSICS_CHAPTER25_METADATA.curriculumArea}
              </div>
              <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                {PHYSICS_CHAPTER25_METADATA.title}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {PHYSICS_CHAPTER25_METADATA.subtitle}</p>
            </div>
            <Link
              href="/subjects/g11-sci-physics"
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              All Physics Chapters
            </Link>
          </div>

          {/* Module Nav Tabs */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
            {MODULE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto w-full px-3.5 py-8 sm:px-6 lg:px-8">
        {/* TAB 1: NOTES & THEORY */}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4">
              <h2 className="text-base font-bold text-sky-950">
                Chapter 25 Core Theory: Atomic Energy Levels, Band Theory, and Semiconductor Electronics
              </h2>
              <p className="mt-1 text-xs text-sky-800">
                Bohr quantization, energy band splitting in solids, conduction/valence bands, doping kinetics, and p-n junction rectification.
              </p>
            </div>

            {/* Interactive Bohr Quantum Ladder */}
            <BohrEnergyLevelsHydrogenSimulator />

            {/* Note Sections */}
            <div className="space-y-4">
              {PHYSICS_CHAPTER25_NOTES.map((note) => {
                const isOpen = expandedNotes[note.id] ?? false;
                return (
                  <div
                    key={note.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition"
                  >
                    <button
                      onClick={() => toggleNote(note.id)}
                      className="flex w-full items-center justify-between border-b border-slate-100 px-5 py-4 text-left transition hover:bg-slate-50"
                    >
                      <h3 className="text-base font-bold text-slate-900">{note.title}</h3>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-slate-400" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 py-4">
                        <div className="prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-4 border-t border-sky-50 pt-4">
                          <MathRenderer content={note.content} />
                        </div>

                        {note.keyTakeaways && note.keyTakeaways.length > 0 && (
                          <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/40 p-3">
                            <span className="text-xs font-bold text-sky-900">Key Takeaways:</span>
                            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700">
                              {note.keyTakeaways.map((takeaway, tIdx) => (
                                <li key={tIdx}>
                                  <MathRenderer content={takeaway} />
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Energy Band Structure Comparison SVG */}
            <EnergyBandStructureComparisonSVG />

            {/* p-n Junction Depletion Layer Interactive SVG */}
            <PNJunctionDepletionLayerSVG />
          </div>
        )}

        {/* TAB 2: SOLVED EXAMPLES */}
        {activeTab === 'numericals' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4">
              <h2 className="text-base font-bold text-sky-950">
                Textbook Worked Examples (4 Solved Problems)
              </h2>
              <p className="mt-1 text-xs text-sky-800">
                Detailed step-by-step mathematical working, photon emission wavelengths, semiconductor bandgap estimations, and carrier densities.
              </p>
            </div>

            <div className="space-y-4">
              {PHYSICS_CHAPTER25_WORKED_EXAMPLES.map((ex, idx) => {
                const isOpen = expandedExamples[ex.id] ?? false;
                return (
                  <div
                    key={ex.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <button
                      onClick={() => toggleExample(ex.id)}
                      className="flex w-full items-center justify-between border-b border-slate-100 px-5 py-4 text-left transition hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-xs font-bold text-sky-800">
                          {idx + 1}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">{ex.title}</h3>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-slate-400" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 py-4 space-y-4 text-sm">
                        <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                            Problem Statement
                          </span>
                          <div className="text-slate-800 font-medium leading-relaxed">
                            <MathRenderer content={ex.problem} />
                          </div>
                        </div>

                        {/* Given Data Grid */}
                        <div className="rounded-xl border border-sky-100 bg-sky-50/30 p-3">
                          <span className="text-xs font-bold text-sky-900 block mb-2">Given Parameters:</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            {Object.entries(ex.given).map(([key, val]) => (
                              <div key={key} className="flex justify-between border-b border-sky-100 pb-1">
                                <span className="text-slate-600"><MathRenderer content={key} />:</span>
                                <span className="font-mono font-semibold text-slate-900"><MathRenderer content={val} /></span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Formula */}
                        <div className="text-xs text-slate-700">
                          <span className="font-bold text-sky-900">Governing Formula:</span>{' '}
                          <code className="bg-sky-50 text-sky-800 px-2 py-0.5 rounded font-mono">
                            <MathRenderer content={`$${ex.formula}$`} />
                          </code>
                        </div>

                        {/* Steps */}
                        <div>
                          <span className="text-xs font-bold text-slate-700 block mb-2">Step-by-Step Solution:</span>
                          <ol className="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">
                            {ex.steps.map((st, sIdx) => (
                              <li key={sIdx}>
                                <MathRenderer content={st} />
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* Result Banner */}
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 flex items-center justify-between">
                          <div>
                            <span className="text-xs font-bold text-emerald-900 block">Final Result:</span>
                            <span className="text-sm font-black text-emerald-800 font-mono">
                              <MathRenderer content={ex.result} />
                            </span>
                          </div>
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        </div>

                        {/* Scientific Explanation */}
                        {ex.explanation && (
                          <div className="text-xs text-slate-600 italic border-l-2 border-sky-400 pl-3">
                            {ex.explanation}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: EXERCISES & PRACTICE */}
        {activeTab === 'exercises' && (
          <div className="space-y-8">
            {/* MCQs Section */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Official Curriculum MCQs ({PHYSICS_CHAPTER25_MCQS.length} Questions)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Interactive single-choice questions with verified official answer keys and step-by-step scientific feedback.
                  </p>
                </div>
                {mcqScore.attempted > 0 && (
                  <div className="rounded-xl bg-sky-100 px-3 py-1.5 text-xs font-bold text-sky-900 self-start">
                    Score: {mcqScore.correct} / {mcqScore.total}
                  </div>
                )}
              </div>

              {mcqError && <p role="alert" className="text-sm text-rose-700">{mcqError}</p>}
              <div className="space-y-4">
                {PHYSICS_CHAPTER25_MCQS.map((mcq, mIdx) => {
                  const isSubmitted = submittedAnswers[mcq.id] ?? false;
                  const selectedIdx = selectedAnswers[mcq.id];
                  const isCorrect = selectedIdx === mcq.correctIndex;

                  return (
                    <div
                      key={mcq.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-800">
                          {mIdx + 1}
                        </span>
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-slate-900">
                            <MathRenderer content={mcq.question} />
                          </div>

                          {/* Choices */}
                          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {mcq.choices.map((choice, cIdx) => {
                              const letter = String.fromCharCode(65 + cIdx);
                              const isSelected = selectedIdx === cIdx;
                              let btnClass = 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100';

                              if (isSubmitted) {
                                if (cIdx === mcq.correctIndex) {
                                  btnClass = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold';
                                } else if (isSelected && !isCorrect) {
                                  btnClass = 'border-rose-300 bg-rose-50 text-rose-900 line-through';
                                } else {
                                  btnClass = 'border-slate-100 bg-slate-50/50 text-slate-400 opacity-60';
                                }
                              } else if (isSelected) {
                                btnClass = 'border-sky-500 bg-sky-50 text-sky-900 font-semibold ring-2 ring-sky-200';
                              }

                              return (
                                <button
                                  key={cIdx}
                                  type="button"
                                  onClick={() => handleSelectMCQ(mcq.id, cIdx)}
                                  disabled={isSubmitted}
                                  className={`flex items-center gap-2.5 rounded-xl border p-3 text-left text-xs transition ${btnClass}`}
                                >
                                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white border border-slate-200 text-[10px] font-bold text-slate-600 shadow-2xs">
                                    {letter}
                                  </span>
                                  <span className="flex-1">
                                    <MathRenderer content={choice} />
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Action & Feedback */}
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                            {!isSubmitted ? (
                              <button
                                type="button"
                                onClick={() => void handleSubmitMCQ(mcq.id)}
                                disabled={selectedIdx === undefined}
                                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                                  selectedIdx !== undefined
                                    ? 'bg-sky-600 text-white hover:bg-sky-700 shadow-sm'
                                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                }`}
                              >
                                Check Answer
                              </button>
                            ) : (
                              <div className="flex items-center gap-2">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                                    isCorrect
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-rose-100 text-rose-800'
                                  }`}
                                >
                                  {isCorrect ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                                  {isCorrect ? 'Correct!' : 'Incorrect'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleResetMCQ(mcq.id)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                                >
                                  <RotateCcw className="h-3 w-3" /> Retry
                                </button>
                              </div>
                            )}
                          </div>

                          {/* Explanation */}
                          {isSubmitted && (
                            <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50/50 p-3 text-xs text-sky-950">
                              <span className="font-bold block mb-1">Scientific Explanation:</span>
                              <MathRenderer content={mcq.explanation} />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Written Questions Section */}
            <div className="pt-6 border-t border-slate-200">
              <div className="mb-4">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Written Exercise Questions ({PHYSICS_CHAPTER25_EXERCISES_WRITTEN.length} Questions)
                </h3>
                <p className="text-xs text-slate-600">
                  Comprehensive theoretical derivations, semiconductor physics, bandgap principles, and p-n junction barrier dynamics.
                </p>
              </div>

              <div className="space-y-4">
                {PHYSICS_CHAPTER25_EXERCISES_WRITTEN.map((q) => {
                  const isOpen = expandedQuestions[q.id] ?? false;
                  return (
                    <div
                      key={q.id}
                      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                    >
                      <button
                        onClick={() => toggleQuestion(q.id)}
                        className="flex w-full items-center justify-between border-b border-slate-100 px-5 py-4 text-left transition hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-xs font-bold text-sky-800">
                            Q{q.questionNumber}
                          </span>
                          <div>
                            <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 mb-0.5">
                              {q.category}
                            </span>
                            <h4 className="text-sm font-bold text-slate-900">{q.title}</h4>
                          </div>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 text-slate-400" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-slate-400" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-5 py-4 space-y-4 text-sm">
                          {/* Question Prompt */}
                          <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100 text-slate-800 font-medium">
                            <MathRenderer content={q.prompt} />
                          </div>

                          {/* Subparts if present */}
                          {q.subparts && q.subparts.length > 0 && (
                            <div className="space-y-3">
                              {q.subparts.map((sub, sIdx) => (
                                <div
                                  key={sIdx}
                                  className="rounded-xl border border-sky-100 bg-sky-50/20 p-3 text-xs space-y-2"
                                >
                                  <div className="font-bold text-sky-900 flex items-start gap-1.5">
                                    <span className="text-sky-700">{sub.label}</span>
                                    <span><MathRenderer content={sub.prompt} /></span>
                                  </div>
                                  <div className="border-t border-sky-100 pt-2 text-slate-700 leading-relaxed">
                                    <span className="font-semibold text-slate-900 block mb-0.5">Answer:</span>
                                    <MathRenderer content={sub.answer} />
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Top-level Answer for non-subpart questions */}
                          {(!q.subparts || q.subparts.length === 0) && (
                            <div className="rounded-xl border border-emerald-100 bg-emerald-50/30 p-3 text-xs leading-relaxed text-slate-800">
                              <span className="font-bold text-emerald-900 block mb-1">Complete Solution:</span>
                              <MathRenderer content={q.answer} />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: REVISION & KEY TOPICS */}
        {activeTab === 'revision' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4">
              <h2 className="text-base font-bold text-sky-950">
                Chapter 25 Rapid Revision Matrix
              </h2>
              <p className="mt-1 text-xs text-sky-800">
                Essential formula summaries, physical principles, and laboratory project work for quick review and exam preparation.
              </p>
            </div>

            {/* Formula Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PHYSICS_CHAPTER25_REVISION_CONCEPTS.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                >
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-sky-600" />
                    {rev.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {rev.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                    {rev.formulae.map((f, fIdx) => (
                      <span
                        key={fIdx}
                        className="rounded-lg bg-sky-50 border border-sky-100 px-2.5 py-1 text-xs font-mono font-bold text-sky-800"
                      >
                        <MathRenderer content={`$${f}$`} />
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Project Work Card */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 shadow-sm">
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900 uppercase tracking-wider">
                Laboratory Project Investigation
              </span>
              <h3 className="mt-2 text-base font-bold text-amber-950">
                {PHYSICS_CHAPTER25_PROJECT_WORK.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-amber-900">
                <MathRenderer content={PHYSICS_CHAPTER25_PROJECT_WORK.description} />
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default PhysicsChapter25Hub;
