'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Search,
  RotateCcw,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  FileText,
  Clock,
  Layers,
  Award,
  BookCheck,
  Star,
  Activity,
  Sliders,
  AlertCircle
} from 'lucide-react';
import {
  MATH_CHAPTER15_METADATA,
  MATH_CHAPTER15_NOTES,
  MATH_CHAPTER15_WORKED_EXAMPLES,
  MATH_CHAPTER15_EXERCISE_15_1,
  MATH_CHAPTER15_EXERCISE_15_2,
  MATH_CHAPTER15_EXERCISE_15_3,
  MATH_CHAPTER15_MCQS,
  MATH_CHAPTER15_IMPORTANT_QUESTIONS,
  MathChapter15Module,
  MathChapter15QuestionItem,
  MathChapter15McqItem
} from '../../shared/data/grade11MathChapter15Learning';
import { MathRenderer } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import { BookmarkButton } from './BookmarkButton';
import { ChapterProgressTracker } from './ChapterProgressTracker';
import {
  LimitApproachVisualizer,
  DiscontinuityTypesVisualizer,
  SqueezeTheoremVisualizer
} from './MathChapter15Visuals';

const MODULES: { id: MathChapter15Module; label: string; icon: React.ElementType; desc: string; countBadge: string }[] = [
  {
    id: 'notes',
    label: 'Notes & Concepts',
    icon: BookOpen,
    desc: 'Four theoretical sections, standard theorems, squeeze theorem, and interactive limit/continuity models.',
    countBadge: '4 Sections'
  },
  {
    id: 'worked',
    label: 'Solved Examples',
    icon: Calculator,
    desc: 'Representative step-by-step worked model examples across algebraic, trigonometric, and continuity problems.',
    countBadge: `${MATH_CHAPTER15_METADATA.totalWorkedExamples} Examples`
  },
  {
    id: 'exercises',
    label: 'Textbook Exercises',
    icon: BookCheck,
    desc: 'All 81 questions across Exercises 15.1, 15.2, and 15.3 faithfully preserved with full steps.',
    countBadge: `${MATH_CHAPTER15_METADATA.totalExerciseProblems} Problems`
  },
  {
    id: 'mcqs',
    label: 'Interactive MCQs',
    icon: Award,
    desc: '36 interactive multiple-choice questions with instant scoring, feedback, and mathematical hints.',
    countBadge: `${MATH_CHAPTER15_METADATA.totalMcqs} MCQs`
  },
  {
    id: 'important',
    label: 'Important Questions',
    icon: Star,
    desc: 'High-yield NEB exam questions, geometric proofs, and analytical distinction tables.',
    countBadge: `${MATH_CHAPTER15_METADATA.totalImportantQuestions} Board Qs`
  }
];

export function MathChapter15Hub() {
  const [activeModule, setActiveModule] = useState<MathChapter15Module>('notes');
  const [exerciseFilter, setExerciseFilter] = useState<'all' | '15.1' | '15.2' | '15.3'>('all');
  const [mcqCategoryFilter, setMcqCategoryFilter] = useState<'all' | 'algebraic' | 'non_algebraic' | 'continuity'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({});
  const [userMcqAnswers, setUserMcqAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [showMcqResults, setShowMcqResults] = useState<Record<string, boolean>>({});

  // Combine all exercise questions for filtering
  const allExerciseQuestions = useMemo(() => [
    ...MATH_CHAPTER15_EXERCISE_15_1,
    ...MATH_CHAPTER15_EXERCISE_15_2,
    ...MATH_CHAPTER15_EXERCISE_15_3
  ], []);

  // Filtered exercise questions based on exercise tab and search
  const filteredExerciseQuestions = useMemo(() => {
    return allExerciseQuestions.filter((q) => {
      if (exerciseFilter !== 'all' && q.exerciseNumber !== exerciseFilter) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesPrompt = q.prompt.toLowerCase().includes(query);
        const matchesTitle = q.title.toLowerCase().includes(query);
        const matchesMethod = q.method.toLowerCase().includes(query);
        const matchesNum = `q${q.questionNumber}`.includes(query) || (q.subQuestionNumber && q.subQuestionNumber.includes(query));
        return matchesPrompt || matchesTitle || matchesMethod || matchesNum;
      }
      return true;
    });
  }, [allExerciseQuestions, exerciseFilter, searchQuery]);

  // Filtered MCQs
  const filteredMcqs = useMemo(() => {
    return MATH_CHAPTER15_MCQS.filter((mcq) => {
      if (mcqCategoryFilter !== 'all' && mcq.category !== mcqCategoryFilter) return false;
      return true;
    });
  }, [mcqCategoryFilter]);

  // Calculate MCQ score
  const mcqScore = useMemo(() => {
    let correct = 0;
    let attempted = 0;
    MATH_CHAPTER15_MCQS.forEach((mcq) => {
      const ans = userMcqAnswers[mcq.id];
      if (ans) {
        attempted++;
        if (ans === mcq.correctOptionKey) correct++;
      }
    });
    return { correct, attempted, total: MATH_CHAPTER15_MCQS.length };
  }, [userMcqAnswers]);

  const toggleQuestion = (id: string) => {
    setExpandedQuestions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllFiltered = () => {
    const updated: Record<string, boolean> = {};
    filteredExerciseQuestions.forEach((q) => { updated[q.id] = true; });
    setExpandedQuestions((prev) => ({ ...prev, ...updated }));
  };

  const collapseAllFiltered = () => {
    const updated: Record<string, boolean> = {};
    filteredExerciseQuestions.forEach((q) => { updated[q.id] = false; });
    setExpandedQuestions((prev) => ({ ...prev, ...updated }));
  };

  const handleSelectOption = (mcqId: string, optionKey: 'A' | 'B' | 'C' | 'D') => {
    setUserMcqAnswers((prev) => ({ ...prev, [mcqId]: optionKey }));
    setShowMcqResults((prev) => ({ ...prev, [mcqId]: true }));
  };

  const resetAllMcqs = () => {
    setUserMcqAnswers({});
    setShowMcqResults({});
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24 text-[#1D1D1F]">
      {/* Sticky Top Navigation & Breadcrumb */}
      <div className="sticky top-14 sm:top-16 z-30 bg-white/80 backdrop-blur-md border-b border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-x-auto min-w-0">
            <Link
              href="/subjects/g11-sci-math"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Mathematics</span>
              <span className="sm:hidden">Math</span>
            </Link>

            <span className="text-[#C7C7CC] shrink-0 hidden sm:inline">•</span>

            <Breadcrumb
              items={[
                { label: 'Grade 11 Subjects', href: '/grades/11' },
                { label: 'Mathematics', href: '/subjects/g11-sci-math' },
                { label: 'Calculus', href: '/subjects/g11-sci-math' },
                { label: 'Lesson 15: Limits and Continuity' }
              ]}
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <BookmarkButton
              resourceId="g11-mat-text-c15"
              resourceType="notes"
              title="Grade 11 Mathematics - Limits and Continuity"
              subjectId="g11-sci-math"
              chapterId="g11-mat-text-c15"
            />
            <ChapterProgressTracker chapterId="g11-mat-text-c15" subjectId="g11-sci-math" />
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Lesson Master Header Card */}
        <header className="rounded-3xl border border-[#E5E5EA] bg-white p-7 sm:p-9 shadow-apple-card relative overflow-hidden space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
                Unit 6: Calculus • Lesson 15
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                Class 11 Science & Management
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
                100% Textbook Verified
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#86868B]">
              <Clock className="w-3.5 h-3.5" />
              <span>Est. Study Time: 70 min</span>
            </div>
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1D1D1F]">
              Limits and Continuity
            </h1>
            <p className="text-lg sm:text-xl font-medium text-[#6E6E73] mt-1.5 font-nepali">
              सीमा र निरन्तरता (कैलकुलस)
            </p>
          </div>

          <div className="text-[16px] sm:text-[17px] text-[#424245] leading-relaxed max-w-4xl pt-2 border-t border-[#E5E5EA]">
            <MathRenderer content="Master intuitive and formal limits, left-hand and right-hand limits, indeterminate forms ($\frac{0}{0}, \frac{\infty}{\infty}, \infty - \infty$), algebraic factorization, conjugate surd rationalization, fundamental trigonometric limits ($\lim_{\theta \to 0} \frac{\sin\theta}{\theta} = 1$), transcendental exponential/logarithmic limits, and complete piecewise continuity testing." />
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-center">
              <span className="text-xs font-semibold text-[#86868B] block">Exercises</span>
              <span className="text-xl sm:text-2xl font-bold text-[#1D1D1F] font-mono">3 Sets</span>
              <span className="text-[11px] text-[#6E6E73]">Ex 15.1, 15.2, 15.3</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-center">
              <span className="text-xs font-semibold text-[#86868B] block">Solved Problems</span>
              <span className="text-xl sm:text-2xl font-bold text-emerald-700 font-mono">81 Qs</span>
              <span className="text-[11px] text-[#6E6E73]">Every single subpart</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-center">
              <span className="text-xs font-semibold text-[#86868B] block">Interactive MCQs</span>
              <span className="text-xl sm:text-2xl font-bold text-sky-700 font-mono">36 MCQs</span>
              <span className="text-[11px] text-[#6E6E73]">Instant scoring</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-center">
              <span className="text-xs font-semibold text-[#86868B] block">Worked Examples</span>
              <span className="text-xl sm:text-2xl font-bold text-[#0071E3] font-mono">6 Models</span>
              <span className="text-[11px] text-[#6E6E73]">+ 8 Board Questions</span>
            </div>
          </div>
        </header>

        {/* Module Navigation Tabs */}
        <nav aria-label="Lesson Modules" className="flex overflow-x-auto gap-2.5 pb-2 no-scrollbar">
          {MODULES.map((m) => {
            const Icon = m.icon;
            const isActive = activeModule === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveModule(m.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-semibold transition-all shrink-0 ${
                  isActive
                    ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                    : 'bg-white hover:bg-[#F5F5F7] text-[#424245] border border-[#E5E5EA]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-[#86868B]'}`} />
                <span>{m.label}</span>
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#F5F5F7] text-[#6E6E73]'
                }`}>
                  {m.countBadge}
                </span>
              </button>
            );
          })}
        </nav>

        {/* ========================================================================= */}
        {/* MODULE 1: NOTES & THEORY                                                  */}
        {/* ========================================================================= */}
        {activeModule === 'notes' && (
          <section className="space-y-8 animate-fadeIn">
            {/* Interactive Visualizers Ribbon */}
            <div className="space-y-6">
              <LimitApproachVisualizer />
              <DiscontinuityTypesVisualizer />
              <SqueezeTheoremVisualizer />
            </div>

            {/* Structured Theory Sections */}
            <div className="space-y-6">
              {MATH_CHAPTER15_NOTES.map((sec) => (
                <article
                  key={sec.id}
                  className="rounded-3xl border border-[#E5E5EA] bg-white p-7 sm:p-9 shadow-apple-sm space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-4">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm">
                        {sec.number}
                      </span>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                          {sec.title}
                        </h2>
                        <span className="text-xs text-[#86868B]">Core Curriculum Section</span>
                      </div>
                    </div>
                  </div>

                  {/* Learning Outcomes Checklist */}
                  <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#86868B] block">
                      Learning Outcomes & Syllabus Objectives
                    </span>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-[#424245]">
                      {sec.learningOutcomes.map((lo, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{lo}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Content with LaTeX Math Renderer */}
                  <div className="text-[16px] sm:text-[17px] text-[#1D1D1F] leading-[1.85] space-y-4">
                    <MathRenderer content={sec.content} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* MODULE 2: WORKED EXAMPLES                                                 */}
        {/* ========================================================================= */}
        {activeModule === 'worked' && (
          <section className="space-y-6 animate-fadeIn">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
              <h2 className="text-lg font-bold text-sky-950 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-sky-600" />
                Solved Model Examples
              </h2>
              <p className="text-sm text-sky-900 mt-1">
                Representative examples illustrating core problem-solving paradigms: rationalization, infinite limits, trigonometric half-angle substitutions, exponential forms, and piecewise continuity.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {MATH_CHAPTER15_WORKED_EXAMPLES.map((we) => (
                <div
                  key={we.id}
                  className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-apple-sm space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                        Worked Example {we.exampleNumber}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F]">
                        {we.title}
                      </h3>
                    </div>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#6E6E73] font-medium border border-[#E5E5EA]">
                      {we.concept}
                    </span>
                  </div>

                  {/* Problem statement */}
                  <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-base font-medium text-[#1D1D1F]">
                    <MathRenderer content={we.problem} />
                  </div>

                  {/* Steps */}
                  <div className="space-y-2.5 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#86868B] block">
                      Step-by-Step Mathematical Solution:
                    </span>
                    <ol className="space-y-2.5">
                      {we.steps.map((st, sIdx) => (
                        <li key={sIdx} className="p-3.5 rounded-xl bg-white border border-[#E5E5EA] text-sm text-[#1D1D1F] space-y-1">
                          <MathRenderer content={st} />
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Final answer badge */}
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-center justify-between gap-3 text-sm font-semibold">
                    <span className="text-xs uppercase tracking-wider text-emerald-700">Final Evaluated Result:</span>
                    <MathRenderer content={we.finalAnswer} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* MODULE 3: TEXTBOOK EXERCISES (81 PROBLEMS)                                */}
        {/* ========================================================================= */}
        {activeModule === 'exercises' && (
          <section className="space-y-6 animate-fadeIn">
            {/* Exercise Sub-Tabs, Search & Batch Toggles */}
            <div className="rounded-3xl border border-[#E5E5EA] bg-white p-5 sm:p-7 shadow-apple-sm space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Exercise Filter Buttons */}
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'all', label: `All Exercises (${allExerciseQuestions.length})` },
                    { key: '15.1', label: `Exercise 15.1: Algebraic (${MATH_CHAPTER15_METADATA.exerciseSubparts['15.1']})` },
                    { key: '15.2', label: `Exercise 15.2: Trigonometric & Exp (${MATH_CHAPTER15_METADATA.exerciseSubparts['15.2']})` },
                    { key: '15.3', label: `Exercise 15.3: Continuity (${MATH_CHAPTER15_METADATA.exerciseSubparts['15.3']})` },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setExerciseFilter(tab.key as any)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        exerciseFilter === tab.key
                          ? 'bg-[#0071E3] text-white shadow-apple-sm'
                          : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Batch Action Buttons */}
                <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
                  <button
                    onClick={expandAllFiltered}
                    className="px-3 py-1.5 rounded-lg bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] border border-[#E5E5EA]"
                  >
                    Expand All
                  </button>
                  <button
                    onClick={collapseAllFiltered}
                    className="px-3 py-1.5 rounded-lg bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] border border-[#E5E5EA]"
                  >
                    Collapse All
                  </button>
                </div>
              </div>

              {/* Instant Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#86868B]" />
                <input
                  type="text"
                  placeholder="Search questions by formula, number, e.g. 'sin x', 'double rationalization', 'Q2', 'k'..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#E5E5EA] bg-[#F5F5F7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 text-sm text-[#1D1D1F]"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-[#86868B] pt-1">
                <span>Showing {filteredExerciseQuestions.length} of {allExerciseQuestions.length} textbook questions</span>
                <span>Source: Textbook pp. 371, 379, 389 • Manual pp. 242–264</span>
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-4">
              {filteredExerciseQuestions.map((q, idx) => {
                const isExpanded = expandedQuestions[q.id] !== false; // default expanded
                return (
                  <article
                    key={q.id}
                    className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-7 shadow-apple-sm transition-all space-y-4"
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="px-3 py-1 rounded-full bg-[#1D1D1F] text-white text-xs font-bold font-mono">
                          Ex {q.exerciseNumber} • Q{q.questionNumber}{q.subQuestionNumber || ''}
                        </span>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#6E6E73] font-medium border border-[#E5E5EA]">
                          {q.method}
                        </span>
                        {q.indeterminateForm && (
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-800 font-medium border border-rose-200">
                            Form: ${q.indeterminateForm}$
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => toggleQuestion(q.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline"
                      >
                        <span>{isExpanded ? 'Hide Solution' : 'View Full Solution'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    {/* Question Statement */}
                    <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-base font-medium text-[#1D1D1F] leading-relaxed">
                      <MathRenderer content={q.prompt} />
                    </div>

                    {/* Expandable Solution */}
                    {isExpanded && (
                      <div className="space-y-3 pt-2 animate-fadeIn border-t border-[#E5E5EA]/70">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#86868B] block">
                          Verified Mathematical Working:
                        </span>

                        <ol className="space-y-2">
                          {q.steps.map((step, sIdx) => (
                            <li
                              key={sIdx}
                              className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E5E5EA] text-sm text-[#1D1D1F] leading-relaxed"
                            >
                              <MathRenderer content={step} />
                            </li>
                          ))}
                        </ol>

                        {/* Final Answer Banner */}
                        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
                          <span className="text-xs uppercase tracking-wider text-emerald-700">Final Result:</span>
                          <span className="font-mono text-base"><MathRenderer content={q.finalAnswer} /></span>
                        </div>

                        {q.verifiedNotes && (
                          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                            <span><strong>Textbook Manual Note:</strong> {q.verifiedNotes}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}

              {filteredExerciseQuestions.length === 0 && (
                <div className="p-12 text-center rounded-3xl border border-[#E5E5EA] bg-white space-y-3">
                  <p className="text-[#86868B] text-base">No questions found matching your filter &quot;{searchQuery}&quot;.</p>
                  <button
                    onClick={() => { setSearchQuery(''); setExerciseFilter('all'); }}
                    className="px-4 py-2 rounded-xl bg-[#0071E3] text-white text-xs font-semibold"
                  >
                    Clear Filter
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* MODULE 4: INTERACTIVE MCQS (36 QUESTIONS)                                 */}
        {/* ========================================================================= */}
        {activeModule === 'mcqs' && (
          <section className="space-y-6 animate-fadeIn">
            {/* Score Banner & Filters */}
            <div className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-apple-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800 bg-sky-100 px-2.5 py-0.5 rounded-full inline-block">
                      Source Manual MCQs
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] flex items-center gap-2">
                    <Award className="w-6 h-6 text-emerald-600" />
                    Chapter 15 Interactive MCQ Self-Assessment
                  </h2>
                  <p className="text-sm text-[#6E6E73] mt-1">
                    Complete set of 36 Multiple Choice Questions from the Basic Mathematics Manual (Algebraic: 13, Non-Algebraic: 11, Continuity: 12). Select an option to test your understanding with real-time feedback and step-by-step mathematical reasoning.
                  </p>
                </div>

                {/* Score Pill */}
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-center shrink-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block">Score</span>
                  <span className="text-xl font-bold text-emerald-950 font-mono">
                    {mcqScore.correct} / {mcqScore.total}
                  </span>
                  <span className="text-[10px] text-emerald-600 block">
                    {mcqScore.attempted} of {mcqScore.total} attempted
                  </span>
                </div>
              </div>

              {/* Category Filter Pills & Reset */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E5EA]">
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'all', label: `All MCQs (${MATH_CHAPTER15_MCQS.length})` },
                    { key: 'algebraic', label: 'Algebraic Limits (13)' },
                    { key: 'non_algebraic', label: 'Non-Algebraic (11)' },
                    { key: 'continuity', label: 'Continuity (12)' },
                  ].map((cat) => (
                    <button
                      key={cat.key}
                      onClick={() => setMcqCategoryFilter(cat.key as any)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        mcqCategoryFilter === cat.key
                          ? 'bg-[#1D1D1F] text-white shadow-sm'
                          : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#424245] border border-[#E5E5EA]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={resetAllMcqs}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#86868B] hover:text-[#1D1D1F] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All</span>
                </button>
              </div>
            </div>

            {/* MCQs Grid */}
            <div className="grid grid-cols-1 gap-5">
              {filteredMcqs.map((mcq, mIdx) => {
                const userChoice = userMcqAnswers[mcq.id];
                const isRevealed = showMcqResults[mcq.id];
                const isCorrect = userChoice === mcq.correctOptionKey;

                return (
                  <div
                    key={mcq.id}
                    className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-7 shadow-apple-sm space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-mono border border-[#E5E5EA]">
                        MCQ {mcq.questionNumber} • {mcq.conceptTag}
                      </span>
                      {isRevealed && (
                        <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {isCorrect ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                          {isCorrect ? 'Correct!' : 'Incorrect'}
                        </span>
                      )}
                    </div>

                    <p className="text-base font-semibold text-[#1D1D1F] leading-snug">
                      <MathRenderer content={mcq.questionText} />
                    </p>

                    {/* Options list */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {mcq.options.map((opt) => {
                        const isSelected = userChoice === opt.key;
                        const isTargetCorrect = opt.key === mcq.correctOptionKey;

                        let btnStyle = 'border-[#E5E5EA] bg-white hover:bg-[#F5F5F7] text-[#1D1D1F]';
                        if (isRevealed) {
                          if (isTargetCorrect) {
                            btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500 font-semibold';
                          } else if (isSelected) {
                            btnStyle = 'border-rose-400 bg-rose-50 text-rose-950 font-semibold';
                          } else {
                            btnStyle = 'border-[#E5E5EA] bg-white text-[#86868B] opacity-60';
                          }
                        } else if (isSelected) {
                          btnStyle = 'border-[#0071E3] bg-sky-50 text-[#0071E3] font-semibold';
                        }

                        return (
                          <button
                            key={opt.key}
                            onClick={() => handleSelectOption(mcq.id, opt.key)}
                            className={`p-3.5 rounded-xl border text-left text-sm flex items-start gap-3 transition-all ${btnStyle}`}
                          >
                            <span className="w-6 h-6 rounded-full bg-[#F5F5F7] flex items-center justify-center text-xs font-bold shrink-0">
                              {opt.key}
                            </span>
                            <span className="mt-0.5">
                              <MathRenderer content={opt.text} />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation Box */}
                    {isRevealed && (
                      <div className="p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#424245] space-y-1 animate-fadeIn">
                        <span className="font-bold text-[#1D1D1F] block">Explanation & Hint:</span>
                        <MathRenderer content={mcq.explanation} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* MODULE 5: SUPPLEMENTARY NEB BOARD QUESTIONS (8 HIGH-YIELD QUESTIONS)       */}
        {/* ========================================================================= */}
        {activeModule === 'important' && (
          <section className="space-y-6 animate-fadeIn">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2.5 py-0.5 rounded-full inline-block mb-1.5">
                Supplementary Material
              </span>
              <h2 className="text-lg font-bold text-amber-950 flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-600" />
                Supplementary NEB Board Examination Preparation
              </h2>
              <p className="text-sm text-amber-900 mt-1">
                Frequently examined theoretical proofs, long derivations, piecewise continuity with multiple parameters, and analytical distinction tables curated specifically for NEB Board Examination readiness.
              </p>
            </div>

            <div className="space-y-6">
              {MATH_CHAPTER15_IMPORTANT_QUESTIONS.map((iq) => (
                <article
                  key={iq.id}
                  className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-apple-sm space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                        Supplementary NEB #{iq.number}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F]">
                        {iq.title}
                      </h3>
                    </div>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                      {iq.marks} Marks
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-base font-semibold text-[#1D1D1F]">
                    <MathRenderer content={iq.question} />
                  </div>

                  <div className="text-xs text-amber-800 italic">
                    {iq.nebRelevance}
                  </div>

                  <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-[#E5E5EA] text-sm text-[#1D1D1F] space-y-3 leading-relaxed">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#86868B] block">
                      Authoritative Solution & Derivation:
                    </span>
                    <MathRenderer content={iq.solution} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
