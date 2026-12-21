'use client';

import React, { useState, useMemo, useRef } from 'react';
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
  Copy,
  Terminal,
  Code,
  FileCode,
} from 'lucide-react';

import { Breadcrumb } from './Breadcrumb';
import { MathRenderer } from './MathRenderer';
import { analyticsTracker } from '../lib/analytics/tracker';
import { AbbreviationPanel } from './AbbreviationPanel';
import { extractAbbreviationsFromText } from '../../shared/lib/abbreviations';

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

/**
 * Enhanced CodeBlock component with VS Code dark styling,
 * syntax highlighting cues, and an accessible one-click copy button.
 */
function CodeBlockViewer({ code, language = 'c', title }: { code: string; language?: string; title?: string }) {
  const [copied, setCopied] = useState(false);

  const cleanCode = useMemo(() => {
    let text = code.trim();
    if (text.startsWith('```')) {
      const firstNewline = text.indexOf('\n');
      if (firstNewline !== -1) {
        text = text.substring(firstNewline + 1);
      }
      if (text.endsWith('```')) {
        text = text.substring(0, text.length - 3);
      }
    }
    return text.trim();
  }, [code]);

  const handleCopy = () => {
    navigator.clipboard.writeText(cleanCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#1e1e2e] shadow-lg my-4 text-left">
      <div className="flex items-center justify-between border-b border-slate-700/80 bg-[#181825] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </div>
          <FileCode className="h-4 w-4 text-indigo-400" />
          <span className="text-xs font-mono font-semibold text-slate-300">
            {title || `${language.toUpperCase()} Source Code`}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-700 hover:text-white"
          title="Copy code to clipboard"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto p-4 text-xs sm:text-sm font-mono leading-relaxed text-[#cdd6f4]">
        <pre className="m-0 p-0 whitespace-pre">
          <code>{cleanCode}</code>
        </pre>
      </div>
    </div>
  );
}

/**
 * Custom Computer Content Renderer that seamlessly parses:
 * - Markdown tables with complete 4-sided borders
 * - Fenced C/HTML code blocks with VS Code viewer
 * - LaTeX math with KaTeX via MathRenderer
 * - Headings (### -> H3, #### -> H4) without raw # leaks
 * - Lists, bold, italics
 */
function ComputerContentRenderer({ content }: { content: string }) {
  // If content contains code blocks (```c or ```), split into code and prose segments
  const segments = useMemo(() => {
    const rawSegments: { type: 'code' | 'prose'; code?: string; prose?: string; lang?: string }[] = [];
    const codeBlockRegex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        rawSegments.push({
          type: 'prose',
          prose: content.substring(lastIndex, match.index),
        });
      }
      rawSegments.push({
        type: 'code',
        lang: match[1] || 'c',
        code: match[2],
      });
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < content.length) {
      rawSegments.push({
        type: 'prose',
        prose: content.substring(lastIndex),
      });
    }

    return rawSegments;
  }, [content]);

  return (
    <div className="space-y-4">
      {segments.map((seg, idx) => {
        if (seg.type === 'code' && seg.code) {
          return <CodeBlockViewer key={idx} code={seg.code} language={seg.lang} />;
        }
        return (
          <div key={idx} className="prose prose-indigo max-w-none">
            <MathRenderer content={seg.prose || ''} />
          </div>
        );
      })}
    </div>
  );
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
  const unitAbbreviations = useMemo(
    () => extractAbbreviationsFromText(String(JSON.stringify({ notes, examples, mcqs, written, revision }) || '')),
    [notes, examples, mcqs, written, revision],
  );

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

  const mcqSelectTimeRef = useRef<Record<string, number>>({});

  const handleMcqSelect = (id: string, index: number) => {
    setMcqSelected((prev) => ({ ...prev, [id]: index }));
    setMcqChecked((prev) => ({ ...prev, [id]: false }));
    mcqSelectTimeRef.current[id] = Date.now();
  };

  const handleMcqCheck = (id: string) => {
    setMcqChecked((prev) => ({ ...prev, [id]: true }));
    const chosen = mcqSelected[id];
    const mcq = mcqs.find((m) => m.id === id);
    if (chosen !== undefined && mcq) {
      const startedAt = mcqSelectTimeRef.current[id] ?? Date.now();
      analyticsTracker.trackMcqAttempt({
        questionId: `comp-u${unitNumber}-${id}`,
        selectedOption: String(chosen),
        timeTakenMs: Math.max(0, Date.now() - startedAt),
        isCorrect: chosen === mcq.correctIndex,
        context: {
          educationLevel: 'school',
          gradeOrProgramme: '11',
          subjectId: 'g11-sci-cs',
          unitId: `g11-cs-c0${unitNumber}`,
          lessonId: `g11-cs-c0${unitNumber}`,
          topicId: `unit-${unitNumber}`,
        },
      });
    }
  };

  const handleMcqResetAll = () => {
    setMcqSelected({});
    setMcqChecked({});
  };

  // Next / Prev unit links
  const prevUnit = unitNumber > 1 ? `/subjects/g11-sci-cs/chapters/g11-cs-c0${unitNumber - 1}` : null;
  const nextUnit = unitNumber < 8 ? `/subjects/g11-sci-cs/chapters/g11-cs-c0${unitNumber + 1}` : null;

  const MODULES: { id: ComputerUnitModule; label: string; icon: React.ElementType; desc: string; badge: string }[] = [
    {
      id: 'notes',
      label: 'Notes & Concepts',
      icon: BookOpen,
      desc: 'Syllabus-aligned theoretical explanations, principles, architectures, and diagrams.',
      badge: `${notes.length} Sections`,
    },
    {
      id: 'numericals',
      label: 'Solved Examples & Practical',
      icon: Calculator,
      desc: 'Step-by-step problem statements, conversions, calculations, algorithms, and annotated code.',
      badge: `${examples.length} Worked Examples`,
    },
    {
      id: 'exercises',
      label: 'Exercises & Practice',
      icon: HelpCircle,
      desc: 'Interactive MCQs with instant checks plus complete curriculum written questions answered.',
      badge: `${mcqs.length} MCQs + ${written.length} Q-Sets`,
    },
    {
      id: 'important',
      label: 'Important Questions & Revision',
      icon: Sparkles,
      desc: 'High-yield board examination takeaways, comparison matrices, and quick pre-exam review.',
      badge: `${revision.length} Master Concepts`,
    },
  ];

  return (
    <div className={`min-h-screen bg-[#F8F7FF] pb-20 ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}>
      {/* Top Header & Breadcrumb */}
      <div className="border-b border-[#E5E1EF] bg-white">
        <div className="mx-auto w-full px-3.5 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/subjects/g11-sci-cs"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#5B4BCE] hover:text-[#40359B] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Computer Science Table of Contents</span>
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Text Size:</span>
              <button
                onClick={() => setFontSize('normal')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  fontSize === 'normal'
                    ? 'bg-[#5B4BCE] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${
                  fontSize === 'large'
                    ? 'bg-[#5B4BCE] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                A+
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full px-3.5 sm:px-6 lg:px-8 pt-4">
        <Breadcrumb
          items={[
            { label: 'Grade 11', href: '/grades/11' },
            { label: 'Computer Science', href: '/subjects/g11-sci-cs' },
            { label: `Unit ${meta.unitNumber}: ${meta.title}`, href: '#' },
          ]}
        />
      </div>

      {/* Unit Hero Banner */}
      <div className="mx-auto w-full px-3.5 sm:px-6 lg:px-8 pt-6">
        <header className="relative overflow-hidden rounded-3xl border border-[#E5E1EF] bg-gradient-to-br from-[#40359B] via-[#5B4BCE] to-[#19A7B5] p-6 sm:p-10 text-white shadow-md">
          <div className="relative z-10 max-w-4xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-white/20 px-3 py-1 backdrop-blur-xs font-mono font-bold tracking-wide">
                UNIT {meta.unitNumber}
              </span>
              <span className="rounded-full bg-cyan-400/20 px-3 py-1 backdrop-blur-xs text-cyan-200 border border-cyan-300/30 font-medium">
                CDC Code: {meta.curriculumCode}
              </span>
              <span className="rounded-full bg-emerald-400/20 px-3 py-1 backdrop-blur-xs text-emerald-200 border border-emerald-300/30 font-medium">
                {meta.workingHours} Teaching Hours • {meta.theoryMarks} Theory Marks
              </span>
              <span className="rounded-full bg-purple-400/20 px-3 py-1 backdrop-blur-xs text-purple-200 border border-purple-300/30 font-medium">
                Dual Stream: Science & Management
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">{meta.title}</h1>
            <p className="text-lg font-bold text-indigo-200">{meta.nepaliTitle}</p>
            <p className="text-sm sm:text-base text-indigo-100/95 leading-relaxed pt-1 max-w-3xl">
              {meta.description}
            </p>
          </div>
        </header>

        {/* 4 Large, Visible Learning Module Selectors (Styled prominently like Physics/Chemistry) */}
        <nav className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Learning Modules">
          {MODULES.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveModule(tab.id)}
                className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                  isActive
                    ? 'border-[#5B4BCE] bg-white shadow-lg ring-2 ring-[#5B4BCE]/30'
                    : 'border-[#E5E1EF] bg-white/80 hover:border-[#5B4BCE]/50 hover:bg-white hover:shadow-sm'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <div
                    className={`grid h-11 w-11 place-items-center rounded-xl transition-colors ${
                      isActive ? 'bg-[#5B4BCE] text-white shadow-sm' : 'bg-[#F0EDFF] text-[#5B4BCE]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      isActive ? 'bg-[#F0EDFF] text-[#40359B]' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </div>
                <span className="mt-4 text-base font-extrabold text-[#24213A]">{tab.label}</span>
                <span className="mt-1 line-clamp-2 text-xs text-slate-500 leading-relaxed">{tab.desc}</span>
              </button>
            );
          })}
        </nav>

        {/* Module Content Switcher */}
        <main className="mt-10">
          {/* ============================================================= */}
          {/* MODULE 1: NOTES & CONCEPTS */}
          {/* ============================================================= */}
          {activeModule === 'notes' && (
            <div className="space-y-8">
              {/* Table of Contents - Main Topics Only */}
              <div className="rounded-3xl border border-[#E5E1EF] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 pb-3 border-b border-[#E5E1EF]">
                  <Layers className="h-5 w-5 text-[#5B4BCE]" />
                  <h3 className="text-base font-bold text-[#24213A] uppercase tracking-wide">
                    Table of Contents (Main Topics)
                  </h3>
                </div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {notes.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-center gap-2.5 rounded-xl bg-[#F8F7FF] p-3 border border-[#E5E1EF] text-xs sm:text-sm font-semibold text-[#24213A] transition hover:border-[#5B4BCE] hover:text-[#5B4BCE] hover:bg-white shadow-2xs"
                    >
                      <span className="font-mono font-black text-[#5B4BCE] shrink-0">{sec.sectionNumber}</span>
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
                    className="rounded-3xl border border-[#E5E1EF] bg-white p-6 sm:p-10 shadow-sm scroll-mt-24"
                  >
                    <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 pb-4">
                      <span className="font-mono text-xs sm:text-sm font-extrabold text-[#5B4BCE] bg-[#F0EDFF] px-3 py-1 rounded-lg">
                        Section {sec.sectionNumber}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-black text-[#24213A]">{sec.title}</h2>
                    </div>

                    {sec.summary && (
                      <p className="mt-4 text-xs sm:text-sm text-slate-600 bg-[#F8F7FF] p-4 rounded-2xl border border-[#E5E1EF] italic">
                        {sec.summary}
                      </p>
                    )}

                    {/* Clean Content Renderer with bordered tables, formatted headings, and math */}
                    <div className="mt-6">
                      <ComputerContentRenderer content={sec.content} />
                    </div>
                  </section>
                ))}
              </div>
              <AbbreviationPanel
                entries={unitAbbreviations}
                title={`Unit ${unitNumber} abbreviations and full forms`}
                description="Full forms are collected from explanations already present in this unit's lesson notes."
              />
            </div>
          )}

          {/* ============================================================= */}
          {/* MODULE 2: SOLVED EXAMPLES & PRACTICAL */}
          {/* ============================================================= */}
          {activeModule === 'numericals' && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-[#E5E1EF] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#F0EDFF] text-[#5B4BCE]">
                    <Calculator className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-[#24213A]">
                      Solved Examples, Algorithms & Practical Programs
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Curriculum-verified step-by-step problem statements, binary calculations, logic simplifications, and clean C source code.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {examples.map((ex, idx) => {
                  const isCCode = ex.result && ex.result.includes('```');

                  return (
                    <div
                      key={ex.id || idx}
                      className="rounded-3xl border border-[#E5E1EF] bg-white p-6 sm:p-8 shadow-sm space-y-5"
                    >
                      <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3">
                        <span className="rounded-lg bg-[#5B4BCE] px-3 py-1 text-xs font-mono font-bold text-white shadow-2xs">
                          Worked Example {idx + 1}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-[#24213A]">{ex.title}</h3>
                      </div>

                      {/* Problem Statement */}
                      <div className="rounded-2xl bg-[#F7F5FF] p-5 border border-[#E5E1EF]">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#5B4BCE]">Problem Statement:</p>
                        <div className="mt-2 text-sm sm:text-base font-semibold text-[#24213A]">
                          <MathRenderer content={ex.problem} />
                        </div>
                      </div>

                      {/* Formula / Given if applicable */}
                      {(ex.formula || ex.given) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                          {ex.formula && (
                            <div className="rounded-xl border border-indigo-100 bg-white p-3.5">
                              <span className="font-bold text-[#40359B] block mb-1">Guiding Formula / Relation:</span>
                              <MathRenderer content={`$$${ex.formula}$$`} />
                            </div>
                          )}
                          {ex.given && (
                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1">
                              <span className="font-bold text-slate-700 block mb-1">Given Parameters:</span>
                              {Object.entries(ex.given).map(([k, v]) => (
                                <div key={k} className="flex justify-between text-xs">
                                  <span className="text-slate-500 font-medium">{k}:</span>
                                  <span className="font-mono font-bold text-slate-800">{v}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Step-by-Step Solution */}
                      {ex.steps && ex.steps.length > 0 && (
                        <div className="space-y-3">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Step-by-Step Solution:
                          </p>
                          <div className="space-y-2.5">
                            {ex.steps.map((step, sIdx) => (
                              <div
                                key={sIdx}
                                className="flex items-start gap-3 rounded-xl bg-slate-50/80 p-3.5 border border-slate-200/80 text-xs sm:text-sm font-sans"
                              >
                                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#F0EDFF] font-bold text-[#5B4BCE] text-xs">
                                  {sIdx + 1}
                                </span>
                                <div className="text-slate-800 leading-relaxed font-sans w-full">
                                  <MathRenderer content={step} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Result / Source Code */}
                      {ex.result && (
                        <div>
                          {isCCode ? (
                            <div>
                              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                                Complete Verified C Source Code:
                              </p>
                              <CodeBlockViewer code={ex.result} language="c" title={ex.title} />
                            </div>
                          ) : (
                            <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-200">
                              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                                Final Result / Evaluation:
                              </p>
                              <div className="mt-1 text-sm sm:text-base font-bold text-emerald-950 font-mono">
                                <MathRenderer content={ex.result} />
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Academic Explanation */}
                      {ex.explanation && (
                        <div className="rounded-xl bg-indigo-50/50 p-3.5 border border-indigo-100 text-xs text-indigo-950">
                          <span className="font-bold text-[#5B4BCE] block mb-0.5">Academic Takeaway:</span>
                          <MathRenderer content={ex.explanation} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============================================================= */}
          {/* MODULE 3: EXERCISES & PRACTICE */}
          {/* ============================================================= */}
          {activeModule === 'exercises' && (
            <div className="space-y-8">
              {/* Interactive MCQs Section */}
              <div className="rounded-3xl border border-[#E5E1EF] bg-white p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-[#24213A]">
                      Interactive Multiple Choice Questions (MCQs)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Select the single best answer, click &quot;Check Answer&quot; for instant feedback, or reset to retry.
                    </p>
                  </div>

                  {/* Score Counter */}
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#F0EDFF] px-4 py-2 border border-[#E5E1EF] text-xs sm:text-sm font-bold text-[#40359B]">
                      Score: {mcqScore.correct} / {mcqScore.attempted} (Total: {mcqScore.total})
                    </div>
                    <button
                      onClick={handleMcqResetAll}
                      className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition shadow-2xs"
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
                        className={`rounded-2xl border p-5 transition ${
                          isChecked
                            ? isCorrect
                              ? 'border-emerald-300 bg-emerald-50/30'
                            : 'border-rose-300 bg-rose-50/30'
                            : 'border-[#E5E1EF] bg-white'
                        }`}
                      >
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          Question {idx + 1}
                        </p>
                        <div className="mt-1 text-sm sm:text-base font-bold text-[#24213A]">
                          <MathRenderer content={mcq.question} />
                        </div>

                        {/* Options */}
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {mcq.choices.map((choice, cIdx) => {
                            const isSelected = userChoice === cIdx;
                            let optionClass =
                              'border-[#E5E1EF] bg-[#F8F7FF] text-[#24213A] hover:bg-[#F0EDFF] hover:border-[#5B4BCE]';

                            if (isSelected) {
                              optionClass = 'border-[#5B4BCE] bg-[#F0EDFF] text-[#40359B] font-bold shadow-xs';
                            }

                            if (isChecked) {
                              if (cIdx === mcq.correctIndex) {
                                optionClass = 'border-emerald-500 bg-emerald-100 text-emerald-950 font-bold';
                              } else if (isSelected && !isCorrect) {
                                optionClass = 'border-rose-500 bg-rose-100 text-rose-950';
                              }
                            }

                            return (
                              <button
                                key={cIdx}
                                type="button"
                                disabled={isChecked}
                                onClick={() => handleMcqSelect(mcq.id, cIdx)}
                                className={`flex items-center justify-between rounded-xl border p-3.5 text-left text-xs sm:text-sm transition-all ${optionClass}`}
                              >
                                <span className="flex items-center gap-2.5">
                                  <span className="grid h-6 w-6 place-items-center rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 shrink-0">
                                    {String.fromCharCode(65 + cIdx)}
                                  </span>
                                  <span>{choice}</span>
                                </span>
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
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                          {!isChecked ? (
                            <button
                              disabled={userChoice === undefined}
                              onClick={() => handleMcqCheck(mcq.id)}
                              className="rounded-xl bg-[#5B4BCE] px-5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#40359B] disabled:opacity-40"
                            >
                              Check Answer
                            </button>
                          ) : (
                            <div className="flex items-center gap-3">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                                  isCorrect
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {isCorrect ? <CheckCircle className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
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
                          <div className="mt-3 rounded-xl bg-indigo-50/70 p-3.5 border border-indigo-100 text-xs text-indigo-950">
                            <span className="font-bold text-[#5B4BCE] block mb-0.5">Explanation:</span>
                            <MathRenderer content={mcq.explanation} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Complete Curriculum Written Questions */}
              <div className="rounded-3xl border border-[#E5E1EF] bg-white p-6 sm:p-8 shadow-sm space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-xl sm:text-2xl font-black text-[#24213A]">
                    Curriculum Written Questions & Verified Solutions
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Every source question numbered sequentially from Question 1. All subparts answered with complete mathematical and conceptual working.
                  </p>
                </div>

                {/* Questions List */}
                <div className="space-y-6">
                  {written.map((q, qIdx) => (
                    <div
                      key={q.id || qIdx}
                      className="rounded-2xl border border-[#E5E1EF] bg-white p-6 shadow-xs space-y-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="rounded-lg bg-[#F0EDFF] px-3 py-1 text-xs font-mono font-bold text-[#5B4BCE]">
                            Question {q.questionNumber || qIdx + 1}
                          </span>
                          <h3 className="mt-2 text-base sm:text-lg font-bold text-[#24213A]">{q.title}</h3>
                          {q.prompt && (
                            <div className="mt-1 text-xs sm:text-sm text-slate-600 italic">
                              <MathRenderer content={q.prompt} />
                            </div>
                          )}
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
                              <div className="font-bold text-[#40359B]">
                                <span className="mr-1.5 uppercase tracking-wide">({sub.label})</span>
                                <MathRenderer content={sub.prompt} inline />
                              </div>
                              <div className="text-slate-800 leading-relaxed font-sans pl-3 border-l-2 border-[#5B4BCE]/40">
                                <ComputerContentRenderer content={sub.answer} />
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

          {/* ============================================================= */}
          {/* MODULE 4: IMPORTANT QUESTIONS & REVISION */}
          {/* ============================================================= */}
          {activeModule === 'important' && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-[#E5E1EF] bg-white p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#F0EDFF] text-[#5B4BCE]">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-[#24213A]">
                      High-Yield Revision & Important Examination Concepts
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Curriculum summaries, architectural comparison matrices, and core exam takeaways for rapid pre-board revision.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {revision.map((rev, rIdx) => (
                  <div
                    key={rIdx}
                    className="flex flex-col justify-between rounded-3xl border border-[#E5E1EF] bg-white p-6 sm:p-7 shadow-sm space-y-4 hover:border-[#5B4BCE]/40 transition"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-[#5B4BCE]" />
                        <h3 className="text-base sm:text-lg font-bold text-[#24213A]">{rev.title}</h3>
                      </div>

                      {rev.summary && (
                        <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          <MathRenderer content={rev.summary} />
                        </div>
                      )}
                    </div>

                    {rev.keyTakeaway && (
                      <div className="rounded-2xl bg-[#F0EDFF] p-4 border border-indigo-100 text-xs sm:text-sm">
                        <span className="font-bold text-[#40359B] block mb-1">Key Takeaway:</span>
                        <div className="text-slate-800 font-medium">
                          <MathRenderer content={rev.keyTakeaway} />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* Bottom Unit Pagination Navigation */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E1EF] pt-6">
          {prevUnit ? (
            <Link
              href={prevUnit}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-slate-700 shadow-xs hover:border-[#5B4BCE] hover:text-[#5B4BCE] transition"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous Unit</span>
            </Link>
          ) : (
            <div />
          )}

          {nextUnit ? (
            <Link
              href={nextUnit}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5B4BCE] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-[#40359B] transition"
            >
              <span>Next Unit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href="/subjects/g11-sci-cs"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5B4BCE] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-[#40359B] transition"
            >
              <span>Return to Subject Hub</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
