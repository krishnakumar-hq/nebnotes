'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../../../components/Breadcrumb';
import { MathRenderer } from '../../../../../components/MathRenderer';
import { ProvenanceCard } from '../../../../../components/ProvenanceCard';
import { PdfDownloadButton } from '../../../../../components/PdfDownloadButton';
import { BookmarkButton } from '../../../../../components/BookmarkButton';
import { ChapterProgressTracker } from '../../../../../components/ChapterProgressTracker';
import { QuizPlayer } from '../../../../../components/QuizPlayer';
import { FlashcardDeck } from '../../../../../components/FlashcardDeck';
import { dataStore } from '../../../../../lib/dataStore';
import {
  BookOpen,
  HelpCircle,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  FileText,
  Clock,
  ArrowRight,
} from 'lucide-react';

export default function ChapterNotesReaderPage() {
  const params = useParams();
  const subjectId = params?.subjectId as string;
  const chapterId = params?.chapterId as string;

  const subject = dataStore.getSubjectById(subjectId);
  const chapter = dataStore.getChapterById(chapterId);
  const note = dataStore.getChapterNote(chapterId);
  const questions = dataStore.getQuestions({ chapterId });
  const flashcards = dataStore.getFlashcards(subjectId, chapterId);

  const [activeTab, setActiveTab] = useState<'notes' | 'quiz' | 'flashcards'>('notes');

  if (!chapter || !subject) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-nepal-navy">Chapter not found.</h2>
        <Link href="/subjects" className="text-nepal-teal text-xs mt-2 inline-block underline">
          Return to Subjects
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: `Grade ${subject.grade}`, href: `/grades/${subject.grade}` },
          { label: subject.name, href: `/subjects/${subject.id}` },
          { label: `Ch ${chapter.number}: ${chapter.title}` },
        ]}
      />

      {/* Chapter Reader Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
              Unit {chapter.number} • Class {subject.grade}
            </span>
            <span className="text-xs text-gray-400 font-medium">
              {subject.name} ({subject.code})
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <BookmarkButton
              resourceId={note?.id || chapter.id}
              resourceType="notes"
              title={`${subject.name} - Ch ${chapter.number}: ${chapter.title}`}
              subjectId={subject.id}
              chapterId={chapter.id}
            />
            <ChapterProgressTracker
              chapterId={chapter.id}
              subjectId={subject.id}
            />
            {note && (
              <PdfDownloadButton
                type="note"
                note={note}
                subject={subject}
                chapter={chapter}
              />
            )}
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-nepal-navy">
            {chapter.title}
          </h1>
          <p className="text-sm font-semibold text-gray-500 mt-1">
            {chapter.nepaliTitle}
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="pt-2 border-t border-cream-200 flex items-center space-x-2 text-xs">
          <button
            onClick={() => setActiveTab('notes')}
            className={`px-4 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'notes'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            Chapter Notes & Examples
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'quiz'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Practice Quiz ({questions.filter((q) => q.type === 'mcq').length})</span>
          </button>
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'flashcards'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Active Recall Flashcards ({flashcards.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: CHAPTER NOTES CONTENT */}
      {activeTab === 'notes' && note && (
        <div className="space-y-8">
          {/* Summary Box */}
          <div className="bg-gradient-to-r from-nepal-teal/10 via-emerald-50/60 to-white rounded-3xl p-6 border border-nepal-teal/30 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-nepal-teal">
              Chapter Summary & Objectives
            </span>
            <p className="text-xs sm:text-sm text-nepal-navy leading-relaxed font-medium">
              {note.summary}
            </p>
          </div>

          {/* Introduction */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-3">
            <h2 className="text-lg font-bold text-nepal-navy">
              Introduction & Conceptual Orientation
            </h2>
            <div className="text-xs sm:text-sm text-nepal-slate leading-relaxed">
              <MathRenderer content={note.introduction} />
            </div>
          </div>

          {/* Main Theoretical Sections */}
          {note.sections.map((sec, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4"
            >
              <h2 className="text-lg font-bold text-nepal-navy border-b border-cream-100 pb-2">
                {sec.heading}
              </h2>

              <div className="text-xs sm:text-sm text-nepal-slate leading-relaxed space-y-3">
                <MathRenderer content={sec.content} />
              </div>

              {sec.callout && (
                <div className="p-4 rounded-2xl bg-cream-50 border-l-4 border-nepal-teal text-xs space-y-1">
                  <span className="font-bold text-nepal-teal block">
                    {sec.callout.title}
                  </span>
                  <div className="text-nepal-slate">
                    <MathRenderer content={sec.callout.text} />
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Key Definitions & Terminology */}
          {note.definitions.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
              <h2 className="text-lg font-bold text-nepal-navy">
                Key Definitions & Official Terminology
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {note.definitions.map((def, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-cream-50/70 border border-cream-200 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-nepal-teal">
                        {def.term}
                      </span>
                      {def.nepaliTerm && (
                        <span className="text-[11px] text-gray-500 font-medium">
                          {def.nepaliTerm}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-nepal-slate leading-relaxed">
                      <MathRenderer content={def.definition} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Formulas & Mathematical Relations */}
          {note.formulas.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
              <h2 className="text-lg font-bold text-nepal-navy">
                Essential Formulas & Mathematical Steps
              </h2>
              <div className="space-y-3">
                {note.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-cream-50/70 border border-cream-200 flex flex-col md:flex-row md:items-center justify-between gap-3"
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
                          SI Units: {f.units}
                        </span>
                      )}
                    </div>
                    <div className="bg-white px-4 py-2.5 rounded-xl border border-cream-300 text-center shrink-0">
                      <MathRenderer content={`$$${f.latex}$$`} block={false} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step-by-Step Examples */}
          {note.stepByStepExamples.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-5">
              <h2 className="text-lg font-bold text-nepal-navy">
                Step-by-Step Solved Problem Examples
              </h2>
              {note.stepByStepExamples.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-cream-300 overflow-hidden bg-cream-50/30 space-y-4 p-5"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-nepal-teal text-white uppercase tracking-wider">
                      Model Example {idx + 1}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-nepal-navy">
                      <MathRenderer content={ex.problemStatement} />
                    </h3>
                  </div>

                  {/* Given & To Find */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-xl border border-cream-200">
                      <span className="font-bold text-gray-500 uppercase text-[10px] block mb-1">
                        Given Parameters:
                      </span>
                      <ul className="space-y-1 text-nepal-slate">
                        {ex.given.map((g, gIdx) => (
                          <li key={gIdx}>• <MathRenderer content={g} /></li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-cream-200">
                      <span className="font-bold text-gray-500 uppercase text-[10px] block mb-1">
                        Formulas Applied:
                      </span>
                      <p className="text-nepal-teal font-mono text-xs">
                        <MathRenderer content={`$$${ex.formulaUsed}$$`} />
                      </p>
                    </div>
                  </div>

                  {/* Solution Steps */}
                  <div className="space-y-2 text-xs text-nepal-slate bg-white p-4 rounded-xl border border-cream-200">
                    <span className="font-bold text-nepal-navy block text-xs">
                      Step-by-Step Working:
                    </span>
                    {ex.solutionSteps.map((step, sIdx) => (
                      <div key={sIdx} className="leading-relaxed">
                        <MathRenderer content={step} />
                      </div>
                    ))}
                  </div>

                  {/* Final Answer Banner */}
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-900 flex items-center justify-between">
                    <span>Final Answer: {ex.finalAnswer}</span>
                  </div>

                  {ex.tips && (
                    <p className="text-[11px] text-gray-500 italic">
                      💡 <strong>Exam Tip:</strong> {ex.tips}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Quick Revision Sheet */}
          {note.quickRevisionPoints.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-nepal-teal" />
                <h2 className="text-lg font-bold text-nepal-navy">
                  Quick Revision Sheet (High-Yield Takeaways)
                </h2>
              </div>
              <ul className="space-y-2 text-xs text-nepal-slate">
                {note.quickRevisionPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-nepal-teal mt-1.5 shrink-0" />
                    <span><MathRenderer content={pt} /></span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Common Mistakes to Avoid */}
          {note.commonMistakesToAvoid.length > 0 && (
            <div className="bg-rose-50/50 rounded-3xl p-6 sm:p-8 border border-rose-200 space-y-4">
              <div className="flex items-center space-x-2 text-rose-800">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                <h2 className="text-lg font-bold">
                  Common Exam Mistakes to Avoid
                </h2>
              </div>
              <div className="space-y-3">
                {note.commonMistakesToAvoid.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-4 rounded-2xl border border-rose-200 text-xs space-y-1.5"
                  >
                    <p className="text-rose-900 font-bold">
                      ❌ Mistake: {item.mistake}
                    </p>
                    <p className="text-emerald-800 font-semibold">
                      ✓ Correction: {item.correction}
                    </p>
                    <p className="text-gray-500 text-[11px] italic">
                      Why: {item.why}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Provenance Card (Attribution, Sources, License, Reviewer) */}
          <ProvenanceCard
            resourceId={note.id}
            resourceType="notes"
            title={note.title}
            status={note.status}
            version={note.version}
            author={note.author}
            verifiedBy={note.verifiedBy}
            lastUpdated={note.lastUpdated}
            sourceReferences={note.sourceReferences}
          />
        </div>
      )}

      {/* VIEW 1 FALLBACK: CHAPTER SYLLABUS OVERVIEW WHEN NOTE IS IN DRAFTING */}
      {activeTab === 'notes' && !note && (
        <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-soft text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-cream-100 flex items-center justify-center mx-auto text-nepal-teal">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-cream-100 text-nepal-slate uppercase tracking-wider">
              Unit {chapter.number} Curriculum Framework
            </span>
            <h2 className="text-xl font-bold text-nepal-navy mt-2">
              {chapter.title}
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              {chapter.nepaliTitle}
            </p>
          </div>
          <p className="text-xs sm:text-sm text-nepal-slate max-w-lg mx-auto leading-relaxed">
            {chapter.description}
          </p>

          <div className="bg-cream-50 p-5 rounded-2xl text-left max-w-lg mx-auto border border-cream-200 space-y-2.5">
            <span className="text-[11px] font-bold text-nepal-navy uppercase tracking-wider block">
              Curriculum Specification Topics:
            </span>
            <ul className="text-xs text-nepal-slate space-y-1.5 list-disc list-inside">
              {chapter.topics.map((t, idx) => (
                <li key={idx} className="leading-relaxed">{t}</li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/solutions?subjectId=${subject.id}`}
              className="px-4 py-2.5 rounded-2xl bg-nepal-teal hover:bg-nepal-teal-dark text-white text-xs font-bold shadow-soft transition-all"
            >
              Practice Chapter Solved Questions
            </Link>
            <Link
              href={`/subjects/${subject.id}`}
              className="px-4 py-2.5 rounded-2xl bg-cream-100 hover:bg-cream-200 text-nepal-navy text-xs font-semibold transition-all"
            >
              All {subject.name} Chapters
            </Link>
          </div>
        </div>
      )}

      {/* VIEW 2: QUIZ TAB */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          <QuizPlayer questions={questions} quizTitle={chapter.title} />
        </div>
      )}

      {/* VIEW 3: FLASHCARDS TAB */}
      {activeTab === 'flashcards' && (
        <div className="space-y-6">
          <FlashcardDeck cards={flashcards} />
        </div>
      )}
    </div>
  );
}
