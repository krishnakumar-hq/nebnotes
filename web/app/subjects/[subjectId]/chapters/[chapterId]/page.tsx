'use client';

export const runtime = 'edge';

import React, { useState, useMemo, Suspense } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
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
  ArrowLeft,
  Filter,
  Search,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Layers,
  BookCheck,
  Star,
  Users,
  Compass,
  Bookmark,
  Eye,
  EyeOff,
  Menu,
  X,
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
  const chapterImportantQuestions = useMemo(() => dataStore.getImportantQuestions({ chapterId }), [chapterId]);
  const exercises = useMemo(() => dataStore.getExercisesByChapter(chapterId), [chapterId]);
  const flashcards = useMemo(() => dataStore.getFlashcards(subjectId, chapterId), [subjectId, chapterId]);

  // All chapters in this subject for desktop sidebar & mobile drawer
  const subjectChapters = useMemo(() => {
    return dataStore.getChaptersBySubject(subjectId);
  }, [subjectId]);

  // Group chapters by unit
  const chaptersByUnit = useMemo(() => {
    const map = new Map<number, { unitNumber: number; unitTitle: string; chapters: typeof subjectChapters }>();
    subjectChapters.forEach((ch) => {
      const uNum = ch.unitNumber || ch.number;
      const uTitle = ch.unitTitle || ch.title;
      if (!map.has(uNum)) {
        map.set(uNum, { unitNumber: uNum, unitTitle: uTitle, chapters: [] });
      }
      map.get(uNum)!.chapters.push(ch);
    });
    return Array.from(map.values());
  }, [subjectChapters]);

  // Current lesson index for Prev/Next navigation
  const currentIndex = subjectChapters.findIndex((c) => c.id === chapterId);
  const prevChapter = currentIndex > 0 ? subjectChapters[currentIndex - 1] : null;
  const nextChapter = currentIndex >= 0 && currentIndex < subjectChapters.length - 1 ? subjectChapters[currentIndex + 1] : null;

  // Language subject check (English, Nepali) vs numerical/science
  const isLanguageSubject = useMemo(() => {
    const code = (subject?.code || '').toLowerCase();
    const name = (subject?.name || '').toLowerCase();
    return (
      code.includes('eng') ||
      code.includes('nep') ||
      name.includes('english') ||
      name.includes('nepali') ||
      subjectId.includes('-eng') ||
      subjectId.includes('-nep')
    );
  }, [subject, subjectId]);

  // Filters state
  const initialExercise = searchParams?.get('exercise') || 'all';
  const initialType = searchParams?.get('type') || 'all';

  const [selectedExercise, setSelectedExercise] = useState<string>(initialExercise);
  const [selectedType, setSelectedType] = useState<string>(initialType);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Expandable state: Set of question IDs currently expanded
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set());
  const [expandedImportantId, setExpandedImportantId] = useState<string | null>(null);

  // UI State: Sidebar collapse & Mobile drawer
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);
  const [isReadingTextCollapsed, setIsReadingTextCollapsed] = useState<boolean>(false);
  const [readingTextFontSize, setReadingTextFontSize] = useState<'base' | 'lg'>('base');

  // Filter questions strictly within this chapter
  const filteredQuestions = useMemo(() => {
    return dataStore.getQuestions({
      chapterId,
      exercise: selectedExercise !== 'all' ? selectedExercise : undefined,
      type: selectedType !== 'all' ? (selectedType as any) : undefined,
      searchQuery: searchQuery || undefined,
    });
  }, [chapterId, selectedExercise, selectedType, searchQuery]);

  // Toggle single question answer
  const toggleQuestion = (qId: string) => {
    setExpandedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) {
        next.delete(qId);
      } else {
        next.add(qId);
      }
      return next;
    });
  };

  // Toggle all answers at once
  const allExpanded = filteredQuestions.length > 0 && filteredQuestions.every((q) => expandedQuestions.has(q.id));
  const toggleAllAnswers = () => {
    if (allExpanded) {
      setExpandedQuestions(new Set());
    } else {
      setExpandedQuestions(new Set(filteredQuestions.map((q) => q.id)));
    }
  };

  // Available question types in this chapter
  const availableTypes = useMemo(() => {
    const set = new Set(allChapterQuestions.map((q) => q.type));
    return Array.from(set);
  }, [allChapterQuestions]);

  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'vocabulary':
        return 'Vocabulary (Ways with words)';
      case 'comprehension':
        return 'Reading Comprehension';
      case 'critical_thinking':
        return 'Critical Thinking';
      case 'grammar':
        return 'Grammar & Word Classes';
      case 'writing':
        return 'Writing & Composition';
      case 'vsa':
        return 'Very Short Answer (VSA)';
      case 'sa':
        return 'Short Answer (SA)';
      case 'la':
        return 'Long Answer (LA)';
      case 'numerical':
        return 'Numerical Problem';
      case 'derivation':
        return 'Derivation & Proof';
      case 'conceptual':
        return 'Conceptual Reasoning';
      case 'mcq':
        return 'Multiple Choice (MCQ)';
      default:
        return type.toUpperCase();
    }
  };

  if (!chapter || !subject) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-nepal-navy">Lesson or Chapter Not Found</h2>
        <p className="text-nepal-slate text-base">The requested lesson record could not be located.</p>
        <Link
          href="/subjects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-nepal-teal text-white font-bold text-sm shadow-soft hover:bg-nepal-teal-dark transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Browse All Subjects</span>
        </Link>
      </div>
    );
  }

  // Reading time estimate
  const readingTimeMinutes = note?.lessonText
    ? Math.max(1, Math.ceil(note.lessonText.split(/\s+/).length / 180))
    : 0;

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24">
      {/* Top Breadcrumb & Mobile Lesson Switcher Bar */}
      <div className="bg-white border-b border-cream-200 sticky top-16 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          <Breadcrumb
            items={[
              { label: `Grade ${subject.grade}`, href: `/grades/${subject.grade}` },
              { label: subject.name, href: `/subjects/${subject.id}` },
              ...(chapter.unitTitle
                ? [
                    {
                      label: `Unit ${chapter.unitNumber}: ${chapter.unitTitle}`,
                      href: `/subjects/${subject.id}?unit=${chapter.unitNumber}`,
                    },
                    {
                      label: `Lesson ${chapter.lessonNumber || chapter.number}: ${chapter.lessonTitle || chapter.title}`,
                    },
                  ]
                : [
                    {
                      label: `Ch ${chapter.number}: ${chapter.title}`,
                    },
                  ]),
            ]}
          />

          {/* Mobile Lesson Drawer Trigger Button */}
          <button
            onClick={() => setIsMobileDrawerOpen(true)}
            className="lg:hidden shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-nepal-navy text-sm font-bold border border-cream-200"
          >
            <Layers className="w-4 h-4 text-nepal-teal" />
            <span>Lessons ({subjectChapters.length})</span>
          </button>
        </div>
      </div>

      {/* Main Study Container: Sidebar + Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex gap-8 items-start">
          {/* ============================================================ */}
          {/* DESKTOP STICKY COLLAPSIBLE SIDEBAR                           */}
          {/* ============================================================ */}
          <aside
            className={`hidden lg:block shrink-0 transition-all duration-300 ${
              isSidebarCollapsed ? 'w-14' : 'w-72 xl:w-80'
            }`}
          >
            <div className="sticky top-32 bg-white rounded-2xl border border-cream-200 shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-9.5rem)]">
              {/* Sidebar Header with Collapse Button */}
              <div className="p-4 border-b border-cream-200 bg-cream-50/70 flex items-center justify-between gap-2">
                {!isSidebarCollapsed && (
                  <div className="overflow-hidden">
                    <span className="text-xs font-bold text-nepal-teal uppercase tracking-wider block truncate">
                      {subject.name}
                    </span>
                    <h2 className="text-base font-extrabold text-nepal-navy truncate">
                      Course Curriculum
                    </h2>
                  </div>
                )}
                <button
                  onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                  className="p-1.5 rounded-lg hover:bg-cream-200 text-nepal-slate transition-colors"
                  title={isSidebarCollapsed ? 'Expand syllabus navigation' : 'Collapse syllabus navigation'}
                >
                  {isSidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
              </div>

              {/* Sidebar Lesson List */}
              {!isSidebarCollapsed && (
                <div className="overflow-y-auto p-3 space-y-4 text-sm divide-y divide-cream-100">
                  {chaptersByUnit.map((unitGroup) => (
                    <div key={unitGroup.unitNumber} className="pt-3 first:pt-0 space-y-1.5">
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider px-2 block">
                        Unit {unitGroup.unitNumber}: {unitGroup.unitTitle}
                      </span>
                      <div className="space-y-1">
                        {unitGroup.chapters.map((ch) => {
                          const isActive = ch.id === chapterId;
                          return (
                            <Link
                              key={ch.id}
                              href={`/subjects/${subject.id}/chapters/${ch.id}`}
                              className={`block px-3 py-2 rounded-xl font-medium transition-all text-sm leading-snug ${
                                isActive
                                  ? 'bg-nepal-teal text-white font-bold shadow-soft'
                                  : 'text-nepal-slate hover:bg-cream-100 hover:text-nepal-navy'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="line-clamp-2">
                                  {ch.lessonTitle ? `L${ch.lessonNumber || ch.number}: ${ch.lessonTitle}` : ch.title}
                                </span>
                                {isActive && <ArrowRight className="w-3.5 h-3.5 shrink-0" />}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* In-Lesson Quick Anchor Links (Desktop) */}
              {!isSidebarCollapsed && (
                <div className="p-3 border-t border-cream-200 bg-cream-50/50 space-y-1 text-xs font-semibold text-nepal-slate">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block px-1">
                    On this page:
                  </span>
                  {note?.lessonText && (
                    <a href="#section-lesson-text" className="block px-2 py-1 rounded hover:bg-cream-100 hover:text-nepal-teal transition-colors">
                      📜 Lesson Reading Text
                    </a>
                  )}
                  {note?.summary && (
                    <a href="#section-summary" className="block px-2 py-1 rounded hover:bg-cream-100 hover:text-nepal-teal transition-colors">
                      💡 Summary & Key Themes
                    </a>
                  )}
                  {allChapterQuestions.length > 0 && (
                    <a href="#section-questions" className="block px-2 py-1 rounded hover:bg-cream-100 hover:text-nepal-teal transition-colors">
                      ✍️ Questions & Answers ({allChapterQuestions.length})
                    </a>
                  )}
                  {chapterImportantQuestions.length > 0 && (
                    <a href="#section-important" className="block px-2 py-1 rounded hover:bg-cream-100 hover:text-nepal-teal transition-colors">
                      ⭐ High-Yield Questions ({chapterImportantQuestions.length})
                    </a>
                  )}
                </div>
              )}
            </div>
          </aside>

          {/* ============================================================ */}
          {/* MAIN LESSON STUDY COLUMN (Width ~760-820px for optimal reading) */}
          {/* ============================================================ */}
          <main className="flex-1 max-w-[820px] mx-auto space-y-8 w-full">
            {/* Lesson Master Header Card */}
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-cream-200 shadow-soft space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs sm:text-sm font-bold px-3 py-1 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
                    {chapter.unitTitle
                      ? `Unit ${chapter.unitNumber} • Lesson ${chapter.lessonNumber || chapter.number}`
                      : `Unit ${chapter.number}`} • Class {subject.grade}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500 font-medium">
                    {subject.name} ({subject.code})
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <BookmarkButton
                    resourceId={note?.id || chapter.id}
                    resourceType="notes"
                    title={`${subject.name} - ${chapter.lessonTitle || chapter.title}`}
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
                <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-nepal-navy tracking-tight leading-tight">
                  {chapter.title}
                </h1>
                {chapter.nepaliTitle && (
                  <p className="text-base sm:text-lg font-semibold text-nepal-slate/80 mt-1.5 font-nepali">
                    {chapter.nepaliTitle}
                  </p>
                )}
              </div>

              {chapter.description && (
                <p className="text-base sm:text-[18px] text-nepal-slate leading-relaxed pt-2 border-t border-cream-100">
                  {chapter.description}
                </p>
              )}
            </div>

            {/* ============================================================ */}
            {/* SECTION 1: OFFICIAL PRESCRIBED LESSON READING TEXT           */}
            {/* ============================================================ */}
            {note?.lessonText && (
              <section id="section-lesson-text" className="scroll-mt-32 space-y-4">
                <div className="bg-white rounded-3xl p-7 sm:p-9 border border-cream-200 shadow-soft space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-100 pb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-9 h-9 rounded-xl bg-nepal-teal-soft flex items-center justify-center text-nepal-teal">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-nepal-navy">
                          Prescribed Lesson Text
                        </h2>
                        <span className="text-xs sm:text-sm text-gray-500 font-medium">
                          Official Reading Material • ~{readingTimeMinutes} min read ({note.lessonText.split(/\s+/).length} words)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Font Size Toggle */}
                      <div className="flex items-center bg-cream-100 rounded-lg p-0.5 border border-cream-200 text-xs">
                        <button
                          onClick={() => setReadingTextFontSize('base')}
                          className={`px-2.5 py-1 rounded font-bold ${
                            readingTextFontSize === 'base' ? 'bg-white text-nepal-navy shadow-xs' : 'text-gray-500'
                          }`}
                        >
                          A
                        </button>
                        <button
                          onClick={() => setReadingTextFontSize('lg')}
                          className={`px-2.5 py-1 rounded font-bold ${
                            readingTextFontSize === 'lg' ? 'bg-white text-nepal-navy shadow-xs' : 'text-gray-500'
                          }`}
                        >
                          A+
                        </button>
                      </div>

                      <button
                        onClick={() => setIsReadingTextCollapsed(!isReadingTextCollapsed)}
                        className="px-3 py-1.5 rounded-lg bg-cream-100 hover:bg-cream-200 text-nepal-navy text-xs font-semibold"
                      >
                        {isReadingTextCollapsed ? 'Expand Text' : 'Collapse Text'}
                      </button>
                    </div>
                  </div>

                  {!isReadingTextCollapsed && (
                    <article
                      className={`bg-[#FAF9F6] rounded-2xl p-6 sm:p-8 border border-cream-200 text-nepal-navy leading-[1.8] space-y-5 font-serif whitespace-pre-line ${
                        readingTextFontSize === 'lg' ? 'text-lg sm:text-[19px]' : 'text-[17px] sm:text-[18px]'
                      }`}
                    >
                      {note.lessonText}
                    </article>
                  )}
                </div>
              </section>
            )}

            {/* ============================================================ */}
            {/* SECTION 2: SUMMARY, MAIN IDEAS & CHARACTERS                  */}
            {/* ============================================================ */}
            {note && (note.summary || (note.mainThemes && note.mainThemes.length > 0)) && (
              <section id="section-summary" className="scroll-mt-32 space-y-6">
                {note.summary && (
                  <div className="bg-gradient-to-r from-teal-50/80 via-emerald-50/40 to-white rounded-3xl p-7 sm:p-8 border border-nepal-teal/30 space-y-2.5 shadow-xs">
                    <div className="flex items-center space-x-2 text-nepal-teal">
                      <Lightbulb className="w-5 h-5" />
                      <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">
                        Lesson Summary & Objectives
                      </span>
                    </div>
                    <p className="text-[17px] sm:text-[18px] text-nepal-navy leading-[1.8] font-medium">
                      {note.summary}
                    </p>
                  </div>
                )}

                {/* Main Themes */}
                {note.mainThemes && note.mainThemes.length > 0 && (
                  <div className="bg-white rounded-3xl p-7 sm:p-8 border border-cream-200 shadow-soft space-y-4">
                    <div className="flex items-center space-x-2.5">
                      <Sparkles className="w-5 h-5 text-amber-500" />
                      <h2 className="text-xl sm:text-2xl font-bold text-nepal-navy">
                        Core Themes & Main Ideas
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {note.mainThemes.map((theme, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl bg-cream-50/80 border border-cream-200 flex items-start space-x-3.5"
                        >
                          <span className="w-7 h-7 rounded-xl bg-nepal-teal text-white flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <p className="text-[16px] sm:text-[17px] text-nepal-navy font-medium leading-relaxed">
                            {theme}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Figures */}
                {note.keyCharactersOrFigures && note.keyCharactersOrFigures.length > 0 && (
                  <div className="bg-white rounded-3xl p-7 sm:p-8 border border-cream-200 shadow-soft space-y-4">
                    <div className="flex items-center space-x-2.5">
                      <Users className="w-5 h-5 text-indigo-600" />
                      <h2 className="text-xl sm:text-2xl font-bold text-nepal-navy">
                        Key Figures & Historical / Literary Figures
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {note.keyCharactersOrFigures.map((fig, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl bg-indigo-50/40 border border-indigo-100 space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-base font-bold text-indigo-950">
                              {fig.name}
                            </span>
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-semibold">
                              {fig.role}
                            </span>
                          </div>
                          <p className="text-sm sm:text-[15px] text-indigo-950/80 leading-relaxed">
                            {fig.significance}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* ============================================================ */}
            {/* SECTION 3: TEXTBOOK QUESTIONS & ANSWERS (HIGHEST PRIORITY)   */}
            {/* ============================================================ */}
            {allChapterQuestions.length > 0 && (
              <section id="section-questions" className="scroll-mt-32 space-y-5">
                {/* Section Header with Show/Hide All Answers Button */}
                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-cream-200 shadow-soft space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-100 pb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-9 h-9 rounded-xl bg-nepal-teal-soft flex items-center justify-center text-nepal-teal">
                        <BookCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-nepal-navy">
                          Textbook Exercises & Solutions
                        </h2>
                        <span className="text-xs sm:text-sm text-gray-500 font-medium">
                          Showing {filteredQuestions.length} of {allChapterQuestions.length} Solved Questions
                        </span>
                      </div>
                    </div>

                    {/* Show All Answers / Hide All Answers Control */}
                    <button
                      onClick={toggleAllAnswers}
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                        allExpanded
                          ? 'bg-cream-200 text-nepal-navy hover:bg-cream-300'
                          : 'bg-nepal-teal text-white hover:bg-nepal-teal-dark shadow-soft'
                      }`}
                    >
                      {allExpanded ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      <span>{allExpanded ? 'Hide all answers' : 'Show all answers'}</span>
                    </button>
                  </div>

                  {/* Filter Pills for Exercises */}
                  {exercises.length > 1 && (
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                        Select Exercise:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setSelectedExercise('all')}
                          className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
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
                            onClick={() => setSelectedExercise(ex.exerciseNumber)}
                            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                              selectedExercise === ex.exerciseNumber
                                ? 'bg-nepal-teal text-white shadow-soft'
                                : 'bg-cream-100 hover:bg-cream-200 text-nepal-navy'
                            }`}
                          >
                            Ex {ex.exerciseNumber} ({ex.count})
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Secondary Filters: Question Types & In-Lesson Search */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {availableTypes.length > 1 && (
                      <div>
                        <label className="text-xs font-bold uppercase text-gray-400 block mb-1">
                          Section / Activity Type
                        </label>
                        <select
                          value={selectedType}
                          onChange={(e) => setSelectedType(e.target.value)}
                          className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2 text-sm font-medium text-nepal-navy focus:outline-none"
                        >
                          <option value="all">All Question Types ({allChapterQuestions.length})</option>
                          {availableTypes.map((t) => (
                            <option key={t} value={t}>
                              {getQuestionTypeLabel(t)} ({allChapterQuestions.filter((q) => q.type === t).length})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="text-xs font-bold uppercase text-gray-400 block mb-1">
                        Search in this Lesson
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search questions or answers..."
                          className="w-full bg-cream-50 border border-cream-300 rounded-xl pl-9 pr-3 py-2 text-sm text-nepal-navy focus:outline-none"
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* List of Question & Answer Cards */}
                {filteredQuestions.length === 0 ? (
                  <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-soft text-center space-y-3">
                    <p className="text-base text-gray-500">No questions match your current filter.</p>
                    <button
                      onClick={() => {
                        setSelectedExercise('all');
                        setSelectedType('all');
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 rounded-xl bg-nepal-teal text-white text-sm font-bold"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {filteredQuestions.map((q, qIdx) => {
                      const isExpanded = expandedQuestions.has(q.id);
                      return (
                        <div
                          key={q.id}
                          className="bg-white rounded-2xl border border-cream-200/90 shadow-sm p-6 sm:p-7 space-y-4 hover:border-nepal-teal/30 transition-all"
                        >
                          {/* Question Top Metadata & Show/Hide Button */}
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3.5">
                            <div className="flex flex-wrap items-center gap-2">
                              {q.sectionName && (
                                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-cream-100 text-nepal-navy uppercase tracking-wider">
                                  {q.sectionName}
                                </span>
                              )}
                              {q.exerciseNumber && (
                                <span className="text-xs font-bold px-2.5 py-1 rounded bg-nepal-teal text-white">
                                  Ex {q.exerciseNumber}
                                </span>
                              )}
                              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-cream-50 text-nepal-slate">
                                Question {q.questionNumber || qIdx + 1}{q.subQuestionNumber ? ` ${q.subQuestionNumber}` : ''}
                              </span>
                              {q.marks && (
                                <span className="text-xs font-medium text-gray-400">
                                  {q.marks} Marks
                                </span>
                              )}
                            </div>

                            {/* Show Answer / Hide Answer Button */}
                            <button
                              onClick={() => toggleQuestion(q.id)}
                              aria-expanded={isExpanded}
                              className={`px-3.5 py-1.5 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                                isExpanded
                                  ? 'bg-cream-200 text-nepal-navy hover:bg-cream-300'
                                  : 'bg-nepal-teal-soft text-nepal-teal hover:bg-nepal-teal hover:text-white border border-nepal-teal/30 shadow-xs'
                              }`}
                            >
                              <span>{isExpanded ? 'Hide Answer' : 'Show Answer'}</span>
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                          </div>

                          {/* Question Statement in Comfortable 18px+ Bold Font */}
                          <div className="text-[18px] sm:text-[19px] font-bold text-nepal-navy leading-[1.6]">
                            <MathRenderer content={q.questionText} />
                          </div>

                          {/* Reference topic if available */}
                          {q.topicTitle && (
                            <p className="text-xs text-gray-400 italic">
                              Topic: {q.topicTitle}
                            </p>
                          )}

                          {/* Expandable Answer Section with Smooth Transition */}
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                key="answer"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.22, ease: 'easeInOut' }}
                                className="overflow-hidden pt-4 border-t border-cream-200 space-y-4"
                              >
                                {isLanguageSubject ? (
                                  /* ============================================================ */
                                  /* LANGUAGE SUBJECT ANSWER FORMAT (Pure textbook paragraphs)    */
                                  /* ============================================================ */
                                  <div className="bg-cream-50/70 p-5 sm:p-6 rounded-2xl border border-cream-200 space-y-3.5">
                                    <span className="text-xs font-bold text-nepal-teal uppercase tracking-wider block">
                                      Answer & Comprehensive Solution:
                                    </span>
                                    <div className="text-[17px] sm:text-[18px] text-nepal-navy leading-[1.8] space-y-3">
                                      {q.intermediateSteps && q.intermediateSteps.length > 0 ? (
                                        q.intermediateSteps.map((step, sIdx) => (
                                          <div key={sIdx}>
                                            <MathRenderer content={step} />
                                          </div>
                                        ))
                                      ) : null}
                                      {q.finalAnswer && (
                                        <div className="font-medium">
                                          <MathRenderer content={q.finalAnswer} />
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                ) : (
                                  /* ============================================================ */
                                  /* SCIENCE / NUMERICAL SUBJECT ANSWER FORMAT                    */
                                  /* ============================================================ */
                                  <div className="space-y-4">
                                    {/* Given data & Objective */}
                                    {(q.givenData?.length || q.toCalculateOrProve) && (
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                        {q.givenData && q.givenData.length > 0 && (
                                          <div className="bg-cream-50 p-3.5 rounded-xl border border-cream-200">
                                            <span className="font-bold text-gray-500 uppercase text-xs block mb-1">
                                              Given Data:
                                            </span>
                                            <ul className="space-y-1 text-nepal-slate">
                                              {q.givenData.map((g, gIdx) => (
                                                <li key={gIdx}>• <MathRenderer content={g} /></li>
                                              ))}
                                            </ul>
                                          </div>
                                        )}

                                        {q.toCalculateOrProve && (
                                          <div className="bg-cream-50 p-3.5 rounded-xl border border-cream-200">
                                            <span className="font-bold text-gray-500 uppercase text-xs block mb-1">
                                              Target / To Prove:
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
                                      <div className="bg-nepal-teal-soft/40 p-3.5 rounded-xl border border-nepal-teal/30 text-sm">
                                        <span className="font-bold text-nepal-teal uppercase text-xs block mb-1">
                                          Formula Applied:
                                        </span>
                                        <MathRenderer content={`$$${q.relevantFormula}$$`} />
                                      </div>
                                    )}

                                    {/* Step-by-step calculation */}
                                    {q.intermediateSteps && q.intermediateSteps.length > 0 && (
                                      <div className="bg-cream-50/70 p-4 sm:p-5 rounded-2xl border border-cream-200 space-y-2.5">
                                        <span className="font-bold text-nepal-navy uppercase text-xs block">
                                          Step-by-Step Working:
                                        </span>
                                        <div className="space-y-2 text-[17px] sm:text-[18px] text-nepal-slate leading-[1.8]">
                                          {q.intermediateSteps.map((step, sIdx) => (
                                            <div key={sIdx} className="bg-white p-3 rounded-xl border border-cream-200">
                                              <MathRenderer content={step} />
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}

                                    {/* Final Answer Banner */}
                                    {q.finalAnswer && (
                                      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-sm sm:text-base font-bold text-emerald-950">
                                        <MathRenderer content={`**Final Answer:** ${q.finalAnswer}`} />
                                      </div>
                                    )}
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* ============================================================ */}
            {/* SECTION 4: HIGH-YIELD IMPORTANT QUESTIONS                    */}
            {/* ============================================================ */}
            {chapterImportantQuestions.length > 0 && (
              <section id="section-important" className="scroll-mt-32 space-y-4">
                <div className="bg-gradient-to-r from-amber-500/10 via-amber-50/60 to-white rounded-3xl p-7 sm:p-8 border border-amber-300 shadow-soft space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/60 pb-3.5">
                    <div className="flex items-center space-x-2.5">
                      <Star className="w-5 h-5 text-amber-600 fill-amber-500" />
                      <h2 className="text-xl sm:text-2xl font-bold text-amber-950">
                        High-Yield Exam Focus Questions ({chapterImportantQuestions.length})
                      </h2>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900 uppercase tracking-wider">
                      CDC Spec Grid Verified
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-amber-900/80 leading-relaxed font-medium">
                    High-probability exam questions curated specifically for {chapter.lessonTitle || chapter.title}.
                  </p>

                  <div className="space-y-4">
                    {chapterImportantQuestions.map((iq) => {
                      const isExpanded = expandedImportantId === iq.id;
                      return (
                        <div
                          key={iq.id}
                          className="bg-white rounded-2xl p-6 border border-amber-200 shadow-xs space-y-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500 text-white uppercase tracking-wider">
                                NEB Priority
                              </span>
                              {(iq.frequencyLabel || iq.examFrequency) && (
                                <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-cream-100 text-nepal-navy">
                                  {iq.frequencyLabel || iq.examFrequency}
                                </span>
                              )}
                              {iq.marks && (
                                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                                  {iq.marks} Marks
                                </span>
                              )}
                            </div>

                            <button
                              onClick={() => setExpandedImportantId(isExpanded ? null : iq.id)}
                              className="text-sm font-bold text-amber-800 hover:underline flex items-center gap-1"
                            >
                              <span>{isExpanded ? 'Hide Solution' : 'Show Solution'}</span>
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                          </div>

                          <h3 className="text-[18px] sm:text-[19px] font-bold text-nepal-navy leading-[1.6]">
                            <MathRenderer content={iq.questionText} />
                          </h3>

                          {iq.defensibleBasis && (
                            <p className="text-xs sm:text-sm text-gray-500 italic bg-amber-50/50 p-2.5 rounded-xl border border-amber-100">
                              🎯 <strong>Exam Rationale:</strong> {iq.defensibleBasis}
                            </p>
                          )}

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                key="imp-ans"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.22, ease: 'easeInOut' }}
                                className="overflow-hidden pt-3 border-t border-cream-200 space-y-3"
                              >
                                {iq.keyPointsNeededForFullMarks && iq.keyPointsNeededForFullMarks.length > 0 && (
                                  <div className="bg-amber-50/60 p-3.5 rounded-xl border border-amber-200 text-xs sm:text-sm">
                                    <span className="font-bold text-amber-900 uppercase text-xs block mb-1">
                                      Key Points Needed for Full Marks:
                                    </span>
                                    <ul className="space-y-1 text-amber-950">
                                      {iq.keyPointsNeededForFullMarks.map((pt, pIdx) => (
                                        <li key={pIdx}>✓ <MathRenderer content={pt} /></li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                                <div className="bg-cream-50 p-5 rounded-xl border border-cream-200 text-[17px] sm:text-[18px] text-nepal-navy leading-[1.8] whitespace-pre-line">
                                  <MathRenderer content={iq.fullVerifiedAnswer || iq.solutionSummary} />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* ============================================================ */}
            {/* SECTION 5: QUICK REVISION & COMMON PITFALLS                  */}
            {/* ============================================================ */}
            {note && (note.quickRevisionPoints?.length > 0 || note.commonMistakesToAvoid?.length > 0) && (
              <section className="space-y-6">
                {note.quickRevisionPoints?.length > 0 && (
                  <div className="bg-white rounded-3xl p-7 sm:p-8 border border-cream-200 shadow-soft space-y-4">
                    <div className="flex items-center space-x-2.5">
                      <CheckCircle2 className="w-5 h-5 text-nepal-teal" />
                      <h2 className="text-xl sm:text-2xl font-bold text-nepal-navy">
                        Quick Revision Takeaways
                      </h2>
                    </div>
                    <ul className="space-y-2.5 text-base sm:text-[17px] text-nepal-slate leading-relaxed">
                      {note.quickRevisionPoints.map((pt, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <span className="w-2 h-2 rounded-full bg-nepal-teal mt-2 shrink-0" />
                          <span><MathRenderer content={pt} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {note.commonMistakesToAvoid?.length > 0 && (
                  <div className="bg-rose-50/50 rounded-3xl p-7 sm:p-8 border border-rose-200 space-y-4">
                    <div className="flex items-center space-x-2 text-rose-800">
                      <AlertTriangle className="w-5 h-5 text-rose-600" />
                      <h2 className="text-xl sm:text-2xl font-bold">
                        Common Exam Pitfalls to Avoid
                      </h2>
                    </div>
                    <div className="space-y-3">
                      {note.commonMistakesToAvoid.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-white p-4 sm:p-5 rounded-2xl border border-rose-200 text-sm sm:text-base space-y-1.5"
                        >
                          <p className="text-rose-900 font-bold">
                            ❌ Mistake: {item.mistake}
                          </p>
                          <p className="text-emerald-800 font-semibold">
                            ✓ Correction: {item.correction}
                          </p>
                          {item.why && (
                            <p className="text-gray-500 text-xs italic">
                              Why: {item.why}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* ============================================================ */}
            {/* SECTION 6: PREVIOUS / NEXT LESSON NAVIGATION FOOTER          */}
            {/* ============================================================ */}
            <div className="pt-6 border-t border-cream-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              {prevChapter ? (
                <Link
                  href={`/subjects/${subject.id}/chapters/${prevChapter.id}`}
                  className="w-full sm:w-auto flex items-center gap-3 p-4 rounded-2xl bg-white border border-cream-200 hover:border-nepal-teal hover:shadow-soft transition-all group"
                >
                  <ArrowLeft className="w-5 h-5 text-nepal-teal group-hover:-translate-x-1 transition-transform" />
                  <div className="text-left">
                    <span className="text-xs font-semibold text-gray-400 block uppercase">
                      Previous Lesson
                    </span>
                    <span className="text-sm font-bold text-nepal-navy group-hover:text-nepal-teal transition-colors line-clamp-1">
                      {prevChapter.lessonTitle || prevChapter.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextChapter ? (
                <Link
                  href={`/subjects/${subject.id}/chapters/${nextChapter.id}`}
                  className="w-full sm:w-auto flex items-center justify-end gap-3 p-4 rounded-2xl bg-white border border-cream-200 hover:border-nepal-teal hover:shadow-soft transition-all group sm:ml-auto"
                >
                  <div className="text-right">
                    <span className="text-xs font-semibold text-gray-400 block uppercase">
                      Next Lesson
                    </span>
                    <span className="text-sm font-bold text-nepal-navy group-hover:text-nepal-teal transition-colors line-clamp-1">
                      {nextChapter.lessonTitle || nextChapter.title}
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-nepal-teal group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <div />
              )}
            </div>

            {note && (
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
            )}
          </main>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MOBILE LESSON DRAWER (Bottom sheet / sliding drawer)         */}
      {/* ============================================================ */}
      <AnimatePresence>
        {isMobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileDrawerOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-white rounded-t-3xl border-t border-cream-200 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="p-4 border-b border-cream-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-nepal-teal uppercase tracking-wider block">
                    {subject.name}
                  </span>
                  <h3 className="text-lg font-bold text-nepal-navy">
                    Select Lesson ({subjectChapters.length})
                  </h3>
                </div>
                <button
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="p-2 rounded-xl bg-cream-100 hover:bg-cream-200 text-nepal-slate"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-4 space-y-4">
                {chaptersByUnit.map((unitGroup) => (
                  <div key={unitGroup.unitNumber} className="space-y-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block px-1">
                      Unit {unitGroup.unitNumber}: {unitGroup.unitTitle}
                    </span>
                    <div className="space-y-1.5">
                      {unitGroup.chapters.map((ch) => {
                        const isActive = ch.id === chapterId;
                        return (
                          <Link
                            key={ch.id}
                            href={`/subjects/${subject.id}/chapters/${ch.id}`}
                            onClick={() => setIsMobileDrawerOpen(false)}
                            className={`block p-3 rounded-xl font-medium text-sm transition-all ${
                              isActive
                                ? 'bg-nepal-teal text-white font-bold'
                                : 'bg-cream-50 text-nepal-navy hover:bg-cream-100 border border-cream-200'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span>
                                {ch.lessonTitle ? `L${ch.lessonNumber || ch.number}: ${ch.lessonTitle}` : ch.title}
                              </span>
                              {isActive && <CheckCircle2 className="w-4 h-4 shrink-0 text-white" />}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ChapterNotesReaderPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto p-12 text-center text-sm text-gray-400">Loading lesson...</div>}>
      <ChapterNotesReaderContent />
    </Suspense>
  );
}
