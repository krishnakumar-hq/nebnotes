'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FlashcardDeck } from '../../components/FlashcardDeck';
import { QuizPlayer } from '../../components/QuizPlayer';
import { MathRenderer } from '../../components/MathRenderer';
import { dataStore } from '../../lib/dataStore';
import {
  Sparkles,
  BookOpen,
  HelpCircle,
  Award,
  CheckCircle2,
  Clock,
  Printer,
  FileText,
} from 'lucide-react';

export const runtime = 'edge';

export default function StudyToolsPage() {
  const [activeTool, setActiveTool] = useState<'flashcards' | 'quiz' | 'formula_sheet' | 'checklist'>('flashcards');
  const [selectedSubject, setSelectedSubject] = useState<string>('g12-sci-physics');

  const allSubjects = dataStore.getSubjects();
  const flashcards = dataStore.getFlashcards(selectedSubject);
  const questions = dataStore.getQuestions({ subjectId: selectedSubject });
  const subjectObj = dataStore.getSubjectById(selectedSubject);
  const subjectNotes = dataStore.getAllNotes().filter((n) => n.subjectId === selectedSubject);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={[{ label: 'Study Tools & Active Recall' }]} />

      <div className="border-b border-cream-200 pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          Interactive Study Tools
        </h1>
        <p className="text-sm text-nepal-slate mt-1">
          Active recall flashcards, timed practice quizzes, printable formula sheets, and chapter checklists.
        </p>
      </div>

      {/* Tool Navigation Tabs & Subject Picker */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-cream-200 shadow-soft flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTool('flashcards')}
            className={`px-4 py-2 rounded-xl font-bold transition-all ${
              activeTool === 'flashcards'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            Flashcards ({flashcards.length})
          </button>

          <button
            onClick={() => setActiveTool('quiz')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTool === 'quiz'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Practice Quiz</span>
          </button>

          <button
            onClick={() => setActiveTool('formula_sheet')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTool === 'formula_sheet'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Formula Sheet</span>
          </button>

          <button
            onClick={() => setActiveTool('checklist')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTool === 'checklist'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Revision Checklist</span>
          </button>
        </div>

        {/* Subject Picker */}
        <div className="flex items-center space-x-2">
          <span className="text-gray-400 font-semibold text-[11px]">Subject:</span>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 font-bold text-nepal-navy focus:outline-none"
          >
            {allSubjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} (Class {s.grade})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ACTIVE TOOL VIEW 1: FLASHCARDS */}
      {activeTool === 'flashcards' && (
        <div className="space-y-4">
          <FlashcardDeck cards={flashcards} />
        </div>
      )}

      {/* ACTIVE TOOL VIEW 2: QUIZ */}
      {activeTool === 'quiz' && (
        <div className="space-y-4">
          <QuizPlayer
            questions={questions}
            quizTitle={`${subjectObj?.name || 'Subject'} Unit Quiz`}
          />
        </div>
      )}

      {/* ACTIVE TOOL VIEW 3: FORMULA CHEAT SHEET */}
      {activeTool === 'formula_sheet' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-6">
          <div className="flex items-center justify-between border-b border-cream-200 pb-4">
            <div>
              <h3 className="text-xl font-bold text-nepal-navy">
                {subjectObj?.name} Formula & Rule Sheet
              </h3>
              <p className="text-xs text-gray-500">
                Official CDC definitions, derivations, and algebraic constants
              </p>
            </div>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl border border-cream-300 bg-cream-50 hover:bg-cream-100 text-nepal-navy text-xs font-semibold"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Sheet</span>
            </button>
          </div>

          <div className="space-y-4">
            {subjectNotes.flatMap((n) => n.formulas).length === 0 ? (
              <p className="text-xs text-gray-500 italic">No formula sheet records found for this subject.</p>
            ) : (
              subjectNotes.flatMap((n) => n.formulas).map((f, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-cream-50/70 border border-cream-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-nepal-navy">
                      {f.name}
                    </span>
                    <p className="text-xs text-nepal-slate">
                      <MathRenderer content={f.explanation} />
                    </p>
                    {f.units && (
                      <span className="text-[10px] text-gray-400 font-semibold block">
                        Units: {f.units}
                      </span>
                    )}
                  </div>
                  <div className="bg-white px-5 py-3 rounded-xl border border-cream-300 text-center shrink-0 font-mono text-sm">
                    <MathRenderer content={`$$${f.latex}$$`} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ACTIVE TOOL VIEW 4: REVISION CHECKLIST */}
      {activeTool === 'checklist' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-6">
          <div className="border-b border-cream-200 pb-3">
            <h3 className="text-xl font-bold text-nepal-navy">
              Board Exam Readiness Checklist • {subjectObj?.name}
            </h3>
            <p className="text-xs text-gray-500">
              Confirm your understanding of essential learning objectives before the exam
            </p>
          </div>

          <div className="space-y-3 text-xs">
            {[
              'Derived key theorems and verified boundary conditions with intermediate steps.',
              'Memorized standard SI units, dimensions, and numerical constants (e.g. G, g, pi).',
              'Practiced at least 2 numerical problems from each prescribed chapter unit.',
              'Reviewed common examiner traps and mistakes highlighted in the notes.',
              'Attempted at least one timed 3-hour model examination question set without consulting notes.',
              'Verified company accounts journal entries format compliant with Nepal Accounting Standards (NAS).',
            ].map((item, idx) => (
              <label
                key={idx}
                className="flex items-start space-x-3 p-3.5 rounded-xl border border-cream-200 hover:bg-cream-50 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-nepal-teal focus:ring-nepal-teal mt-0.5"
                />
                <span className="text-nepal-slate font-medium leading-relaxed">
                  {item}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
