'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  Search,
  RotateCcw,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Award,
  BookCheck,
  Star,
} from 'lucide-react';
import {
  MATH_CHAPTER19_METADATA,
  MATH_CHAPTER19_NOTES,
  MATH_CHAPTER19_WORKED_EXAMPLES,
  MATH_CHAPTER19_EXERCISE_19_1,
  MATH_CHAPTER19_EXERCISE_19_2,
  MATH_CHAPTER19_MCQS,
  MATH_CHAPTER19_IMPORTANT_QUESTIONS,
  MathChapter19Module,
  MathChapter19QuestionItem,
  MathChapter19McqItem,
} from '../../shared/data/grade11MathChapter19Learning';
import { MathRenderer } from './MathRenderer';
import { MathSolutionLayout } from './MathSolutionLayout';
import { Breadcrumb } from './Breadcrumb';
import { BookmarkButton } from './BookmarkButton';
import { ChapterProgressTracker } from './ChapterProgressTracker';
import { BisectionVisualizer, NewtonRaphsonVisualizer } from './MathChapter19Visuals';

function formatBoxedAnswer(ans: string): string {
  if (!ans) return '';
  const trimmed = ans.trim().replace(/\\textbf\{Answer:\}\s*(?:\\quad)?\s*/g, '').trim();
  if (trimmed.includes('\\boxed')) return trimmed;
  if (trimmed.startsWith('$$') && trimmed.endsWith('$$')) {
    return `$$\\boxed{${trimmed.slice(2, -2).trim()}}$$`;
  }
  if (trimmed.startsWith('$') && trimmed.endsWith('$')) {
    return `$\\boxed{${trimmed.slice(1, -1).trim()}}$`;
  }
  return trimmed;
}

const MODULES: { id: MathChapter19Module; label: string; icon: React.ElementType; countBadge: string }[] = [
  { id: 'notes', label: 'Notes & Concepts', icon: BookOpen, countBadge: `${MATH_CHAPTER19_NOTES.length} Sections` },
  { id: 'exercises', label: 'Textbook Exercises', icon: BookCheck, countBadge: `${MATH_CHAPTER19_METADATA.totalExerciseProblems} Problems` },
  { id: 'worked', label: 'Solved Examples', icon: Calculator, countBadge: `${MATH_CHAPTER19_METADATA.totalWorkedExamples} Models` },
  { id: 'mcqs', label: 'Interactive MCQs', icon: Award, countBadge: `${MATH_CHAPTER19_METADATA.totalMcqs} MCQs` },
  { id: 'important', label: 'Important Questions', icon: Star, countBadge: `${MATH_CHAPTER19_METADATA.totalImportantQuestions} Board Qs` },
];

export function MathChapter19Hub() {
  const [activeExercise, setActiveExercise] = useState<'19.1' | '19.2'>('19.1');
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [expandedQuestionIds, setExpandedQuestionIds] = useState<Set<string>>(
    new Set(['ex19-1-q1a', 'ex19-1-q2a', 'ex19-2-q1a']),
  );
  const [mcqCategory, setMcqCategory] = useState<'all' | MathChapter19McqItem['category']>('all');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [mcqChecked, setMcqChecked] = useState<Record<string, boolean>>({});
  const [expandedImpIds, setExpandedImpIds] = useState<Set<string>>(new Set(['imp-19-1']));

  const currentExerciseList = activeExercise === '19.1' ? MATH_CHAPTER19_EXERCISE_19_1 : MATH_CHAPTER19_EXERCISE_19_2;

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return currentExerciseList.filter((item) => {
      if (difficultyFilter !== 'all' && item.difficulty !== difficultyFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.prompt.toLowerCase().includes(q) ||
        item.method.toLowerCase().includes(q) ||
        `${item.questionNumber}${item.subQuestionNumber || ''}`.toLowerCase().includes(q)
      );
    });
  }, [currentExerciseList, searchQuery, difficultyFilter]);

  const filteredMcqs = useMemo(() => {
    if (mcqCategory === 'all') return MATH_CHAPTER19_MCQS;
    return MATH_CHAPTER19_MCQS.filter((m) => m.category === mcqCategory);
  }, [mcqCategory]);

  const mcqScore = useMemo(() => {
    let correct = 0;
    let attempted = 0;
    for (const m of MATH_CHAPTER19_MCQS) {
      if (mcqChecked[m.id]) {
        attempted++;
        if (mcqAnswers[m.id] === m.correctOptionKey) correct++;
      }
    }
    return { correct, attempted };
  }, [mcqAnswers, mcqChecked]);

  const toggleQuestion = (id: string) => {
    setExpandedQuestionIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllVisible = () => {
    setExpandedQuestionIds(new Set(filteredQuestions.map((q) => q.id)));
  };

  const collapseAllVisible = () => {
    setExpandedQuestionIds(new Set());
  };

  const scrollToModule = (modId: MathChapter19Module) => {
    document.getElementById(`section-${modId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24">
      <div className="bg-white/90 backdrop-blur-md border-b border-[#E5E5EA] sticky top-14 sm:top-16 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <Link
            href="/subjects/g11-sci-math"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Grade 11 Mathematics</span>
          </Link>
          <div className="flex items-center gap-2">
            <BookmarkButton
              resourceId="g11-mat-text-c19"
              resourceType="notes"
              title="Grade 11 Mathematics - Numerical Computation"
              subjectId="g11-sci-math"
              chapterId="g11-mat-text-c19"
            />
            <ChapterProgressTracker chapterId="g11-mat-text-c19" subjectId="g11-sci-math" />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-10">
        <Breadcrumb
          items={[
            { label: 'Subjects', href: '/subjects' },
            { label: 'Grade 11 Mathematics', href: '/subjects/g11-sci-math' },
            { label: 'Unit 7: Numerical Computation', href: '/subjects/g11-sci-math/chapters/g11-mat-text-c19' },
          ]}
        />

        <header className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0071E3]">
            <span className="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200">Grade 11 Mathematics</span>
            <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              Unit 7: Computational Methods • Lesson 19
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">
            Numerical Computation
          </h1>
          <p className="text-sm sm:text-base text-[#424245] max-w-3xl leading-relaxed">
            Complete NEB Grade 11 Lesson 19 covering root-finding by the <strong>Bisection Method</strong> (Exercise 19.1 — 20 problems)
            and <strong>Newton-Raphson Method</strong> (Exercise 19.2 — 19 problems), with verified line-by-line calculations,
            visual models, and {MATH_CHAPTER19_METADATA.totalMcqs} interactive MCQs.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {MODULES.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => scrollToModule(m.id)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E5E5EA] bg-[#F5F5F7] hover:bg-[#1D1D1F] hover:text-white text-xs font-semibold text-[#1D1D1F] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{m.label}</span>
                  <span className="opacity-75">({m.countBadge})</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* MODULE 1: NOTES & CONCEPTS */}
        <section id="section-notes" className="scroll-mt-28 space-y-6">
          <div className="flex items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Notes & Theoretical Foundations</h2>
                <p className="text-xs sm:text-sm text-[#86868B]">Bisection, Newton-Raphson & Convergence Analysis</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BisectionVisualizer />
            <NewtonRaphsonVisualizer />
          </div>

          <div className="grid grid-cols-1 gap-6">
            {MATH_CHAPTER19_NOTES.map((section) => (
              <div key={section.id} className="rounded-2xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-xs space-y-4">
                <div className="flex items-center gap-2 border-b border-[#E5E5EA] pb-3">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#1D1D1F] text-white text-xs font-bold font-mono">
                    {section.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#1D1D1F]">{section.title}</h3>
                </div>
                <div className="rounded-xl bg-[#F5F5F7] p-3.5 space-y-1.5 border border-[#E5E5EA]">
                  <span className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider block">Learning Outcomes:</span>
                  <ul className="text-xs text-[#424245] space-y-1 list-disc list-inside">
                    {section.learningOutcomes.map((lo, idx) => (
                      <li key={idx}>{lo}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-sm sm:text-base text-[#1D1D1F] leading-relaxed">
                  <MathRenderer content={section.content} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MODULE 2: TEXTBOOK EXERCISES */}
        <section id="section-exercises" className="scroll-mt-28 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-sky-50 text-sky-800 border border-sky-200">
                <BookCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Textbook Exercises</h2>
                <p className="text-xs sm:text-sm text-[#86868B]">Complete Solutions for Exercises 19.1 & 19.2</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {(['19.1', '19.2'] as const).map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setActiveExercise(ex)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    activeExercise === ex
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]'
                  }`}
                >
                  Exercise {ex} ({ex === '19.1' ? '20' : '19'})
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4 sm:p-5 space-y-4 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#86868B]" />
                <input
                  type="text"
                  placeholder="Search problems by equation, root, or question number..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#E5E5EA] bg-[#F5F5F7] focus:bg-white focus:outline-none text-sm text-[#1D1D1F]"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficultyFilter(diff)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${
                      difficultyFilter === diff ? 'bg-[#0071E3] text-white' : 'bg-[#F5F5F7] text-[#424245]'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
                <button type="button" onClick={expandAllVisible} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F5F5F7] text-[#1D1D1F]">
                  Expand all
                </button>
                <button type="button" onClick={collapseAllVisible} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F5F5F7] text-[#1D1D1F]">
                  Collapse all
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {filteredQuestions.map((item: MathChapter19QuestionItem) => {
              const isOpen = expandedQuestionIds.has(item.id);
              return (
                <article key={item.id} className="rounded-2xl border border-[#E5E5EA] bg-white shadow-xs overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleQuestion(item.id)}
                    className="w-full text-left p-5 flex items-start justify-between gap-4 hover:bg-[#FAF8F5] transition-colors"
                  >
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#1D1D1F] text-white text-xs font-bold">
                          Ex {item.exerciseNumber} • Q{item.questionNumber}{item.subQuestionNumber || ''}
                        </span>
                        <span className="text-xs font-semibold text-[#0071E3]">{item.method}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#1D1D1F]">{item.title}</h3>
                      <div className="text-sm text-[#424245]">
                        <MathRenderer content={item.prompt} />
                      </div>
                    </div>
                    <span className="shrink-0 p-1.5 rounded-lg bg-[#F5F5F7] text-[#1D1D1F]">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 pt-2 border-t border-[#E5E5EA] space-y-4">
                      {item.relevantFormula && (
                        <div className="rounded-xl bg-[#F5F5F7] px-4 py-2.5 text-xs sm:text-sm text-[#1D1D1F] border border-[#E5E5EA]">
                          <span className="font-bold mr-2">Formula:</span>
                          <MathRenderer content={item.relevantFormula} />
                        </div>
                      )}
                      <MathSolutionLayout
                        steps={item.steps}
                        finalAnswer={item.finalAnswer}
                        formatBoxedAnswer={formatBoxedAnswer}
                      />
                      {item.verifiedNotes && (
                        <p className="text-xs text-[#6E6E73] italic">Verification note: {item.verifiedNotes}</p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* MODULE 3: SOLVED EXAMPLES */}
        <section id="section-worked" className="scroll-mt-28 space-y-6">
          <div className="flex items-center gap-2.5 border-b border-[#E5E5EA] pb-3">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Solved Examples</h2>
              <p className="text-xs sm:text-sm text-[#86868B]">6 Exam-Style Worked Models</p>
            </div>
          </div>

          <div className="space-y-5">
            {MATH_CHAPTER19_WORKED_EXAMPLES.map((we) => (
              <article key={we.id} className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold">
                    Worked Example {we.exampleNumber}
                  </span>
                  <span className="text-xs font-semibold text-[#6E6E73]">{we.concept}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F]">{we.title}</h3>
                <div className="text-sm text-[#424245]">
                  <MathRenderer content={we.problem} />
                </div>
                <MathSolutionLayout
                  steps={we.steps}
                  finalAnswer={we.finalAnswer}
                  formatBoxedAnswer={formatBoxedAnswer}
                />
              </article>
            ))}
          </div>
        </section>

        {/* MODULE 4: INTERACTIVE MCQS */}
        <section id="section-mcqs" className="scroll-mt-28 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-50 text-purple-800 border border-purple-200">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Interactive MCQs</h2>
                <p className="text-xs sm:text-sm text-[#86868B]">
                  Score: {mcqScore.correct}/{mcqScore.attempted} checked (out of {MATH_CHAPTER19_MCQS.length})
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'bisection', 'newton-raphson', 'convergence', 'error-analysis'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMcqCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize ${
                    mcqCategory === cat ? 'bg-[#1D1D1F] text-white' : 'bg-white border border-[#E5E5EA] text-[#424245]'
                  }`}
                >
                  {cat.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredMcqs.map((m) => {
              const selected = mcqAnswers[m.id];
              const isChecked = !!mcqChecked[m.id];
              const isCorrect = selected === m.correctOptionKey;
              return (
                <div key={m.id} className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-xs space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0071E3]">MCQ {m.questionNumber}</span>
                    <span className="text-xs text-[#6E6E73]">{m.conceptTag}</span>
                  </div>
                  <div className="text-sm font-medium text-[#1D1D1F]">
                    <MathRenderer content={m.questionText} />
                  </div>
                  <div className="space-y-2">
                    {m.options.map((opt) => {
                      const active = selected === opt.key;
                      let style = 'border-[#E5E5EA] bg-[#FAF8F5] text-[#1D1D1F]';
                      if (isChecked) {
                        if (opt.key === m.correctOptionKey) style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                        else if (active) style = 'border-rose-500 bg-rose-50 text-rose-950';
                      } else if (active) {
                        style = 'border-[#0071E3] bg-blue-50 text-[#1D1D1F]';
                      }
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => !isChecked && setMcqAnswers((prev) => ({ ...prev, [m.id]: opt.key }))}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center gap-2.5 transition-colors ${style}`}
                        >
                          <span className="font-bold">{opt.key}.</span>
                          <span className="flex-1"><MathRenderer content={opt.text} /></span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    {!isChecked ? (
                      <button
                        type="button"
                        disabled={!selected}
                        onClick={() => setMcqChecked((prev) => ({ ...prev, [m.id]: true }))}
                        className="px-3.5 py-1.5 rounded-lg bg-[#1D1D1F] text-white text-xs font-semibold disabled:opacity-40"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setMcqChecked((prev) => ({ ...prev, [m.id]: false }));
                          setMcqAnswers((prev) => {
                            const copy = { ...prev };
                            delete copy[m.id];
                            return copy;
                          });
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F5F5F7] text-[#1D1D1F] text-xs font-semibold"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Retry
                      </button>
                    )}
                    {isChecked && (
                      <span className={`inline-flex items-center gap-1 text-xs font-bold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                        {isCorrect ? 'Correct' : `Answer: ${m.correctOptionKey}`}
                      </span>
                    )}
                  </div>
                  {isChecked && (
                    <div className="rounded-xl bg-[#F5F5F7] p-3 text-xs text-[#424245]">
                      <MathRenderer content={m.explanation} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* MODULE 5: IMPORTANT QUESTIONS */}
        <section id="section-important" className="scroll-mt-28 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-[#E5E5EA] pb-3">
            <div className="p-2 rounded-xl bg-rose-50 text-rose-800 border border-rose-200">
              <Star className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Important Board Questions</h2>
              <p className="text-xs sm:text-sm text-[#86868B]">{MATH_CHAPTER19_IMPORTANT_QUESTIONS.length} High-Yield NEB Questions</p>
            </div>
          </div>
          <div className="space-y-3">
            {MATH_CHAPTER19_IMPORTANT_QUESTIONS.map((imp) => {
              const open = expandedImpIds.has(imp.id);
              return (
                <article key={imp.id} className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-xs space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedImpIds((prev) => {
                        const next = new Set(prev);
                        if (next.has(imp.id)) next.delete(imp.id);
                        else next.add(imp.id);
                        return next;
                      })
                    }
                    className="w-full text-left flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#0071E3]">
                        <span>Question {imp.number}</span>
                        <span>• {imp.marks} Marks</span>
                      </div>
                      <h3 className="text-base font-bold text-[#1D1D1F]">{imp.title}</h3>
                      <div className="text-sm text-[#424245]">
                        <MathRenderer content={imp.question} />
                      </div>
                    </div>
                    {open ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                  </button>
                  {open && (
                    <div className="pt-3 border-t border-[#E5E5EA] text-sm text-[#1D1D1F] space-y-2">
                      <MathRenderer content={imp.solution} />
                      <p className="text-xs text-[#6E6E73]">NEB Relevance: {imp.nebRelevance}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <footer className="rounded-2xl border border-[#E5E5EA] bg-white p-5 text-xs text-[#6E6E73] flex flex-wrap items-center justify-between gap-3">
          <span>Source: {MATH_CHAPTER19_METADATA.sourceManual}</span>
          <Link href="/subjects/g11-sci-math/chapters/g11-mat-text-c20" className="font-semibold text-[#0071E3] hover:underline">
            Next Lesson: Lesson 20 — Numerical Integration →
          </Link>
        </footer>
      </div>
    </div>
  );
}
