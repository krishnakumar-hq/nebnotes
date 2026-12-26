'use client';

import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { usePhysicsLessonMcqs } from '../hooks/usePhysicsLessonMcqs';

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
  Search,
  RotateCcw,
  Check,
  X,
  Scale,
  Target,
  Ruler,
  Sliders,
  ChevronDown,
  ChevronUp,
  FileText,
  Clock,
  Layers,
  Award,
} from 'lucide-react';
import {
  PHYSICS_CHAPTER1_METADATA,
  PHYSICS_CHAPTER1_NOTES,
  PHYSICS_CHAPTER1_DIMENSIONS_TABLE,
  PHYSICS_CHAPTER1_WORKED_EXAMPLES,
  PHYSICS_CHAPTER1_EXERCISES_WRITTEN,
  PHYSICS_CHAPTER1_REVISION_CONCEPTS,
  PhysicsChapter1Module,
  PhysicsWrittenQuestion,
  PhysicsMcq,
} from '../../shared/data/physicsChapter1Learning';
import { MathRenderer, ensureDisplayMath, ensureInlineMath } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import { analyticsTracker } from '../lib/analytics/tracker';
import {
  PhysicalQuantityVisual,
  AccuracyPrecisionVisual,
  SignificantFiguresVisual,
  PrincipleOfHomogeneityVisual,
  MeasurementDistributionVisual,
  SimplePendulumVisual,
} from './PhysicsChapter1Visuals';

const MODULES: { id: PhysicsChapter1Module; label: string; icon: React.ElementType; desc: string }[] = [
  {
    id: 'notes',
    label: 'Notes & Concepts',
    icon: BookOpen,
    desc: 'Six core theoretical sections, SI conventions, 35 dimensional formulas table, and interactive concept models.',
  },
  {
    id: 'numericals',
    label: 'Solved Examples & Numericals',
    icon: Calculator,
    desc: 'Eight source-supported worked examples with step-by-step arithmetic, formula substitution, and units.',
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    icon: HelpCircle,
    desc: 'Textbook exercises: 10 interactive MCQs, Q11 distribution diagram, and questions 12–21 with all subparts.',
  },
  {
    id: 'important',
    label: 'Important Questions & Revision',
    icon: Sparkles,
    desc: 'High-yield curriculum summaries, accuracy vs precision comparison matrix, and common examination pitfalls.',
  },
];

export function PhysicsChapter1Hub({ previewItem }: { previewItem?: ManagedSiteContent }) {
  const { items: PHYSICS_CHAPTER1_MCQS, check: checkLessonMcq, error: lessonMcqError } = usePhysicsLessonMcqs('g11-phy-c01', previewItem);
  const [activeModule, setActiveModule] = useState<PhysicsChapter1Module>('notes');
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  // Search in 35 Dimensions Table
  const [dimensionsSearch, setDimensionsSearch] = useState<string>('');
  const filteredDimensions = useMemo(() => {
    if (!dimensionsSearch.trim()) return PHYSICS_CHAPTER1_DIMENSIONS_TABLE;
    const q = dimensionsSearch.toLowerCase();
    return PHYSICS_CHAPTER1_DIMENSIONS_TABLE.filter(
      (item) =>
        item.quantity.toLowerCase().includes(q) ||
        item.dimensionalFormula.toLowerCase().includes(q) ||
        item.siUnit.toLowerCase().includes(q) ||
        item.formula.toLowerCase().includes(q),
    );
  }, [dimensionsSearch]);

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
        questionId: `phy-c1-${mcqId}`,
        selectedOption: String(sel),
        timeTakenMs: 0,
        context: { educationLevel: 'school', subjectId: 'physics', unitId: 'chapter-1', topicId: 'chapter-1' },
      });
    }
  };

  const handleMcqResetAll = () => {
    setMcqSelected({});
    setMcqChecked({});
  };

  const mcqScore = useMemo(() => {
    let score = 0;
    PHYSICS_CHAPTER1_MCQS.forEach((mcq) => {
      if (mcqChecked[mcq.id] && mcqSelected[mcq.id] === mcq.correctIndex) {
        score++;
      }
    });
    return score;
  }, [mcqChecked, mcqSelected, PHYSICS_CHAPTER1_MCQS]);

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
            <span className="text-xs font-semibold text-slate-500">Text Size:</span>
            <button
              onClick={() => setFontSize('normal')}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                fontSize === 'normal'
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              A
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                fontSize === 'large'
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              A+
            </button>
          </div>
        </div>

        <Breadcrumb
          items={[
            { label: 'Grade 11 Subjects', href: '/grades/11' },
            { label: 'Physics', href: '/subjects/g11-sci-physics' },
            { label: 'Chapter 1: Physical Quantities' },
          ]}
        />

        {/* Chapter 1 Hero Header (Light-Blue Dominant Theme) */}
        <section className="relative mt-4 overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-r from-[#eaf4fd] via-[#f4f9fe] to-[#ecfdf5] p-6 shadow-[0_16px_50px_-30px_rgba(2,132,199,0.25)] sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-800">
                <span className="rounded-full border border-sky-200 bg-white/90 px-3 py-1">
                  Mechanics · Chapter 01
                </span>
                <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-teal-800">
                  CDC First Edition 2024
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Physical Quantities
              </h1>
              <p className="mt-1 text-lg font-medium text-sky-800 font-nepali">
                {PHYSICS_CHAPTER1_METADATA.nepaliTitle}
              </p>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                Complete, source-accurate study module on physical measurement, the seven SI base units, accuracy vs precision, significant figures, dimensional formulas of 35 physical quantities, and the Principle of Homogeneity.
              </p>

              {/* Module stats badge row */}
              <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                <span className="rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                  6 Topic Sections
                </span>
                <span className="rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                  35 Dimensional Formulas
                </span>
                <span className="rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                  8 Worked Examples
                </span>
                <span className="rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                  21 Textbook Exercises
                </span>
                <span className="rounded-full bg-white px-3 py-1 border border-sky-100 shadow-2xs">
                  10 Interactive MCQs
                </span>
              </div>
            </div>

            {/* Visual Icon Badge */}
            <div className="hidden lg:flex items-center justify-center shrink-0">
              <div className="relative grid h-32 w-32 place-items-center rounded-2xl border border-sky-200 bg-white/90 shadow-md">
                <Ruler className="h-16 w-16 text-sky-700" strokeWidth={1.5} />
                <span className="absolute -bottom-2 rounded-full bg-sky-100 border border-sky-300 px-2 py-0.5 text-[10px] font-mono font-bold text-sky-900">
                  [M L T]
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Four Module Navigation Tabs */}
        <nav className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Chapter Modules">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            const isActive = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveModule(mod.id)}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-sky-500 bg-sky-700 text-white shadow-md ring-2 ring-sky-300/40'
                    : 'border-sky-100 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/50'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className={`text-[11px] font-extrabold uppercase tracking-wider ${isActive ? 'text-sky-200' : 'text-sky-700'}`}>
                    Module
                  </span>
                  <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-sky-600'}`} />
                </div>
                <span className="mt-2 text-sm font-bold leading-tight">
                  {mod.label}
                </span>
                <span className={`mt-1 text-[11px] line-clamp-2 leading-4 ${isActive ? 'text-sky-100' : 'text-slate-500'}`}>
                  {mod.desc}
                </span>
              </button>
            );
          })}
        </nav>

        {/* ========================================================================= */}
        {/* MODULE 1: NOTES & CONCEPT LEARNING */}
        {/* ========================================================================= */}
        {activeModule === 'notes' && (
          <div className={`mt-8 space-y-10 ${fontSize === 'large' ? 'text-base' : 'text-sm'}`}>
            {/* Section 1.1: Introduction */}
            <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-700 uppercase tracking-wider">
                <span>Section 1.1</span>
                <span>•</span>
                <span>Introduction</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Introduction to Physics & Physical Phenomena
              </h2>

              {/* Joseph Fourier Biographical Spotlight Card */}
              <div className="mt-5 rounded-2xl border border-sky-200 bg-gradient-to-r from-sky-50/80 to-indigo-50/40 p-5">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sky-600 text-white font-bold text-xl shadow-xs">
                    JF
                  </div>
                  <div className="space-y-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <p className="font-bold text-slate-900 text-base">
                      Joseph Fourier (21 March 1768 – 30 May 1830)
                    </p>
                    <p>
                      French mathematician and physicist born at Auxerre as the son of a tailor. He lost both parents at the age of 9 and went on to study at the Convent of St Mark.
                    </p>
                    <p className="text-sky-900 font-medium">
                      In <strong>1822</strong>, Joseph Fourier introduced the fundamental concept of <strong>physical dimensions</strong> and <strong>dimensional analysis</strong>. The modern concept of dimension was synthesized in 1863 by James Clerk Maxwell.
                    </p>
                  </div>
                </div>
              </div>

              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed mt-6">
                <MathRenderer content={PHYSICS_CHAPTER1_NOTES[0].content} />
              </div>
            </section>

            {/* Section 1.2: Physical Quantity & Measurement Visual */}
            <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-700 uppercase tracking-wider">
                <span>Section 1.2</span>
                <span>•</span>
                <span>Physical Quantities</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Physical Quantities: Base and Derived
              </h2>

              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
                <MathRenderer content={PHYSICS_CHAPTER1_NOTES[1].content} />
              </div>

              {/* Interactive Physical Quantity (Q = n × u) Visual */}
              <div className="pt-2">
                <PhysicalQuantityVisual />
              </div>
            </section>

            {/* Section 1.3: Measurement and its Need */}
            <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-700 uppercase tracking-wider">
                <span>Section 1.3</span>
                <span>•</span>
                <span>Measurement</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Measurement and its Need
              </h2>

              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
                <MathRenderer content={PHYSICS_CHAPTER1_NOTES[2].content} />
              </div>
            </section>

            {/* Section 1.4: Unit Conventions & SI System */}
            <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-700 uppercase tracking-wider">
                <span>Section 1.4</span>
                <span>•</span>
                <span>SI Units</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Unit of a Physical Quantity & Writing Conventions
              </h2>

              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
                <MathRenderer content={PHYSICS_CHAPTER1_NOTES[3].content} />
              </div>
            </section>

            {/* Section 1.5: Precision, Accuracy & Significant Figures */}
            <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-700 uppercase tracking-wider">
                <span>Section 1.5</span>
                <span>•</span>
                <span>Measurement Quality</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Precision, Accuracy & Significant Figures
              </h2>

              {/* Interactive Accuracy vs Precision Dartboard Simulator */}
              <AccuracyPrecisionVisual />

              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed pt-2">
                <MathRenderer content={PHYSICS_CHAPTER1_NOTES[4].content} />
              </div>

              {/* Interactive Significant Figures Inspector */}
              <div className="pt-2">
                <SignificantFiguresVisual />
              </div>
            </section>

            {/* Section 1.6: Dimensions of a Physical Quantity */}
            <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-700 uppercase tracking-wider">
                <span>Section 1.6</span>
                <span>•</span>
                <span>Dimensional Analysis</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Dimensions of a Physical Quantity & Principle of Homogeneity
              </h2>

              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
                <MathRenderer content={PHYSICS_CHAPTER1_NOTES[5].content} />
              </div>

              {/* Homogeneity Balance & Pendulum Visuals */}
              <div className="grid gap-6 pt-2">
                <PrincipleOfHomogeneityVisual />
                <SimplePendulumVisual />
              </div>
            </section>

            {/* TABLE OF 35 DIMENSIONAL FORMULAS (Table 1.2 from Textbook) */}
            <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-sky-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
                    Textbook Reference Table 1.2
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    Dimensional Formulas of 35 Physical Quantities
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Complete formula definitions, derived dimensions, and SI units as prescribed by the CDC syllabus.
                  </p>
                </div>

                {/* Table Search */}
                <div className="relative max-w-xs w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={dimensionsSearch}
                    onChange={(e) => setDimensionsSearch(e.target.value)}
                    placeholder="Search quantity, unit or dimension..."
                    className="w-full rounded-full border border-sky-200 bg-sky-50/50 pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Semantically Correct Table with VISIBLE BORDERS ON ALL 4 SIDES OF EVERY CELL */}
              <div className="overflow-x-auto rounded-xl border border-slate-300">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-sky-50 text-slate-900">
                      <th className="border border-slate-300 px-3 py-2.5 font-bold text-center w-12">S.N.</th>
                      <th className="border border-slate-300 px-4 py-2.5 font-bold">Physical Quantity</th>
                      <th className="border border-slate-300 px-4 py-2.5 font-bold">Mathematical Formulation</th>
                      <th className="border border-slate-300 px-4 py-2.5 font-bold font-mono">Dimensional Formula</th>
                      <th className="border border-slate-300 px-4 py-2.5 font-bold">SI Unit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDimensions.map((item) => (
                      <tr key={item.sn} className="hover:bg-sky-50/40 transition-colors">
                        <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-500">
                          {item.sn}
                        </td>
                        <td className="border border-slate-300 px-4 py-2 font-semibold text-slate-900">
                          {item.quantity}
                        </td>
                        <td className="border border-slate-300 px-4 py-2 font-mono text-slate-700">
                          <MathRenderer content={`$${item.formula}$`} />
                        </td>
                        <td className="border border-slate-300 px-4 py-2 font-mono font-bold text-sky-800">
                          <MathRenderer content={`$${item.dimensionalFormula}$`} />
                        </td>
                        <td className="border border-slate-300 px-4 py-2 text-slate-700">
                          <MathRenderer content={`$${item.siUnit}$`} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-right text-xs text-slate-500">
                Showing {filteredDimensions.length} of {PHYSICS_CHAPTER1_DIMENSIONS_TABLE.length} quantities
              </div>
            </section>
          </div>
        )}

        {/* ========================================================================= */}
        {/* MODULE 2: SOLVED EXAMPLES & NUMERICALS */}
        {/* ========================================================================= */}
        {activeModule === 'numericals' && (
          <div className="mt-8 space-y-6">
            <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-950 sm:text-sm">
              <strong className="text-sky-900">Academic Standard:</strong> All 8 worked examples from the 2024 CDC textbook are presented with rigorous step-by-step arithmetic, given data, formula selection, substitution with units, and physical reasonableness checks.
            </div>

            <div className="grid gap-6">
              {PHYSICS_CHAPTER1_WORKED_EXAMPLES.map((ex, idx) => (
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
                            Required
                          </span>
                          <p className="text-slate-700">
                            <MathRenderer content={ex.required} />
                          </p>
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
                      <span>Final Answer:</span>
                      <MathRenderer content={ensureInlineMath(ex.result)} />
                    </div>
                  </div>

                  {/* Explanation */}
                  <p className="mt-3 text-xs leading-5 text-slate-600">
                    <strong>Physical Interpretation:</strong> {ex.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* MODULE 3: EXERCISES & PRACTICE */}
        {/* ========================================================================= */}
        {activeModule === 'exercises' && (
          <div className="mt-8 space-y-12">
            {/* PART 1: 10 INTERACTIVE MCQS */}
            <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-sky-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
                    Textbook Exercises · Part I
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Multiple Choice Questions (1–10)
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Interactive self-evaluation with instant feedback and pedagogical rule citations.
                  </p>
                </div>

                {/* Score & Reset Controls */}
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-900">
                    Score: {mcqScore} / 10
                    {mcqAttempted > 0 && <span className="font-normal text-teal-700 ml-1">({mcqAttempted} evaluated)</span>}
                  </div>
                  <button
                    onClick={handleMcqResetAll}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {/* MCQs List */}
              <div className="space-y-6">
                {lessonMcqError && <p role="alert" className="text-sm text-rose-700">{lessonMcqError}</p>}
                {PHYSICS_CHAPTER1_MCQS.map((mcq) => {
                  const selectedIdx = mcqSelected[mcq.id];
                  const isChecked = Boolean(mcqChecked[mcq.id]);
                  const isCorrect = selectedIdx === mcq.correctIndex;

                  return (
                    <div
                      key={mcq.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/30 p-5 text-xs sm:text-sm transition-all"
                    >
                      <div className="flex items-center justify-between text-xs font-extrabold text-sky-800">
                        <span>Question {mcq.questionNumber}</span>
                        <span className="text-slate-400 font-normal">Textbook MCQ</span>
                      </div>

                      {/* Question Text */}
                      <p className="mt-2 font-bold text-slate-900 leading-relaxed text-sm sm:text-base">
                        <MathRenderer content={mcq.question} />
                      </p>

                      {/* Choices Grid */}
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {mcq.choices.map((choice, cIdx) => {
                          const isThisSelected = selectedIdx === cIdx;
                          const isThisCorrect = cIdx === mcq.correctIndex;

                          let choiceStyle = 'border-slate-200 bg-white text-slate-800 hover:border-sky-300';
                          if (isChecked) {
                            if (isThisCorrect) {
                              choiceStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold ring-1 ring-emerald-400';
                            } else if (isThisSelected) {
                              choiceStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                            } else {
                              choiceStyle = 'border-slate-200 bg-white text-slate-400 opacity-60';
                            }
                          } else if (isThisSelected) {
                            choiceStyle = 'border-sky-500 bg-sky-50/80 text-sky-950 font-semibold ring-1 ring-sky-400';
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

                      {/* Action & Feedback */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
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
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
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

            {/* PART 2: QUESTION 11 (DIAGRAM QUESTION: MEASUREMENT DISTRIBUTION) */}
            <section className="space-y-4">
              <MeasurementDistributionVisual />
            </section>

            {/* PART 3: QUESTIONS 12 TO 21 (STRUCTURED & NUMERICAL PROBLEMS) */}
            <section className="space-y-6">
              <div className="border-b border-sky-100 pb-3">
                <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
                  Textbook Exercises · Part II
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Structured Questions, Derivations & Numericals (12–21)
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Complete questions with every subpart answered in a separately labelled, distinct block.
                </p>
              </div>

              {PHYSICS_CHAPTER1_EXERCISES_WRITTEN.filter((q) => q.questionNumber !== 11).map((q) => (
                <div
                  key={q.id}
                  className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 space-y-4"
                >
                  {/* Question Header */}
                  <div className="flex items-center justify-between border-b border-sky-50 pb-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                      Question {q.questionNumber}
                    </span>
                    <span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 capitalize">
                      {q.category}
                    </span>
                  </div>

                  {/* Question Prompt */}
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    <MathRenderer content={q.prompt} />
                  </h4>

                  {/* Single Question Working (if no subparts) */}
                  {!q.subparts && (
                    <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-3 text-xs sm:text-sm">
                      {q.given && (
                        <div className="rounded-xl bg-white p-3 border border-slate-200 text-xs">
                          <span className="font-bold text-slate-900 uppercase tracking-wider text-[10px] block mb-1">
                            Given Information:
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

                      {q.steps && (
                        <div className="space-y-1.5 pl-3 border-l-2 border-sky-300">
                          <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 block">
                            Calculation Steps:
                          </span>
                          {q.steps.map((st, sIdx) => (
                            <div key={sIdx} className="leading-relaxed text-slate-800">
                              <MathRenderer content={st} />
                            </div>
                          ))}
                        </div>
                      )}

                      {q.result && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 font-bold text-emerald-950">
                          <span>Final Result: </span>
                          <MathRenderer content={ensureInlineMath(q.result)} />
                        </div>
                      )}

                      {q.answer && (
                        <div className="text-slate-800 leading-relaxed pt-1">
                          <strong>Complete Solution: </strong>
                          <MathRenderer content={q.answer} />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Subparts Rendered Separately as Distinct Visually Separated Blocks */}
                  {q.subparts && (
                    <div className="mt-4 space-y-4">
                      {q.subparts.map((sub, sIdx) => (
                        <div
                          key={sIdx}
                          className="rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50/30 to-white p-5 space-y-3 text-xs sm:text-sm"
                        >
                          <div className="flex items-center gap-2">
                            <span className="rounded-lg bg-sky-600 px-2 py-0.5 font-bold text-white text-xs">
                              Subpart {sub.label}
                            </span>
                            <span className="font-semibold text-slate-900 text-sm">
                              <MathRenderer content={sub.prompt} />
                            </span>
                          </div>

                          {sub.steps && (
                            <div className="space-y-1.5 border-l-2 border-sky-300 pl-3 pt-1">
                              {sub.steps.map((st, stIdx) => (
                                <div key={stIdx} className="leading-relaxed text-slate-800">
                                  <MathRenderer content={st} />
                                </div>
                              ))}
                            </div>
                          )}

                          {sub.result && (
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 font-bold text-emerald-950">
                              <span>Result: </span>
                              <MathRenderer content={ensureInlineMath(sub.result)} />
                            </div>
                          )}

                          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 leading-relaxed text-slate-800">
                            <strong>Subpart Answer: </strong>
                            <MathRenderer content={sub.answer} />
                          </div>

                          {sub.note && (
                            <p className="text-[11px] text-amber-800 italic bg-amber-50 p-2 rounded-lg border border-amber-200">
                              {sub.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </section>
          </div>
        )}

        {/* ========================================================================= */}
        {/* MODULE 4: IMPORTANT QUESTIONS & REVISION */}
        {/* ========================================================================= */}
        {activeModule === 'important' && (
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-xs text-sky-950 sm:text-sm">
              <strong className="text-sky-900">Curriculum Review:</strong> High-yield examination takeaways synthesized from the CDC Grade 11 Physics syllabus and NEB specification guidelines.
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {PHYSICS_CHAPTER1_REVISION_CONCEPTS.map((concept) => (
                <div
                  key={concept.id}
                  className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-sky-50 pb-2.5">
                    <span className="rounded-full bg-sky-100 border border-sky-200 px-3 py-1 text-[10px] font-bold text-sky-900 uppercase tracking-wider">
                      {concept.tag}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900">{concept.title}</h4>
                  <div className="text-xs text-slate-600 leading-relaxed"><MathRenderer content={concept.summary} /></div>

                  <ul className="space-y-2 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-700">
                    {concept.bulletPoints.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500 shrink-0" />
                        <span>
                          <MathRenderer content={pt} />
                        </span>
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

            {/* Comprehensive Accuracy vs Precision Comparison Matrix */}
            <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 space-y-4">
              <h4 className="text-xl font-bold text-slate-900">
                Comparative Matrix: Accuracy vs. Precision
              </h4>
              <p className="text-xs text-slate-600">
                Standard distinction required for NEB short-answer examination questions.
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-300 mt-4">
                <table className="w-full border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-sky-50 text-slate-900">
                      <th className="border border-slate-300 p-3 font-bold w-1/4">Feature</th>
                      <th className="border border-slate-300 p-3 font-bold w-3/8 text-sky-900">Accuracy</th>
                      <th className="border border-slate-300 p-3 font-bold w-3/8 text-teal-900">Precision</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-slate-300 p-3 font-bold text-slate-800">Fundamental Meaning</td>
                      <td className="border border-slate-300 p-3 text-slate-700">Closeness of a measured value to the true/accepted standard value.</td>
                      <td className="border border-slate-300 p-3 text-slate-700">Consistency and repeatability among multiple independent measurements.</td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="border border-slate-300 p-3 font-bold text-slate-800">Primary Dependence</td>
                      <td className="border border-slate-300 p-3 text-slate-700">Depends on minimizing systematic errors (calibration, zero error).</td>
                      <td className="border border-slate-300 p-3 text-slate-700">Depends on instrument resolution (least count) and reducing random error.</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-300 p-3 font-bold text-slate-800">Mathematical Indicator</td>
                      <td className="border border-slate-300 p-3 text-slate-700">
                        <MathRenderer content="Small percentage error: $|X_{\text{mean}} - X_{\text{true}}| \to 0$." />
                      </td>
                      <td className="border border-slate-300 p-3 text-slate-700">Small standard deviation / narrow distribution curve (sharp peak).</td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="border border-slate-300 p-3 font-bold text-slate-800">Single Measurement</td>
                      <td className="border border-slate-300 p-3 text-slate-700">Can be determined for a single measurement if true value is known.</td>
                      <td className="border border-slate-300 p-3 text-slate-700">Requires multiple repeated measurements to evaluate consistency.</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-300 p-3 font-bold text-slate-800">Significant Figures</td>
                      <td className="border border-slate-300 p-3 text-slate-700">High accuracy does not always require high significant figures.</td>
                      <td className="border border-slate-300 p-3 text-slate-700">Directly expressed by the number of significant figures (higher resolution).</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
