'use client';

import React, { useState, useEffect, Suspense } from 'react';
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

export const runtime = 'edge';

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

  useEffect(() => {
    if (initialQuery) {
      handleSolve();
    }
  }, [initialQuery]);

  const handleSolve = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!questionText.trim()) return;

    setLoading(true);
    setSolution(null);
    setErrorMessage(null);
    setIsConfigError(false);

    try {
      const res = await solveQuestionWithAi({
        question: questionText.trim(),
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
        e?.message?.includes('CONFIG_MISSING') ||
        e?.message?.includes('GEMINI_API_KEY')
      ) {
        setIsConfigError(true);
        setErrorMessage(
          'AI Solver configuration: GEMINI_API_KEY is not configured on this environment. To enable real-time AI solutions, add GEMINI_API_KEY to your environment variables or Cloudflare Pages settings.'
        );
      } else {
        setErrorMessage(e?.message || 'Could not solve question. Please verify your query and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportNote.trim() || !solution) return;
    dataStore.submitErrorReport({
      resourceId: `ai-solve-${Date.now()}`,
      resourceType: 'ai_solution',
      description: `Report for question: "${questionText.slice(0, 80)}": ${reportNote}`,
    });
    setReportSuccess(true);
    setTimeout(() => {
      setReportModalOpen(false);
      setReportSuccess(false);
      setReportNote('');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'AI Curriculum Question Solver' }]} />

      <div className="space-y-2">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Intelligent Curriculum Assistant • Grades 6–12</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F]">
          Step-by-Step AI Question Solver
        </h1>
        <p className="text-sm sm:text-base text-[#6E6E73] max-w-2xl leading-relaxed">
          Type or paste any NEB or SEE question below. The solver constructs verified, step-by-step solutions specifically formatted for board examination marking schemes.
        </p>
      </div>

      {/* Primary Question Submission Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-5">
        <form onSubmit={handleSolve} className="space-y-4">
          {/* 1. Large, Prominent Question Input Box */}
          <div>
            <label className="block text-xs font-semibold text-[#1D1D1F] mb-2">
              Ask any NEB question or paste a problem:
            </label>
            <textarea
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
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs pt-3 animate-in fade-in slide-in-from-top-1 duration-150">
                <div>
                  <label className="block text-[#6E6E73] font-medium mb-1.5">Grade Level</label>
                  <select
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
                  <label className="block text-[#6E6E73] font-medium mb-1.5">Subject</label>
                  <select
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
                  <label className="block text-[#6E6E73] font-medium mb-1.5">Stream</label>
                  <select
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
            <span className="font-medium text-[#86868B] text-[11px]">Curated examples:</span>
            {[
              'Explain Kepler\'s laws of planetary motion',
              'Forfeiture of shares and capital reserve',
              'Calculate acceleration due to gravity on Jupiter',
              'Derive kinetic gas equation PV = 1/3 m N c^2',
            ].map((preset) => (
              <button
                type="button"
                key={preset}
                onClick={() => setQuestionText(preset)}
                className="px-3 py-1 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA] text-[11px] font-medium transition-colors"
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Actions Bar with Primary CTA Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E5E5EA]">
            <span className="text-[11px] text-[#86868B]">
              Formatted for NEB Specification Grid & Numerical Mark Schemes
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
        <div className="bg-amber-50/80 rounded-3xl p-6 sm:p-8 border border-amber-200 text-amber-900 space-y-4 shadow-apple-sm">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-bold text-sm sm:text-base text-amber-950">
                AI Solver Configuration
              </h3>
              <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                {errorMessage}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 border border-amber-200/60 space-y-2">
            <span className="text-xs font-bold text-amber-950 block">
              Try questions from our verified syllabus database (solves instantly):
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                'Explain Kepler\'s laws of planetary motion',
                'Calculate acceleration due to gravity on Jupiter',
                'Derive kinetic gas equation PV = 1/3 m N c^2',
                'Forfeiture of shares and capital reserve',
              ].map((ex) => (
                <button
                  type="button"
                  key={ex}
                  onClick={() => {
                    setQuestionText(ex);
                    setIsConfigError(false);
                    setErrorMessage(null);
                  }}
                  className="px-3 py-1.5 rounded-full bg-amber-100/80 hover:bg-amber-200 text-amber-900 text-xs font-medium transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* General Error Banner */}
      {!isConfigError && errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2">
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
                AI-Assisted Solution
              </span>
              <button
                onClick={() => setReportModalOpen(true)}
                className="text-[#86868B] hover:text-[#FF3B30] text-xs transition-colors"
              >
                Report Discrepancy
              </button>
            </div>
          </div>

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
              💡 <strong className="text-[#1D1D1F]">Board Marking Recommendation:</strong> {solution.explanationNote}
            </p>
            <p className="text-[11px] text-[#86868B] italic">
              {solution.disclaimer}
            </p>
          </div>
        </div>
      )}

      {/* Discrepancy Reporting Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#E5E5EA] space-y-4">
            <h4 className="text-base font-bold text-[#1D1D1F]">
              Report Inaccuracy in AI Solution
            </h4>
            <p className="text-xs text-[#6E6E73] leading-relaxed">
              Help our academic committee verify and improve this solution for Nepal students.
            </p>
            {reportSuccess ? (
              <div className="p-4 bg-[#34C759]/10 text-[#248A3D] rounded-2xl text-xs font-semibold text-center border border-[#34C759]/20">
                Report logged for academic moderator review!
              </div>
            ) : (
              <form onSubmit={handleReport} className="space-y-3">
                <textarea
                  rows={4}
                  value={reportNote}
                  onChange={(e) => setReportNote(e.target.value)}
                  placeholder="Explain what is incorrect, missing, or requires revised CDC notation..."
                  className="w-full text-xs p-3.5 rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7] text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 focus:border-[#0071E3]"
                  required
                />
                <div className="flex justify-end space-x-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setReportModalOpen(false)}
                    className="px-4 py-2 text-xs font-medium text-[#6E6E73] hover:bg-[#F5F5F7] rounded-full transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold bg-[#0071E3] text-white rounded-full hover:bg-[#0077ED] transition-colors"
                  >
                    Submit Report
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
