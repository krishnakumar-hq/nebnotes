'use client';

import React, { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { solveQuestionWithAi, StructuredSolution } from '../../lib/aiSolver';
import { dataStore } from '../../lib/dataStore';
import { useAuth } from '../../lib/authContext';
import {
  Sparkles,
  Send,
  Loader2,
  AlertTriangle,
  Upload,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  FileText,
  RotateCcw,
  ChevronDown,
  BookOpen,
} from 'lucide-react';


function AiSolverContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const { user, recordStudyActivity } = useAuth();

  const [questionText, setQuestionText] = useState(initialQuery);
  const [grade, setGrade] = useState('12');
  const [subject, setSubject] = useState('Physics');
  const [stream, setStream] = useState('Science');
  const [showOptionalContext, setShowOptionalContext] = useState(false);
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState<StructuredSolution | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isConfigError, setIsConfigError] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportNote, setReportNote] = useState('');
  const [reportSuccess, setReportSuccess] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const autoSolvedQuery = useRef('');
  const reportTriggerRef = useRef<HTMLButtonElement>(null);
  const reportDialogRef = useRef<HTMLDivElement>(null);
  const exampleQuestions = [
    { question: 'Explain Kepler\'s laws of planetary motion', grade: '12', subject: 'Physics', stream: 'Science' },
    { question: 'Forfeiture of shares and capital reserve', grade: '12', subject: 'Principles of Accounting', stream: 'Management' },
    { question: 'Calculate acceleration due to gravity on Jupiter', grade: '12', subject: 'Physics', stream: 'Science' },
    { question: 'Derive kinetic gas equation PV = 1/3 m N c^2', grade: '12', subject: 'Physics', stream: 'Science' },
  ];

  const handleSolve = useCallback(async (e?: React.FormEvent, questionOverride?: string) => {
    if (e) e.preventDefault();
    const question = (questionOverride ?? questionText).trim();
    if (!question) return;

    setLoading(true);
    setSolution(null);
    setErrorMessage(null);
    setIsConfigError(false);

    try {
      const res = await solveQuestionWithAi({
        question,
        grade,
        subject,
        stream,
      });
      setSolution(res);

      // Record study activity to increment streak in Nepal timezone
      if (user) {
        try {
          await recordStudyActivity();
        } catch (e) {
          console.warn('Could not record study streak:', e);
        }
      }
    } catch (err: unknown) {
      console.error('Solver error:', err);
      const e = err as { message?: string; code?: string };
      if (
        e?.code === 'CONFIG_MISSING' ||
        e?.message?.includes('CONFIG_MISSING')
      ) {
        setIsConfigError(true);
        setErrorMessage(
          'AI-generated answers are unavailable in this environment. Published learning materials remain available.'
        );
      } else {
        setErrorMessage(e?.message || 'Could not solve question. Please verify your query and try again.');
      }
    } finally {
      setLoading(false);
    }
  }, [questionText, grade, subject, stream, user, recordStudyActivity]);

  useEffect(() => {
    if (!initialQuery.trim()) {
      autoSolvedQuery.current = '';
      return;
    }
    if (autoSolvedQuery.current === initialQuery) return;
    autoSolvedQuery.current = initialQuery;
    setQuestionText(initialQuery);
    void handleSolve(undefined, initialQuery);
  }, [initialQuery, handleSolve]);

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportNote.trim() || !solution) return;
    setReportError(null);
    const saved = dataStore.submitErrorReport({
      resourceId: `ai-solve-${Date.now()}`,
      resourceType: 'ai_solution',
      description: `Report for question: "${questionText.slice(0, 80)}": ${reportNote}`,
    });
    if (!saved) {
      setReportError('This browser could not save the note. It was not sent to the editorial team.');
      return;
    }
    setReportSuccess(true);
  };

  useEffect(() => {
    if (!reportModalOpen) return;
    const trigger = reportTriggerRef.current;
    const dialog = reportDialogRef.current;
    if (!dialog) return;

    const focusableElements = Array.from(
      dialog.querySelectorAll<HTMLElement>('button:not([disabled]), textarea, a[href], input:not([disabled])')
    );
    focusableElements[0]?.focus();

    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setReportModalOpen(false);
        return;
      }
      if (event.key !== 'Tab' || focusableElements.length === 0) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleDialogKeyDown);
    return () => {
      document.removeEventListener('keydown', handleDialogKeyDown);
      trigger?.focus();
    };
  }, [reportModalOpen, reportSuccess]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'AI Curriculum Question Solver' }]} />

      <div className="space-y-2">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI study assistant • Grades 6–12</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F]">
          Step-by-Step AI Question Solver
        </h1>
        <p className="text-sm sm:text-base text-[#6E6E73] max-w-2xl leading-relaxed">
          Enter a question to receive either a matching curated solution or an AI-generated explanation. AI responses can be incomplete or incorrect; check facts, calculations, and curriculum alignment against your course materials or teacher.
        </p>
      </div>

      {/* Primary Question Submission Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-5">
        <form onSubmit={handleSolve} className="space-y-4">
          {/* 1. Large, Prominent Question Input Box */}
          <div>
            <label htmlFor="solver-question" className="block text-xs font-semibold text-[#1D1D1F] mb-2">
              Ask any NEB question or paste a problem:
            </label>
            <textarea
              id="solver-question"
              rows={5}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="e.g. State Kepler's laws of planetary motion and derive an expression for the orbital velocity of a satellite revolving around the earth in a circular orbit."
              className="w-full text-sm sm:text-base p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 focus:border-[#0071E3] text-[#1D1D1F] placeholder:text-[#86868B] transition-all leading-relaxed"
              required
            />
          </div>

          {/* 2. Collapsible Optional Context Accordion */}
          <div className="border-t border-[#E5E5EA] pt-3">
            <button
              type="button"
              aria-expanded={showOptionalContext}
              aria-controls="solver-optional-context"
              onClick={() => setShowOptionalContext(!showOptionalContext)}
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#0071E3] hover:underline transition-all"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showOptionalContext ? 'rotate-180' : ''
                }`}
              />
              <span>
                {showOptionalContext
                  ? 'Hide optional context'
                  : 'Add context: Grade, Subject, Stream (Optional)'}
              </span>
            </button>

            {showOptionalContext && (
              <div id="solver-optional-context" className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs pt-3 animate-in fade-in slide-in-from-top-1 duration-150">
                <div>
                  <label htmlFor="solver-grade" className="block text-[#6E6E73] font-medium mb-1.5">Grade Level</label>
                  <select
                    id="solver-grade"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl px-3.5 py-2 font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                  >
                    <option value="12">Class 12 (NEB)</option>
                    <option value="11">Class 11 (NEB)</option>
                    <option value="10">Class 10 (SEE)</option>
                    <option value="9">Class 9</option>
                    <option value="8">Class 8 (BLE)</option>
                    <option value="7">Class 7</option>
                    <option value="6">Class 6</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="solver-subject" className="block text-[#6E6E73] font-medium mb-1.5">Subject</label>
                  <select
                    id="solver-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl px-3.5 py-2 font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                  >
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Biology">Biology</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Principles of Accounting">Principles of Accounting</option>
                    <option value="Economics">Economics</option>
                    <option value="Business Studies">Business Studies</option>
                    <option value="Science & Technology">Science & Technology (SEE)</option>
                    <option value="Compulsory English">Compulsory English</option>
                    <option value="Compulsory Nepali">Compulsory Nepali</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="solver-stream" className="block text-[#6E6E73] font-medium mb-1.5">Stream</label>
                  <select
                    id="solver-stream"
                    value={stream}
                    onChange={(e) => setStream(e.target.value)}
                    className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl px-3.5 py-2 font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                  >
                    <option value="Science">Science Stream</option>
                    <option value="Management">Management Stream</option>
                    <option value="General">General / Compulsory</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Quick Preset Questions */}
          <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
            <span className="font-medium text-[#86868B] text-[11px]">Example prompts:</span>
            {exampleQuestions.map((example) => (
              <button
                type="button"
                key={example.question}
                onClick={() => {
                  setQuestionText(example.question);
                  setGrade(example.grade);
                  setSubject(example.subject);
                  setStream(example.stream);
                }}
                className="inline-flex min-h-11 items-center rounded-full bg-[#F5F5F7] px-3 py-1 text-left text-[11px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#E5E5EA]"
              >
                {example.question}
              </button>
            ))}
          </div>

          {/* Actions Bar with Primary CTA Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E5E5EA]">
            <span className="text-[11px] text-[#86868B]">
              Check AI-generated working before relying on it.
            </span>

            <button
              type="submit"
              disabled={loading || !questionText.trim()}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold shadow-apple-sm transition-all disabled:opacity-40"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Solving Step-by-Step...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Solve Question</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Honest Configuration Missing Message Banner */}
      {isConfigError && errorMessage && (
        <div role="alert" className="bg-amber-50/80 rounded-3xl p-6 sm:p-8 border border-amber-200 text-amber-900 space-y-4 shadow-apple-sm">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-bold text-sm sm:text-base text-amber-950">
                AI Solver Unavailable
              </h3>
              <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                {errorMessage}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 border border-amber-200/60 space-y-2">
            <span className="text-xs font-bold text-amber-950 block">
              Published learning materials are still available:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link href="/solutions" className="min-h-11 inline-flex items-center rounded-full bg-amber-100/80 px-4 text-xs font-semibold text-amber-950 hover:bg-amber-200">
                Open question bank
              </Link>
              <Link href="/important-questions" className="min-h-11 inline-flex items-center rounded-full bg-amber-100/80 px-4 text-xs font-semibold text-amber-950 hover:bg-amber-200">
                Browse important questions
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* General Error Banner */}
      {!isConfigError && errorMessage && (
        <div role="alert" className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Structured Solution Output */}
      {solution && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-6">
          {/* Header Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-4">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] tracking-wide">
                {solution.subject} • Class {solution.grade}
              </span>
              <span className="text-xs text-[#86868B] font-medium">
                Topic: {solution.identifiedTopic}
              </span>
            </div>

            <div className="flex items-center space-x-2 text-xs">
              <span className="bg-[#F5F5F7] text-[#6E6E73] border border-[#E5E5EA] font-medium px-2.5 py-0.5 rounded-full text-[11px]">
                {solution.isAiAssisted ? 'AI-generated solution' : 'Curated solution'}
              </span>
              <button
                type="button"
                ref={reportTriggerRef}
                onClick={() => {
                  setReportError(null);
                  setReportSuccess(false);
                  setReportModalOpen(true);
                }}
                className="text-[#86868B] hover:text-[#FF3B30] text-xs transition-colors"
              >
                Save discrepancy note
              </button>
            </div>
          </div>

          {solution.isAiAssisted && (
            <p role="note" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950">
              AI-generated explanation; not independently verified. Check facts, calculations, and curriculum alignment against your course materials or teacher.
            </p>
          )}

          {/* Governing Concept / Law */}
          <div className="p-5 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] space-y-1.5">
            <span className="text-[10px] font-semibold text-[#86868B] uppercase tracking-wider block">
              Governing Physical Law / Curriculum Principle:
            </span>
            <div className="text-sm font-semibold text-[#1D1D1F]">
              <MathRenderer content={solution.conceptOrLaw} />
            </div>
          </div>

          {/* Given Data and Target */}
          {solution.givenData && solution.givenData.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#F5F5F7] p-5 rounded-2xl border border-[#E5E5EA]">
                <span className="font-semibold text-[#86868B] uppercase text-[10px] block mb-2">
                  Given Information:
                </span>
                <ul className="space-y-1.5 text-[#1D1D1F]">
                  {solution.givenData.map((item, idx) => (
                    <li key={idx}>• <MathRenderer content={item} /></li>
                  ))}
                </ul>
              </div>

              {solution.relevantFormula && (
                <div className="bg-[#F5F5F7] p-5 rounded-2xl border border-[#E5E5EA]">
                  <span className="font-semibold text-[#86868B] uppercase text-[10px] block mb-2">
                    Relevant Formula Applied:
                  </span>
                  <div className="text-[#0071E3] font-mono text-xs pt-1">
                    <MathRenderer content={`$$${solution.relevantFormula}$$`} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step-by-Step Working */}
          <div className="space-y-3.5 bg-[#F5F5F7]/60 p-6 rounded-2xl border border-[#E5E5EA] text-sm text-[#1D1D1F]">
            <span className="font-semibold text-[#1D1D1F] block text-xs uppercase tracking-wider">
              Step-by-Step Mathematical & Conceptual Progression:
            </span>
            {solution.stepByStepWorking.map((step, idx) => (
              <div key={idx} className="leading-relaxed">
                <MathRenderer content={step} />
              </div>
            ))}
          </div>

          {/* Final Result Card */}
          <div className="p-5 rounded-2xl bg-[#34C759]/10 border-2 border-[#34C759]/30 text-xs sm:text-sm space-y-1.5">
            <span className="text-[10px] font-bold text-[#248A3D] uppercase tracking-wider block">
              Final Answer with Units:
            </span>
            <div className="font-bold text-[#1D1D1F] text-base">
              <MathRenderer content={solution.finalAnswer} />
            </div>
            {solution.unit && solution.unit !== 'N/A' && (
              <span className="text-xs text-[#248A3D] font-medium block">
                Standard SI Units: {solution.unit}
              </span>
            )}
          </div>

          {/* Exam Note & Disclaimer */}
          <div className="space-y-1.5 text-xs text-[#6E6E73] pt-3 border-t border-[#E5E5EA]">
            <p>
              💡 <strong className="text-[#1D1D1F]">Study note:</strong> {solution.explanationNote}
            </p>
            {!solution.isAiAssisted && (
              <p className="text-[11px] text-[#86868B] italic">
                {solution.disclaimer}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Discrepancy Reporting Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md">
          <div ref={reportDialogRef} role="dialog" aria-modal="true" aria-labelledby="solver-report-title" className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#E5E5EA] space-y-4">
            <h4 id="solver-report-title" className="text-base font-bold text-[#1D1D1F]">
              Save a discrepancy note
            </h4>
            <p className="text-xs text-[#6E6E73] leading-relaxed">
              Notes are saved only in this browser and are not sent to NEB Notes Nepal.
            </p>
            {reportSuccess ? (
              <div role="status" className="space-y-4">
                <p className="p-4 bg-[#34C759]/10 text-[#248A3D] rounded-2xl text-xs font-semibold border border-[#34C759]/20">
                  Note saved on this device. It has not been sent to an academic moderator.
                </p>
                <div className="flex items-center justify-between gap-3">
                  <Link href="/contact" className="text-xs font-semibold text-[#0071E3] hover:underline">
                    Open Contact & Feedback
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setReportModalOpen(false);
                      setReportSuccess(false);
                      setReportNote('');
                    }}
                    className="min-h-11 rounded-full bg-[#0071E3] px-4 text-xs font-semibold text-white hover:bg-[#0077ED]"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReport} className="space-y-3">
                <label htmlFor="solver-report-note" className="block text-xs font-semibold text-[#1D1D1F]">
                  What seems incorrect or missing?
                </label>
                <textarea
                  id="solver-report-note"
                  rows={4}
                  value={reportNote}
                  onChange={(e) => setReportNote(e.target.value)}
                  placeholder="Explain what is incorrect, missing, or requires revised CDC notation..."
                  className="w-full text-xs p-3.5 rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7] text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 focus:border-[#0071E3]"
                  required
                />
                {reportError && <p role="alert" className="text-xs text-rose-700">{reportError}</p>}
                <div className="flex justify-end space-x-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setReportModalOpen(false);
                      setReportError(null);
                    }}
                    className="px-4 py-2 text-xs font-medium text-[#6E6E73] hover:bg-[#F5F5F7] rounded-full transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-11 px-5 text-xs font-semibold bg-[#0071E3] text-white rounded-full hover:bg-[#0077ED] transition-colors"
                  >
                    Save Note on This Device
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AiSolverPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-16 text-center text-xs text-gray-400">Loading AI Question Solver...</div>}>
      <AiSolverContent />
    </Suspense>
  );
}
