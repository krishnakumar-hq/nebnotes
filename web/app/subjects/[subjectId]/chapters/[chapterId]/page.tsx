'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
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
  Filter,
  Search,
  ChevronDown,
  ChevronUp,
  Layers,
  BookCheck,
} from 'lucide-react';

function ChapterNotesReaderContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const subjectId = params?.subjectId as string;
  const chapterId = params?.chapterId as string;

  const subject = dataStore.getSubjectById(subjectId);
  const chapter = dataStore.getChapterById(chapterId);
  const note = dataStore.getChapterNote(chapterId);
  const allChapterQuestions = useMemo(() => dataStore.getQuestions({ chapterId }), [chapterId]);
  const exercises = useMemo(() => dataStore.getExercisesByChapter(chapterId), [chapterId]);
  const flashcards = useMemo(() => dataStore.getFlashcards(subjectId, chapterId), [subjectId, chapterId]);

  // Tab & Filters state
  const initialTab = (searchParams?.get('tab') as 'notes' | 'solutions' | 'quiz' | 'flashcards') || 'notes';
  const initialExercise = searchParams?.get('exercise') || 'all';
  const initialTopic = searchParams?.get('topic') || 'all';
  const initialType = searchParams?.get('type') || 'all';

  const [activeTab, setActiveTab] = useState<'notes' | 'solutions' | 'quiz' | 'flashcards'>(initialTab);
  const [selectedExercise, setSelectedExercise] = useState<string>(initialExercise);
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic);
  const [selectedType, setSelectedType] = useState<string>(initialType);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);

  // Update query params to keep state on refresh
  const updateUrlParams = (updates: { tab?: string; exercise?: string; topic?: string; type?: string }) => {
    const p = new URLSearchParams(searchParams?.toString() || '');
    Object.entries(updates).forEach(([k, v]) => {
      if (!v || v === 'all') {
        p.delete(k);
      } else {
        p.set(k, v);
      }
    });
    const queryString = p.toString();
    const newUrl = `/subjects/${subjectId}/chapters/${chapterId}${queryString ? `?${queryString}` : ''}`;
    window.history.replaceState(null, '', newUrl);
  };

  const handleTabChange = (tab: 'notes' | 'solutions' | 'quiz' | 'flashcards') => {
    setActiveTab(tab);
    updateUrlParams({ tab: tab === 'notes' ? undefined : tab });
  };

  const handleExerciseChange = (ex: string) => {
    setSelectedExercise(ex);
    updateUrlParams({ exercise: ex === 'all' ? undefined : ex });
  };

  const handleTopicChange = (top: string) => {
    setSelectedTopic(top);
    updateUrlParams({ topic: top === 'all' ? undefined : top });
  };

  const handleTypeChange = (t: string) => {
    setSelectedType(t);
    updateUrlParams({ type: t === 'all' ? undefined : t });
  };

  // Filter questions for the chapter
  const filteredQuestions = useMemo(() => {
    return dataStore.getQuestions({
      chapterId,
      exercise: selectedExercise !== 'all' ? selectedExercise : undefined,
      topic: selectedTopic !== 'all' ? selectedTopic : undefined,
      type: selectedType !== 'all' ? selectedType : undefined,
      searchQuery: searchQuery || undefined,
    });
  }, [chapterId, selectedExercise, selectedTopic, selectedType, searchQuery]);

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
      {/* Strict Hierarchy Breadcrumbs */}
      <Breadcrumb
        items={[
          { label: `Grade ${subject.grade}`, href: `/grades/${subject.grade}` },
          { label: subject.name, href: `/subjects/${subject.id}` },
          ...(chapter.unitTitle
            ? [
                { label: `Unit ${chapter.unitNumber}: ${chapter.unitTitle}` },
                {
                  label: `Lesson ${chapter.lessonNumber || chapter.number}: ${chapter.lessonTitle || chapter.title}`,
                  href: `/subjects/${subject.id}/chapters/${chapter.id}`,
                },
              ]
            : [
                {
                  label: `Ch ${chapter.number}: ${chapter.title}`,
                  href: `/subjects/${subject.id}/chapters/${chapter.id}`,
                },
              ]),
          ...(activeTab === 'solutions' && selectedExercise !== 'all'
            ? [
                {
                  label:
                    selectedExercise.startsWith('Ex') || /^\d/.test(selectedExercise)
                      ? `Exercise ${selectedExercise}`
                      : `Section: ${selectedExercise}`,
                },
              ]
            : []),
        ]}
      />

      {/* Chapter Reader Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
              {chapter.unitTitle
                ? `Unit ${chapter.unitNumber} • Lesson ${chapter.lessonNumber || chapter.number}`
                : `Unit ${chapter.number}`} • Class {subject.grade}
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
            <ChapterProgressTracker chapterId={chapter.id} subjectId={subject.id} />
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

        {/* View Switcher Tabs (Including Exercise Solutions) */}
        <div className="pt-2 border-t border-cream-200 flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => handleTabChange('notes')}
            className={`px-4 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'notes'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            Chapter Notes & Examples
          </button>

          <button
            onClick={() => handleTabChange('solutions')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'solutions'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <BookCheck className="w-3.5 h-3.5" />
            <span>Exercise Solutions ({allChapterQuestions.length})</span>
          </button>

          <button
            onClick={() => handleTabChange('quiz')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'quiz'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Practice Quiz ({allChapterQuestions.filter((q) => q.type === 'mcq').length})</span>
          </button>

          <button
            onClick={() => handleTabChange('flashcards')}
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
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
            <h2 className="text-lg font-bold text-nepal-navy">
              1. Pedagogical Overview & Context
            </h2>
            <div className="text-xs sm:text-sm text-nepal-slate leading-relaxed space-y-2">
              <MathRenderer content={note.introduction} />
            </div>
          </div>

          {/* Prescribed Curriculum Sections */}
          {note.sections.map((sec, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-3"
            >
              <h2 className="text-base sm:text-lg font-bold text-nepal-navy">
                {sec.heading}
              </h2>
              <div className="text-xs sm:text-sm text-nepal-slate leading-relaxed space-y-2">
                <MathRenderer content={sec.content} />
              </div>
            </div>
          ))}

          {/* Key Definitions & Terminology */}
          {note.definitions.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
              <h2 className="text-lg font-bold text-nepal-navy">
                Core Definitions & Theoretical Foundations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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

      {/* VIEW 1 FALLBACK: SYLLABUS OVERVIEW */}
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
            <button
              onClick={() => handleTabChange('solutions')}
              className="px-4 py-2.5 rounded-2xl bg-nepal-teal hover:bg-nepal-teal-dark text-white text-xs font-bold shadow-soft transition-all"
            >
              Practice Chapter Solved Questions ({allChapterQuestions.length})
            </button>
            <Link
              href={`/subjects/${subject.id}`}
              className="px-4 py-2.5 rounded-2xl bg-cream-100 hover:bg-cream-200 text-nepal-navy text-xs font-semibold transition-all"
            >
              All {subject.name} Chapters
            </Link>
          </div>
        </div>
      )}

      {/* VIEW 2: DEDICATED CHAPTER EXERCISE SOLUTIONS TAB */}
      {activeTab === 'solutions' && (
        <div className="space-y-6">
          {/* Chapter Exercise & Topic Filter Controls */}
          <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
              <div className="flex items-center space-x-2">
                <Layers className="w-4 h-4 text-nepal-teal" />
                <span className="text-xs font-bold text-nepal-navy uppercase tracking-wider">
                  Chapter {chapter.number} Exercises & Topics
                </span>
              </div>
              <span className="text-xs font-bold text-nepal-teal">
                {filteredQuestions.length} of {allChapterQuestions.length} Questions Displayed
              </span>
            </div>

            {/* Exercise Selector Buttons */}
            {exercises.length > 0 && (
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                  Select Exercise:
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleExerciseChange('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      selectedExercise === 'all'
                        ? 'bg-nepal-navy text-white shadow-soft'
                        : 'bg-cream-100 hover:bg-cream-200 text-nepal-navy'
                    }`}
                  >
                    All Exercises ({allChapterQuestions.length})
                  </button>
                  {exercises.map((ex) => (
                    <button
                      key={ex.exerciseNumber}
                      onClick={() => handleExerciseChange(ex.exerciseNumber)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        selectedExercise === ex.exerciseNumber
                          ? 'bg-nepal-teal text-white shadow-soft'
                          : 'bg-cream-100 hover:bg-cream-200 text-nepal-navy'
                      }`}
                    >
                      Exercise {ex.exerciseNumber} ({ex.count})
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Secondary Filters: Topic, Question Type, Contextual Search */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {/* Topic Filter */}
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
                  Topic Filter
                </label>
                <select
                  value={selectedTopic}
                  onChange={(e) => handleTopicChange(e.target.value)}
                  className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 text-xs font-medium text-nepal-navy focus:outline-none"
                >
                  <option value="all">All Topics ({chapter.topics.length})</option>
                  {chapter.topics.map((top, idx) => (
                    <option key={idx} value={top}>
                      {top}
                    </option>
                  ))}
                </select>
              </div>

              {/* Question Type Filter */}
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
                  Question Type
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => handleTypeChange(e.target.value)}
                  className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 text-xs font-medium text-nepal-navy focus:outline-none"
                >
                  <option value="all">All Question Types</option>
                  <option value="vocabulary">Vocabulary (Ways with words)</option>
                  <option value="comprehension">Reading Comprehension</option>
                  <option value="critical_thinking">Critical Thinking</option>
                  <option value="grammar">Grammar & Word Classes</option>
                  <option value="writing">Writing & Composition</option>
                  <option value="vsa">Very Short Answer (VSA)</option>
                  <option value="sa">Short Answer (SA)</option>
                  <option value="la">Long Answer (LA)</option>
                  <option value="numerical">Numerical Calculation</option>
                  <option value="derivation">Derivations & Proofs</option>
                  <option value="conceptual">Conceptual Reasoning</option>
                  <option value="mcq">Multiple Choice (MCQ)</option>
                </select>
              </div>

              {/* Contextual In-Chapter Search */}
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
                  Search Chapter {chapter.number}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search in this chapter..."
                    className="w-full bg-cream-50 border border-cream-300 rounded-xl pl-8 pr-3 py-1.5 text-xs text-nepal-navy focus:outline-none"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Solutions List */}
          {filteredQuestions.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-soft text-center space-y-3">
              <HelpCircle className="w-10 h-10 text-gray-300 mx-auto" />
              <h3 className="text-base font-bold text-nepal-navy">
                No solutions found for selected filter.
              </h3>
              <p className="text-xs text-gray-500">
                Try selecting "All Exercises" or resetting the topic filter.
              </p>
              <button
                onClick={() => {
                  setSelectedExercise('all');
                  setSelectedTopic('all');
                  setSelectedType('all');
                  setSearchQuery('');
                  updateUrlParams({});
                }}
                className="px-4 py-2 rounded-xl bg-nepal-teal text-white text-xs font-bold"
              >
                Reset Chapter Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQuestions.map((q) => {
                const isExpanded = expandedQuestionId === q.id;
                return (
                  <div
                    key={q.id}
                    className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft transition-all space-y-4"
                  >
                    {/* Header with Exercise & Question numbering */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {q.exerciseNumber && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-nepal-teal text-white uppercase tracking-wider">
                            Exercise {q.exerciseNumber}
                          </span>
                        )}
                        {q.questionNumber && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-nepal-navy text-white">
                            Question {q.questionNumber}{q.subQuestionNumber ? ` ${q.subQuestionNumber}` : ''}
                          </span>
                        )}
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-cream-100 text-nepal-slate uppercase">
                          {q.type} • {q.marks} Marks
                        </span>
                        <span className="text-[10px] font-medium text-gray-400 capitalize">
                          {q.difficulty}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <BookmarkButton
                          resourceId={q.id}
                          resourceType="solutions"
                          title={q.questionText.slice(0, 50)}
                          subjectId={q.subjectId}
                          chapterId={q.chapterId}
                        />
                        <button
                          onClick={() => setExpandedQuestionId(isExpanded ? null : q.id)}
                          className="text-xs font-bold text-nepal-teal hover:underline flex items-center gap-1"
                        >
                          <span>{isExpanded ? 'Hide Solution' : 'View Full Solution'}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    {/* Question Statement */}
                    <div className="text-sm font-semibold text-nepal-navy leading-relaxed">
                      <MathRenderer content={q.questionText} />
                    </div>

                    {/* Reference & Topic */}
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-400 italic">
                      {q.curriculumRef && <span>Ref: {q.curriculumRef}</span>}
                      {q.topicTitle && <span>• Topic: {q.topicTitle}</span>}
                    </div>

                    {/* Expandable Step-by-Step Working */}
                    {isExpanded && (
                      <div className="pt-4 border-t border-cream-200 space-y-4 animate-in fade-in duration-150">
                        {/* Given Data & Target */}
                        {(q.givenData?.length || q.toCalculateOrProve) && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            {q.givenData && q.givenData.length > 0 && (
                              <div className="bg-cream-50 p-3.5 rounded-2xl border border-cream-200">
                                <span className="font-bold text-gray-500 uppercase text-[10px] block mb-1">
                                  Given / Known Data:
                                </span>
                                <ul className="space-y-1 text-nepal-slate">
                                  {q.givenData.map((g, gIdx) => (
                                    <li key={gIdx}>• <MathRenderer content={g} /></li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {q.toCalculateOrProve && (
                              <div className="bg-cream-50 p-3.5 rounded-2xl border border-cream-200">
                                <span className="font-bold text-gray-500 uppercase text-[10px] block mb-1">
                                  Objective / To Prove:
                                </span>
                                <p className="text-nepal-slate">
                                  <MathRenderer content={q.toCalculateOrProve} />
                                </p>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Formula Used */}
                        {q.relevantFormula && (
                          <div className="bg-nepal-teal-soft/40 p-3.5 rounded-2xl border border-nepal-teal/30 text-xs">
                            <span className="font-bold text-nepal-teal uppercase text-[10px] block mb-1">
                              Theorem / Formula Applied:
                            </span>
                            <div className="text-nepal-navy font-mono text-xs">
                              <MathRenderer content={`$$${q.relevantFormula}$$`} />
                            </div>
                          </div>
                        )}

                        {/* Intermediate Steps */}
                        <div className="space-y-2 bg-cream-50/50 p-4 rounded-2xl border border-cream-200 text-xs">
                          <span className="font-bold text-nepal-navy uppercase text-[10px] block">
                            Step-by-Step Derivation & Intermediate Calculations:
                          </span>
                          <div className="space-y-2.5 text-nepal-slate leading-relaxed">
                            {q.intermediateSteps.map((step, sIdx) => (
                              <div key={sIdx} className="bg-white p-3 rounded-xl border border-cream-200">
                                <MathRenderer content={step} />
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Final Answer Banner */}
                        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-900 flex items-center justify-between">
                          <span className="leading-relaxed">
                            <MathRenderer content={`**Final Answer:** ${q.finalAnswer}`} />
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: QUIZ TAB */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          <QuizPlayer questions={allChapterQuestions} quizTitle={chapter.title} />
        </div>
      )}

      {/* VIEW 4: FLASHCARDS TAB */}
      {activeTab === 'flashcards' && (
        <div className="space-y-6">
          <FlashcardDeck cards={flashcards} />
        </div>
      )}
    </div>
  );
}

export default function ChapterNotesReaderPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto p-8 text-center text-xs text-gray-400">Loading chapter...</div>}>
      <ChapterNotesReaderContent />
    </Suspense>
  );
}
