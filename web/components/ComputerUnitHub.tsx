'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  RotateCcw,
  Check,
  X,
  CheckCircle,
  AlertCircle,
  Layers,
} from 'lucide-react';

import { Breadcrumb } from './Breadcrumb';

// Visual Components
import {
  VonNeumannArchitectureVisual,
  LogicGatesVisual,
  OperatingSystemLayersVisual,
  SpreadsheetCalculatorVisual,
  FlowchartCompilationVisual,
  WebTechnologyVisual,
  MultimediaTimelineVisual,
  InformationSecurityVisual,
} from './ComputerUnitVisuals';

// Learning Data imports
import {
  COMPUTER_UNIT1_METADATA,
  COMPUTER_UNIT1_NOTES,
  COMPUTER_UNIT1_WORKED_EXAMPLES,
  COMPUTER_UNIT1_MCQS,
  COMPUTER_UNIT1_EXERCISES_WRITTEN,
  COMPUTER_UNIT1_REVISION_CONCEPTS,
} from '../../shared/data/computerUnit1Learning';

import {
  COMPUTER_UNIT2_METADATA,
  COMPUTER_UNIT2_NOTES,
  COMPUTER_UNIT2_WORKED_EXAMPLES,
  COMPUTER_UNIT2_MCQS,
  COMPUTER_UNIT2_EXERCISES_WRITTEN,
  COMPUTER_UNIT2_REVISION_CONCEPTS,
} from '../../shared/data/computerUnit2Learning';

import {
  COMPUTER_UNIT3_METADATA,
  COMPUTER_UNIT3_NOTES,
  COMPUTER_UNIT3_WORKED_EXAMPLES,
  COMPUTER_UNIT3_MCQS,
  COMPUTER_UNIT3_EXERCISES_WRITTEN,
  COMPUTER_UNIT3_REVISION_CONCEPTS,
} from '../../shared/data/computerUnit3Learning';

import {
  COMPUTER_UNIT4_METADATA,
  COMPUTER_UNIT4_NOTES,
  COMPUTER_UNIT4_WORKED_EXAMPLES,
  COMPUTER_UNIT4_MCQS,
  COMPUTER_UNIT4_EXERCISES_WRITTEN,
  COMPUTER_UNIT4_REVISION_CONCEPTS,
} from '../../shared/data/computerUnit4Learning';

import {
  COMPUTER_UNIT5_METADATA,
  COMPUTER_UNIT5_NOTES,
  COMPUTER_UNIT5_WORKED_EXAMPLES,
  COMPUTER_UNIT5_MCQS,
  COMPUTER_UNIT5_EXERCISES_WRITTEN,
  COMPUTER_UNIT5_REVISION_CONCEPTS,
} from '../../shared/data/computerUnit5Learning';

import {
  COMPUTER_UNIT6_METADATA,
  COMPUTER_UNIT6_NOTES,
  COMPUTER_UNIT6_WORKED_EXAMPLES,
  COMPUTER_UNIT6_MCQS,
  COMPUTER_UNIT6_EXERCISES_WRITTEN,
  COMPUTER_UNIT6_REVISION_CONCEPTS,
} from '../../shared/data/computerUnit6Learning';

import {
  COMPUTER_UNIT7_METADATA,
  COMPUTER_UNIT7_NOTES,
  COMPUTER_UNIT7_WORKED_EXAMPLES,
  COMPUTER_UNIT7_MCQS,
  COMPUTER_UNIT7_EXERCISES_WRITTEN,
  COMPUTER_UNIT7_REVISION_CONCEPTS,
} from '../../shared/data/computerUnit7Learning';

import {
  COMPUTER_UNIT8_METADATA,
  COMPUTER_UNIT8_NOTES,
  COMPUTER_UNIT8_WORKED_EXAMPLES,
  COMPUTER_UNIT8_MCQS,
  COMPUTER_UNIT8_EXERCISES_WRITTEN,
  COMPUTER_UNIT8_REVISION_CONCEPTS,
} from '../../shared/data/computerUnit8Learning';

export type ComputerUnitModule = 'notes' | 'numericals' | 'exercises' | 'important';

interface ComputerUnitHubProps {
  unitNumber: number;
}

export function ComputerUnitHub({ unitNumber }: ComputerUnitHubProps) {
  const [activeModule, setActiveModule] = useState<ComputerUnitModule>('notes');
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  // MCQ interactive state
  const [mcqSelected, setMcqSelected] = useState<Record<string, number>>({});
  const [mcqChecked, setMcqChecked] = useState<Record<string, boolean>>({});

  // Resolve unit dataset
  const unitData = useMemo(() => {
    switch (unitNumber) {
      case 1:
        return {
          meta: COMPUTER_UNIT1_METADATA,
          notes: COMPUTER_UNIT1_NOTES,
          examples: COMPUTER_UNIT1_WORKED_EXAMPLES,
          mcqs: COMPUTER_UNIT1_MCQS,
          written: COMPUTER_UNIT1_EXERCISES_WRITTEN,
          revision: COMPUTER_UNIT1_REVISION_CONCEPTS,
          visual: <VonNeumannArchitectureVisual />,
        };
      case 2:
        return {
          meta: COMPUTER_UNIT2_METADATA,
          notes: COMPUTER_UNIT2_NOTES,
          examples: COMPUTER_UNIT2_WORKED_EXAMPLES,
          mcqs: COMPUTER_UNIT2_MCQS,
          written: COMPUTER_UNIT2_EXERCISES_WRITTEN,
          revision: COMPUTER_UNIT2_REVISION_CONCEPTS,
          visual: <LogicGatesVisual />,
        };
      case 3:
        return {
          meta: COMPUTER_UNIT3_METADATA,
          notes: COMPUTER_UNIT3_NOTES,
          examples: COMPUTER_UNIT3_WORKED_EXAMPLES,
          mcqs: COMPUTER_UNIT3_MCQS,
          written: COMPUTER_UNIT3_EXERCISES_WRITTEN,
          revision: COMPUTER_UNIT3_REVISION_CONCEPTS,
          visual: <OperatingSystemLayersVisual />,
        };
      case 4:
        return {
          meta: COMPUTER_UNIT4_METADATA,
          notes: COMPUTER_UNIT4_NOTES,
          examples: COMPUTER_UNIT4_WORKED_EXAMPLES,
          mcqs: COMPUTER_UNIT4_MCQS,
          written: COMPUTER_UNIT4_EXERCISES_WRITTEN,
          revision: COMPUTER_UNIT4_REVISION_CONCEPTS,
          visual: <SpreadsheetCalculatorVisual />,
        };
      case 5:
        return {
          meta: COMPUTER_UNIT5_METADATA,
          notes: COMPUTER_UNIT5_NOTES,
          examples: COMPUTER_UNIT5_WORKED_EXAMPLES,
          mcqs: COMPUTER_UNIT5_MCQS,
          written: COMPUTER_UNIT5_EXERCISES_WRITTEN,
          revision: COMPUTER_UNIT5_REVISION_CONCEPTS,
          visual: <FlowchartCompilationVisual />,
        };
      case 6:
        return {
          meta: COMPUTER_UNIT6_METADATA,
          notes: COMPUTER_UNIT6_NOTES,
          examples: COMPUTER_UNIT6_WORKED_EXAMPLES,
          mcqs: COMPUTER_UNIT6_MCQS,
          written: COMPUTER_UNIT6_EXERCISES_WRITTEN,
          revision: COMPUTER_UNIT6_REVISION_CONCEPTS,
          visual: <WebTechnologyVisual />,
        };
      case 7:
        return {
          meta: COMPUTER_UNIT7_METADATA,
          notes: COMPUTER_UNIT7_NOTES,
          examples: COMPUTER_UNIT7_WORKED_EXAMPLES,
          mcqs: COMPUTER_UNIT7_MCQS,
          written: COMPUTER_UNIT7_EXERCISES_WRITTEN,
          revision: COMPUTER_UNIT7_REVISION_CONCEPTS,
          visual: <MultimediaTimelineVisual />,
        };
      case 8:
      default:
        return {
          meta: COMPUTER_UNIT8_METADATA,
          notes: COMPUTER_UNIT8_NOTES,
          examples: COMPUTER_UNIT8_WORKED_EXAMPLES,
          mcqs: COMPUTER_UNIT8_MCQS,
          written: COMPUTER_UNIT8_EXERCISES_WRITTEN,
          revision: COMPUTER_UNIT8_REVISION_CONCEPTS,
          visual: <InformationSecurityVisual />,
        };
    }
  }, [unitNumber]);

  const { meta, notes, examples, mcqs, written, revision, visual } = unitData;

  // MCQ score calculations
  const mcqScore = useMemo(() => {
    let correct = 0;
    let attempted = 0;
    mcqs.forEach((m) => {
      if (mcqChecked[m.id]) {
        attempted += 1;
        if (mcqSelected[m.id] === m.correctIndex) {
          correct += 1;
        }
      }
    });
    return { correct, attempted, total: mcqs.length };
  }, [mcqs, mcqSelected, mcqChecked]);

  const handleMcqSelect = (id: string, index: number) => {
    setMcqSelected((prev) => ({ ...prev, [id]: index }));
    setMcqChecked((prev) => ({ ...prev, [id]: false }));
  };

  const handleMcqCheck = (id: string) => {
    setMcqChecked((prev) => ({ ...prev, [id]: true }));
  };

  const handleMcqResetAll = () => {
    setMcqSelected({});
    setMcqChecked({});
  };

  // Next / Prev unit links
  const prevUnit = unitNumber > 1 ? `/subjects/g11-sci-cs/chapters/g11-cs-c0${unitNumber - 1}` : null;
  const nextUnit = unitNumber < 8 ? `/subjects/g11-sci-cs/chapters/g11-cs-c0${unitNumber + 1}` : null;

  const MODULES: { id: ComputerUnitModule; label: string; icon: React.ElementType; desc: string }[] = [
    {
      id: 'notes',
      label: 'Notes & Concepts',
      icon: BookOpen,
      desc: 'Syllabus-aligned theoretical explanations, principles, taxonomies, and technical architectures.',
    },
    {
      id: 'numericals',
      label: 'Solved Examples / Practical',
      icon: Calculator,
      desc: 'Step-by-step problem statements, calculations, conversions, algorithms, and annotated code.',
    },
    {
      id: 'exercises',
      label: 'Exercises & Practice',
      icon: HelpCircle,
      desc: 'Interactive MCQs with immediate checks plus complete source questions with all subparts answered.',
    },
    {
      id: 'important',
      label: 'Important Questions & Revision',
      icon: Sparkles,
      desc: 'High-yield curriculum summaries, exam pitfalls, comparison matrices, and quick revision takeaways.',
    },
  ];

  return (
    <div className={`min-h-screen bg-slate-50/60 pb-16 ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}>
      {/* Top Header & Breadcrumb */}
      <div className="border-b border-indigo-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumb
              items={[
                { label: 'Grade 11', href: '/grades/11' },
                { label: 'Computer Science', href: '/subjects/g11-sci-cs' },
                { label: `Unit ${meta.unitNumber}: ${meta.title}`, href: '#' },
              ]}
            />
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Text Size:</span>
              <button
                onClick={() => setFontSize('normal')}
                className={`rounded px-2 py-1 text-xs font-bold transition ${
                  fontSize === 'normal' ? 'bg-[#5B4BCE] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`rounded px-2.5 py-1 text-sm font-bold transition ${
                  fontSize === 'large' ? 'bg-[#5B4BCE] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                A+
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Unit Hero Banner */}
      <div className="bg-gradient-to-r from-[#40359B] via-[#5B4BCE] to-[#19A7B5] text-white py-8 sm:py-10 shadow-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-white/20 px-3 py-0.5 backdrop-blur-xs font-mono">
                  UNIT {meta.unitNumber}
                </span>
                <span className="rounded-full bg-cyan-400/20 px-3 py-0.5 backdrop-blur-xs text-cyan-200 border border-cyan-300/30">
                  CDC: {meta.curriculumCode}
                </span>
                <span className="rounded-full bg-emerald-400/20 px-3 py-0.5 backdrop-blur-xs text-emerald-200 border border-emerald-300/30">
                  {meta.workingHours} Teaching Hours • {meta.theoryMarks} Theory Marks
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{meta.title}</h1>
              <p className="text-sm sm:text-base text-indigo-100">{meta.nepaliTitle}</p>
              <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed pt-1">{meta.description}</p>
            </div>

            {/* Quick Stream Badges */}
            <div className="flex flex-col gap-2 rounded-2xl bg-white/10 p-3.5 backdrop-blur-md border border-white/15 text-xs">
              <span className="font-bold uppercase tracking-wider text-cyan-200">Applicable Streams:</span>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-white/20 px-2 py-1 font-semibold">Grade 11 Science</span>
                <span className="rounded-md bg-white/20 px-2 py-1 font-semibold">Grade 11 Management</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Tab Navigation */}
      <div className="sticky top-0 z-30 border-b border-indigo-100 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-2 sm:space-x-4 overflow-x-auto py-2.5">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveModule(mod.id)}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-[#5B4BCE] text-white shadow-md'
                      : 'text-slate-600 hover:bg-indigo-50/80 hover:text-[#5B4BCE]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8">
        {/* MODULE 1: NOTES & CONCEPTS */}
        {activeModule === 'notes' && (
          <div className="space-y-8">
            {/* Table of Contents - Main Topics Only (Strict Constraint) */}
            <div className="rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-xs">
              <div className="flex items-center gap-2 pb-3 border-b border-indigo-100">
                <Layers className="h-4 w-4 text-[#5B4BCE]" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Table of Contents (Main Topics)
                </h3>
              </div>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {notes.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex items-center gap-2 rounded-xl bg-white p-2.5 border border-indigo-50 text-xs font-semibold text-slate-800 transition hover:border-[#5B4BCE] hover:text-[#5B4BCE] shadow-2xs"
                  >
                    <span className="font-mono font-bold text-[#5B4BCE] shrink-0">{sec.sectionNumber}</span>
                    <span className="line-clamp-1">{sec.title}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Visual Architecture Diagram (if present) */}
            {visual && <div>{visual}</div>}

            {/* Note Sections */}
            <div className="space-y-8">
              {notes.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="rounded-3xl border border-indigo-100/90 bg-white p-6 sm:p-8 shadow-sm scroll-mt-20"
                >
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                    <span className="font-mono text-sm font-extrabold text-[#5B4BCE] bg-[#F0EDFF] px-2.5 py-1 rounded-lg">
                      Section {sec.sectionNumber}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{sec.title}</h2>
                  </div>

                  {sec.summary && (
                    <p className="mt-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 italic">
                      {sec.summary}
                    </p>
                  )}

                  {/* Render Note Content */}
                  <div className="mt-6 prose prose-indigo max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-700 prose-p:leading-relaxed prose-li:text-slate-700 prose-code:font-mono prose-code:text-[#5B4BCE] prose-code:bg-indigo-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-slate-900 prose-pre:text-slate-100">
                    <div
                      className="whitespace-pre-line font-sans"
                      dangerouslySetInnerHTML={{
                        __html: sec.content
                          .replace(/### (.*)/g, '<h3 class="text-lg font-bold text-slate-900 mt-6 mb-2">$1</h3>')
                          .replace(/#### (.*)/g, '<h4 class="text-base font-bold text-[#40359B] mt-4 mb-2">$1</h4>')
                          .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>')
                          .replace(/\*(.*?)\*/g, '<em class="italic text-slate-800">$1</em>'),
                      }}
                    />
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}

        {/* MODULE 2: SOLVED EXAMPLES / PRACTICAL */}
        {activeModule === 'numericals' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900">Solved Examples, Code & Practical Demonstrations</h2>
              <p className="text-xs text-slate-600 mt-1">
                Complete step-by-step problem formulations, binary/decimal calculations, circuit derivations, and standard C programs.
              </p>
            </div>

            <div className="space-y-6">
              {examples.map((ex, idx) => (
                <div
                  key={ex.id || idx}
                  className="rounded-3xl border border-indigo-100 bg-white p-6 sm:p-8 shadow-sm space-y-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-[#5B4BCE] px-2.5 py-1 text-xs font-mono font-bold text-white">
                      Worked Example {idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{ex.title}</h3>
                  </div>

                  <div className="rounded-2xl bg-[#F7F5FF] p-4 border border-indigo-100/80">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#5B4BCE]">Problem Statement:</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">{ex.problem}</p>
                  </div>

                  {/* Steps */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Step-by-Step Solution:</p>
                    <div className="space-y-2">
                      {ex.steps.map((step, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 border border-slate-100 text-xs sm:text-sm font-sans"
                        >
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-indigo-100 font-bold text-[#5B4BCE] text-xs">
                            {sIdx + 1}
                          </span>
                          <p className="text-slate-800 leading-relaxed font-mono whitespace-pre-wrap">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Result & Takeaway */}
                  {ex.result && (
                    <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-200">
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Final Result / Takeaway:</p>
                      <p className="mt-1 text-sm font-bold text-emerald-950 font-mono">{ex.result}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MODULE 3: EXERCISES & PRACTICE */}
        {activeModule === 'exercises' && (
          <div className="space-y-8">
            {/* Interactive MCQs Section */}
            <div className="rounded-3xl border border-indigo-100 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Interactive Multiple Choice Questions (MCQs)</h2>
                  <p className="text-xs text-slate-600 mt-1">
                    Select the single best answer, click &quot;Check Answer&quot; for instant feedback, or reset to retry.
                  </p>
                </div>

                {/* Score Counter */}
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#F0EDFF] px-4 py-2 border border-indigo-100 text-xs font-bold text-[#40359B]">
                    Score: {mcqScore.correct} / {mcqScore.attempted} (Total: {mcqScore.total})
                  </div>
                  <button
                    onClick={handleMcqResetAll}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset All
                  </button>
                </div>
              </div>

              {/* MCQ Cards */}
              <div className="space-y-5">
                {mcqs.map((mcq, idx) => {
                  const isChecked = mcqChecked[mcq.id];
                  const userChoice = mcqSelected[mcq.id];
                  const isCorrect = userChoice === mcq.correctIndex;

                  return (
                    <div
                      key={mcq.id}
                      className={`rounded-2xl border p-4 sm:p-5 transition ${
                        isChecked
                          ? isCorrect
                            ? 'border-emerald-300 bg-emerald-50/30'
                            : 'border-rose-300 bg-rose-50/30'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Question {idx + 1}
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-bold text-slate-900">{mcq.question}</p>

                      {/* Options */}
                      <div className="mt-3 space-y-2">
                        {mcq.choices.map((choice, cIdx) => {
                          const isSelected = userChoice === cIdx;
                          let optStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';

                          if (isChecked) {
                            if (cIdx === mcq.correctIndex) {
                              optStyle = 'border-emerald-500 bg-emerald-100 text-emerald-950 font-bold';
                            } else if (isSelected) {
                              optStyle = 'border-rose-500 bg-rose-100 text-rose-950 font-bold';
                            } else {
                              optStyle = 'border-slate-200 bg-slate-50 text-slate-400 opacity-60';
                            }
                          } else if (isSelected) {
                            optStyle = 'border-[#5B4BCE] bg-indigo-50 text-[#5B4BCE] font-bold shadow-xs';
                          }

                          return (
                            <button
                              key={cIdx}
                              disabled={isChecked}
                              onClick={() => handleMcqSelect(mcq.id, cIdx)}
                              className={`w-full flex items-center justify-between rounded-xl border p-3 text-left text-xs sm:text-sm transition ${optStyle}`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="font-bold text-xs uppercase opacity-75">
                                  {String.fromCharCode(65 + cIdx)}.
                                </span>
                                <span>{choice}</span>
                              </div>
                              {isChecked && cIdx === mcq.correctIndex && (
                                <Check className="h-4 w-4 text-emerald-700 shrink-0" />
                              )}
                              {isChecked && isSelected && !isCorrect && (
                                <X className="h-4 w-4 text-rose-700 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Actions & Feedback */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2">
                        {!isChecked ? (
                          <button
                            disabled={userChoice === undefined}
                            onClick={() => handleMcqCheck(mcq.id)}
                            className="rounded-xl bg-[#5B4BCE] px-4 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#40359B] disabled:opacity-40"
                          >
                            Check Answer
                          </button>
                        ) : (
                          <div className="flex items-center gap-3">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                isCorrect
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {isCorrect ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                              {isCorrect ? 'Correct!' : 'Incorrect'}
                            </span>
                            <button
                              onClick={() => {
                                setMcqChecked((prev) => ({ ...prev, [mcq.id]: false }));
                              }}
                              className="text-xs font-bold text-[#5B4BCE] hover:underline"
                            >
                              Retry
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Explanation */}
                      {isChecked && mcq.explanation && (
                        <div className="mt-3 rounded-xl bg-indigo-50/60 p-3 border border-indigo-100 text-xs text-indigo-950">
                          <p className="font-bold text-[#5B4BCE]">Explanation:</p>
                          <p className="mt-0.5 leading-relaxed">{mcq.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Complete Written Exercises Section */}
            <div className="rounded-3xl border border-indigo-100 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Curriculum Written Questions & Complete Solutions
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Every source question numbered sequentially from Question 1. All subparts (a, b, c...) answered with step-by-step clarity.
                </p>
              </div>

              {/* Questions List */}
              <div className="space-y-6">
                {written.map((q, qIdx) => (
                  <div
                    key={q.id || qIdx}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-[#5B4BCE]">
                          Question {q.questionNumber || qIdx + 1}
                        </span>
                        <h3 className="mt-2 text-base sm:text-lg font-bold text-slate-900">{q.title}</h3>
                        {q.prompt && <p className="mt-1 text-xs sm:text-sm text-slate-600 italic">{q.prompt}</p>}
                      </div>
                    </div>

                    {/* Subparts */}
                    {q.subparts && q.subparts.length > 0 && (
                      <div className="space-y-3 pt-2">
                        {q.subparts.map((sub, sIdx) => (
                          <div
                            key={sIdx}
                            className="rounded-xl border border-indigo-50 bg-[#F7F5FF] p-4 text-xs sm:text-sm space-y-2"
                          >
                            <p className="font-bold text-[#40359B]">
                              ({sub.label}) {sub.prompt}
                            </p>
                            <div className="text-slate-800 leading-relaxed font-sans pl-2 border-l-2 border-[#5B4BCE]/40 whitespace-pre-wrap">
                              {sub.answer}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODULE 4: IMPORTANT QUESTIONS & REVISION */}
        {activeModule === 'important' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900">High-Yield Revision & Important Examination Concepts</h2>
              <p className="text-xs text-slate-600 mt-1">
                Concise summaries, taxonomy checklists, and key exam pitfalls for rapid pre-examination mastery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {revision.map((rev, rIdx) => (
                <div
                  key={rIdx}
                  className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#5B4BCE]" />
                    <h3 className="text-base font-bold text-slate-900">{rev.title}</h3>
                  </div>

                  {rev.summary && (
                    <p className="text-xs text-slate-600 leading-relaxed">{rev.summary}</p>
                  )}

                  {rev.keyTakeaway && (
                    <div className="rounded-xl bg-[#F0EDFF] p-3 border border-indigo-100 text-xs">
                      <p className="font-bold text-[#40359B]">Key Takeaway:</p>
                      <p className="mt-0.5 text-slate-700 font-semibold">{rev.keyTakeaway}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Unit Pagination Navigation */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
          {prevUnit ? (
            <Link
              href={prevUnit}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-xs hover:border-[#5B4BCE] hover:text-[#5B4BCE] transition"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous Unit</span>
            </Link>
          ) : (
            <div />
          )}

          <Link
            href="/subjects/g11-sci-cs"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 transition"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>All Units Overview</span>
          </Link>

          {nextUnit ? (
            <Link
              href={nextUnit}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5B4BCE] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#40359B] transition"
            >
              <span>Next Unit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
