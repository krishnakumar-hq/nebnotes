'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { solveQuestionWithAi, StructuredSolution } from '../../lib/aiSolver';
import { dataStore } from '../../lib/dataStore';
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
} from 'lucide-react';

export const runtime = 'edge';

function AiSolverContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [questionText, setQuestionText] = useState(initialQuery);
  const [grade, setGrade] = useState('12');
  const [subject, setSubject] = useState('Physics');
  const [stream, setStream] = useState('Science');
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState<StructuredSolution | null>(null);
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

    try {
      const res = await solveQuestionWithAi({
        question: questionText,
        grade,
        subject,
        stream,
      });
      setSolution(res);
    } catch (err) {
      console.error('Solver error:', err);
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
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-nepal-teal-soft text-nepal-teal text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Intelligent Curriculum Assistant • Grades 6–12</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-nepal-navy">
          Step-by-Step AI Question Solver
        </h1>
        <p className="text-xs sm:text-sm text-nepal-slate leading-relaxed">
          Type or paste your question, homework problem, or derivation below. The solver formats responses specifically for NEB and SEE grading requirements.
        </p>
      </div>

      {/* Question Submission Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-card space-y-4">
        <form onSubmit={handleSolve} className="space-y-4">
          {/* Target Parameters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-gray-500 font-bold mb-1">Grade Level</label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2 font-medium text-nepal-navy focus:outline-none"
              >
                <option value="12">Class 12</option>
                <option value="11">Class 11</option>
                <option value="10">Class 10 (SEE)</option>
                <option value="9">Class 9</option>
                <option value="8">Class 8 (BLE)</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-500 font-bold mb-1">Subject</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2 font-medium text-nepal-navy focus:outline-none"
              >
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Biology">Biology</option>
                <option value="Principles of Accounting">Principles of Accounting</option>
                <option value="Economics">Economics</option>
                <option value="Science & Technology">Science & Technology (SEE)</option>
                <option value="English">Compulsory English</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-500 font-bold mb-1">Stream / Track</label>
              <select
                value={stream}
                onChange={(e) => setStream(e.target.value)}
                className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2 font-medium text-nepal-navy focus:outline-none"
              >
                <option value="Science">Science</option>
                <option value="Management">Management</option>
                <option value="General">General (SEE / Basic)</option>
              </select>
            </div>
          </div>

          {/* Text Area */}
          <div>
            <label className="block text-gray-500 font-bold text-xs mb-1">
              Question Statement or Numerical Problem
            </label>
            <textarea
              rows={4}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="e.g. A solid cylinder of mass 4 kg and radius 10 cm rolls without slipping down a 30° incline. Calculate its linear acceleration."
              className="w-full text-xs sm:text-sm p-4 rounded-2xl bg-cream-50 border border-cream-300 focus:outline-none focus:border-nepal-teal leading-relaxed text-nepal-navy"
              required
            />
          </div>

          {/* Quick Preset Questions */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
            <span className="font-semibold text-[11px]">Try example:</span>
            {[
              'Rolling cylinder acceleration on incline',
              'Forfeiture of shares and capital reserve',
              'Acceleration due to gravity on Jupiter',
              'Semi-annual compound interest',
            ].map((preset) => (
              <button
                type="button"
                key={preset}
                onClick={() => setQuestionText(preset)}
                className="px-2.5 py-1 rounded-full bg-cream-100 hover:bg-nepal-teal-soft hover:text-nepal-teal text-[11px] font-medium transition-colors"
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center space-x-1.5 text-xs text-gray-500 cursor-pointer hover:text-nepal-navy">
              <Upload className="w-4 h-4 text-nepal-teal" />
              <span>Attach question photo/PDF (OCR preview)</span>
              <input
                type="file"
                className="hidden"
                accept="image/*,application/pdf"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    setQuestionText(
                      (prev) =>
                        prev ||
                        `Extracted from ${e.target.files?.[0].name}: A flywheel of mass 50 kg rotating at 600 rpm...`
                    );
                  }
                }}
              />
            </label>

            <button
              type="submit"
              disabled={loading || !questionText.trim()}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-nepal-teal to-emerald-600 hover:from-nepal-teal-dark hover:to-emerald-700 text-white text-xs font-bold shadow-card transition-all disabled:opacity-50"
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

      {/* Structured Solution Output */}
      {solution && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-elevated space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-200">
          {/* Header Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
                {solution.subject} • Class {solution.grade}
              </span>
              <span className="text-xs text-gray-400 font-medium">
                Topic: {solution.identifiedTopic}
              </span>
            </div>

            <div className="flex items-center space-x-2 text-xs">
              <span className="bg-amber-100 text-amber-800 font-semibold px-2 py-0.5 rounded-full text-[10px]">
                AI-Assisted Solution
              </span>
              <button
                onClick={() => setReportModalOpen(true)}
                className="text-gray-400 hover:text-rose-600 underline"
              >
                Report Discrepancy
              </button>
            </div>
          </div>

          {/* Governing Concept / Law */}
          <div className="p-4 rounded-2xl bg-cream-50/70 border border-cream-200 space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              Governing Physical Law / Curriculum Principle:
            </span>
            <div className="text-xs sm:text-sm font-semibold text-nepal-navy">
              <MathRenderer content={solution.conceptOrLaw} />
            </div>
          </div>

          {/* Given Data and Target */}
          {solution.givenData && solution.givenData.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-cream-50 p-4 rounded-2xl border border-cream-200">
                <span className="font-bold text-gray-400 uppercase text-[10px] block mb-1">
                  Given Information:
                </span>
                <ul className="space-y-1 text-nepal-slate">
                  {solution.givenData.map((item, idx) => (
                    <li key={idx}>• <MathRenderer content={item} /></li>
                  ))}
                </ul>
              </div>

              {solution.relevantFormula && (
                <div className="bg-cream-50 p-4 rounded-2xl border border-cream-200">
                  <span className="font-bold text-gray-400 uppercase text-[10px] block mb-1">
                    Relevant Formula Applied:
                  </span>
                  <div className="text-nepal-teal font-mono text-xs pt-1">
                    <MathRenderer content={`$$${solution.relevantFormula}$$`} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step-by-Step Working */}
          <div className="space-y-3 bg-cream-50/40 p-5 rounded-2xl border border-cream-200 text-xs sm:text-sm text-nepal-slate">
            <span className="font-bold text-nepal-navy block text-xs uppercase tracking-wider">
              Step-by-Step Mathematical & Conceptual Progression:
            </span>
            {solution.stepByStepWorking.map((step, idx) => (
              <div key={idx} className="leading-relaxed">
                <MathRenderer content={step} />
              </div>
            ))}
          </div>

          {/* Final Result Card */}
          <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-xs sm:text-sm space-y-1">
            <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
              Final Answer with Units:
            </span>
            <div className="font-bold text-emerald-950 text-sm">
              <MathRenderer content={solution.finalAnswer} />
            </div>
            {solution.unit && solution.unit !== 'N/A' && (
              <span className="text-[11px] text-emerald-800 font-semibold block">
                Standard SI Units: {solution.unit}
              </span>
            )}
          </div>

          {/* Exam Note & Disclaimer */}
          <div className="space-y-1 text-xs text-gray-500 pt-2 border-t border-cream-100">
            <p>
              💡 <strong>Board Marking Recommendation:</strong> {solution.explanationNote}
            </p>
            <p className="text-[10px] text-gray-400 italic">
              {solution.disclaimer}
            </p>
          </div>
        </div>
      )}

      {/* Discrepancy Reporting Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-elevated border border-cream-200 space-y-4">
            <h4 className="text-sm font-bold text-nepal-navy">
              Report Inaccuracy in AI Solution
            </h4>
            <p className="text-xs text-gray-500">
              Help our academic committee verify and improve this solution for Nepal students.
            </p>
            {reportSuccess ? (
              <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold text-center">
                Report logged for academic moderator review!
              </div>
            ) : (
              <form onSubmit={handleReport} className="space-y-3">
                <textarea
                  rows={4}
                  value={reportNote}
                  onChange={(e) => setReportNote(e.target.value)}
                  placeholder="Explain what is incorrect, missing, or requires revised CDC notation..."
                  className="w-full text-xs p-3 rounded-xl border border-cream-300 focus:outline-none focus:border-nepal-teal"
                  required
                />
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setReportModalOpen(false)}
                    className="px-3 py-1.5 text-xs text-nepal-slate hover:bg-cream-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 text-xs font-semibold bg-nepal-teal text-white rounded-lg hover:bg-nepal-teal-dark"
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
