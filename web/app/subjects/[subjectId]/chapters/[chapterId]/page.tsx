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
  Eye,
  EyeOff,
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

  // Read initial filter params
  const initialExercise = searchParams.get('exercise') || 'all';
  const initialType = searchParams.get('type') || 'all';

  const [selectedExercise, setSelectedExercise] = useState<string>(initialExercise);
  const [selectedType, setSelectedType] = useState<string>(initialType);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Expandable state for questions: Set of question IDs for bulk & individual control
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set());
  const [expandedImportantId, setExpandedImportantId] = useState<string | null>(null);

  // Desktop sidebar collapsed state
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  // Mobile drawer open state
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);

  // Font size toggle for prescribed lesson text
  const [readingTextFontSize, setReadingTextFontSize] = useState<'base' | 'lg'>('base');
  const [isReadingTextCollapsed, setIsReadingTextCollapsed] = useState<boolean>(false);

  // Chapters of current subject grouped by unit for sidebar navigation
  const chaptersByUnit = useMemo(() => {
    if (!subject) return [];
    return dataStore.getUnitsBySubject(subject.id);
  }, [subject]);

  const subjectChapters = useMemo(() => {
    if (!subject) return [];
    return dataStore.getChaptersBySubject(subject.id);
  }, [subject]);

  // Previous and next chapter navigation
  const currentChapterIndex = subjectChapters.findIndex((c) => c.id === chapterId);
  const prevChapter = currentChapterIndex > 0 ? subjectChapters[currentChapterIndex - 1] : null;
  const nextChapter = currentChapterIndex >= 0 && currentChapterIndex < subjectChapters.length - 1
    ? subjectChapters[currentChapterIndex + 1]
    : null;

  // Filtered textbook questions
  const filteredQuestions = useMemo(() => {
    return allChapterQuestions.filter((q) => {
      if (selectedExercise !== 'all' && q.exerciseNumber !== selectedExercise) return false;
      if (selectedType !== 'all' && q.type !== selectedType) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const inQ = q.questionText.toLowerCase().includes(query);
        const inA = q.finalAnswer.toLowerCase().includes(query);
        const inRef = (q.curriculumRef || '').toLowerCase().includes(query);
        if (!inQ && !inA && !inRef) return false;
      }
      return true;
    });
  }, [allChapterQuestions, selectedExercise, selectedType, searchQuery]);

  // Check if subject is language (English or Nepali)
  const isLanguageSubject = useMemo(() => {
    if (!subject) return false;
    const nameLower = subject.name.toLowerCase();
    const idLower = subject.id.toLowerCase();
    return nameLower.includes('english') || nameLower.includes('nepali') || idLower.includes('eng') || idLower.includes('nep');
  }, [subject]);

  // Toggle single question
  const toggleQuestion = (id: string) => {
    setExpandedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Global toggle all answers
  const allExpanded = filteredQuestions.length > 0 && filteredQuestions.every((q) => expandedQuestions.has(q.id));

  const toggleAllAnswers = () => {
    if (allExpanded) {
      setExpandedQuestions(new Set());
    } else {
      setExpandedQuestions(new Set(filteredQuestions.map((q) => q.id)));
    }
  };

  // Available question types in current chapter
  const availableTypes = useMemo(() => {
    const types = new Set<string>();
    allChapterQuestions.forEach((q) => types.add(q.type));
    return Array.from(types);
  }, [allChapterQuestions]);

  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'vocabulary':
        return 'Ways with Words (Vocabulary)';
      case 'comprehension':
        return 'Reading & Comprehension';
      case 'critical_thinking':
        return 'Critical Thinking & Analysis';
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
        <h2 className="text-2xl font-bold text-[#1D1D1F]">Lesson or Chapter Not Found</h2>
        <p className="text-[#6E6E73] text-base">The requested lesson record could not be located.</p>
        <Link
          href="/subjects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] text-white font-medium text-sm transition-all shadow-apple-sm"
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
    <div className="min-h-screen bg-white pb-24">
      {/* Top Breadcrumb & Mobile Lesson Switcher Bar */}
      <div className="bg-white/80 backdrop-blur-md border-b border-[#E5E5EA] sticky top-14 sm:top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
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
            className="lg:hidden shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold border border-[#E5E5EA]"
          >
            <Layers className="w-3.5 h-3.5 text-[#0071E3]" />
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
            <div className="sticky top-28 bg-white rounded-2xl border border-[#E5E5EA] shadow-apple-sm overflow-hidden flex flex-col max-h-[calc(100vh-8.5rem)]">
              {/* Sidebar Header with Collapse Button */}
              <div className="p-4 border-b border-[#E5E5EA] bg-[#F5F5F7] flex items-center justify-between gap-2">
                {!isSidebarCollapsed && (
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-semibold text-[#0071E3] uppercase tracking-wider block truncate">
                      {subject.name}
                    </span>
                    <h2 className="text-[15px] font-bold text-[#1D1D1F] truncate">
                      Course Curriculum
                    </h2>
                  </div>
                )}
                <button
                  onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                  className="p-1.5 rounded-lg hover:bg-[#E5E5EA] text-[#6E6E73] transition-colors"
                  title={isSidebarCollapsed ? 'Expand syllabus navigation' : 'Collapse syllabus navigation'}
                >
                  {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>
              </div>

              {/* Sidebar Lesson List */}
              {!isSidebarCollapsed && (
                <div className="overflow-y-auto p-3 space-y-3 text-sm divide-y divide-[#E5E5EA]">
                  {chaptersByUnit.map((unitGroup) => (
                    <div key={unitGroup.unitNumber} className="pt-3 first:pt-0 space-y-1.5">
                      <span className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider px-2 block">
                        Unit {unitGroup.unitNumber}: {unitGroup.unitTitle}
                      </span>
                      <div className="space-y-1">
                        {unitGroup.chapters.map((ch) => {
                          const isActive = ch.id === chapterId;
                          return (
                            <Link
                              key={ch.id}
                              href={`/subjects/${subject.id}/chapters/${ch.id}`}
                              className={`block px-3 py-2 rounded-xl text-[13px] font-medium transition-all leading-snug ${
                                isActive
                                  ? 'bg-[#0071E3]/10 text-[#0071E3] font-semibold'
                                  : 'text-[#1D1D1F] hover:bg-[#F5F5F7]'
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
                <div className="p-3 border-t border-[#E5E5EA] bg-[#F5F5F7] space-y-1 text-xs font-medium text-[#6E6E73]">
                  <span className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider block px-1">
                    On this page:
                  </span>
                  {note?.lessonText && (
                    <a href="#section-lesson-text" className="block px-2 py-1 rounded hover:bg-white hover:text-[#0071E3] transition-colors">
                      Reading Text
                    </a>
                  )}
                  {note?.summary && (
                    <a href="#section-summary" className="block px-2 py-1 rounded hover:bg-white hover:text-[#0071E3] transition-colors">
                      Summary & Themes
                    </a>
                  )}
                  {allChapterQuestions.length > 0 && (
                    <a href="#section-questions" className="block px-2 py-1 rounded hover:bg-white hover:text-[#0071E3] transition-colors">
                      Questions & Answers ({allChapterQuestions.length})
                    </a>
                  )}
                  {chapterImportantQuestions.length > 0 && (
                    <a href="#section-important" className="block px-2 py-1 rounded hover:bg-white hover:text-[#0071E3] transition-colors">
                      High-Yield Questions ({chapterImportantQuestions.length})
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
            <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#E5E5EA] shadow-apple-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] uppercase tracking-wider">
                    {chapter.unitTitle
                      ? `Unit ${chapter.unitNumber} • Lesson ${chapter.lessonNumber || chapter.number}`
                      : `Unit ${chapter.number}`} • Class {subject.grade}
                  </span>
                  <span className="text-xs text-[#86868B] font-medium">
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
                <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1D1D1F] tracking-tight leading-tight">
                  {chapter.title}
                </h1>
                {chapter.nepaliTitle && (
                  <p className="text-base sm:text-lg font-medium text-[#6E6E73] mt-1.5 font-nepali">
                    {chapter.nepaliTitle}
                  </p>
                )}
              </div>

              {chapter.description && (
                <p className="text-[17px] sm:text-[18px] text-[#6E6E73] leading-relaxed pt-2 border-t border-[#E5E5EA]">
                  {chapter.description}
                </p>
              )}
            </div>

            {/* ============================================================ */}
            {/* SECTION 1: OFFICIAL PRESCRIBED LESSON READING TEXT           */}
            {/* ============================================================ */}
            {note?.lessonText && (
              <section id="section-lesson-text" className="scroll-mt-32 space-y-4">
                <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#E5E5EA] shadow-apple-sm space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F]">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                          Prescribed Lesson Text
                        </h2>
                        <span className="text-xs text-[#86868B] font-medium">
                          Official Reading Material • ~{readingTimeMinutes} min read ({note.lessonText.split(/\s+/).length} words)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Font Size Toggle */}
                      <div className="flex items-center bg-[#F5F5F7] rounded-full p-0.5 border border-[#E5E5EA] text-xs">
                        <button
                          onClick={() => setReadingTextFontSize('base')}
                          className={`px-3 py-1 rounded-full font-semibold transition-all ${
                            readingTextFontSize === 'base' ? 'bg-white text-[#1D1D1F] shadow-apple-sm' : 'text-[#86868B]'
                          }`}
                        >
                          A
                        </button>
                        <button
                          onClick={() => setReadingTextFontSize('lg')}
                          className={`px-3 py-1 rounded-full font-semibold transition-all ${
                            readingTextFontSize === 'lg' ? 'bg-white text-[#1D1D1F] shadow-apple-sm' : 'text-[#86868B]'
                          }`}
                        >
                          A+
                        </button>
                      </div>

                      <button
                        onClick={() => setIsReadingTextCollapsed(!isReadingTextCollapsed)}
                        className="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold border border-[#E5E5EA] transition-colors"
                      >
                        {isReadingTextCollapsed ? 'Expand Text' : 'Collapse Text'}
                      </button>
                    </div>
                  </div>

                  {!isReadingTextCollapsed && (
                    <article
                      className={`bg-[#F5F5F7] rounded-2xl p-6 sm:p-8 border border-[#E5E5EA] text-[#1D1D1F] leading-[1.85] space-y-5 whitespace-pre-line ${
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
                  <div className="bg-[#F5F5F7] rounded-2xl p-7 sm:p-8 border border-[#E5E5EA] space-y-2">
                    <div className="flex items-center space-x-2 text-[#0071E3]">
                      <Lightbulb className="w-4 h-4" />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        Lesson Summary & Key Concepts
                      </span>
                    </div>
                    <p className="text-[17px] sm:text-[18px] text-[#1D1D1F] leading-[1.8] font-normal">
                      {note.summary}
                    </p>
                  </div>
                )}

                {/* Main Themes */}
                {note.mainThemes && note.mainThemes.length > 0 && (
                  <div className="bg-white rounded-2xl p-7 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                      Core Themes & Main Ideas
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {note.mainThemes.map((theme, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] flex items-start space-x-3"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <p className="text-[15px] sm:text-[16px] text-[#1D1D1F] leading-relaxed">
                            {theme}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Figures */}
                {note.keyCharactersOrFigures && note.keyCharactersOrFigures.length > 0 && (
                  <div className="bg-white rounded-2xl p-7 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                      Key Figures & Historical / Literary Personalities
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {note.keyCharactersOrFigures.map((fig, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[15px] font-bold text-[#1D1D1F]">
                              {fig.name}
                            </span>
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white text-[#6E6E73] font-medium border border-[#E5E5EA]">
                              {fig.role}
                            </span>
                          </div>
                          <p className="text-sm text-[#6E6E73] leading-relaxed">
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
                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E5EA] shadow-apple-sm space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F]">
                        <BookCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                          Textbook Exercises & Solutions
                        </h2>
                        <span className="text-xs text-[#86868B] font-medium">
                          Showing {filteredQuestions.length} of {allChapterQuestions.length} Solved Questions
                        </span>
                      </div>
                    </div>

                    {/* Show All Answers / Hide All Answers Control */}
                    <button
                      onClick={toggleAllAnswers}
                      className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#D2D2D7] transition-colors flex items-center gap-1.5"
                    >
                      {allExpanded ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{allExpanded ? 'Hide all answers' : 'Show all answers'}</span>
                    </button>
                  </div>

                  {/* Filter Pills for Exercises */}
                  {exercises.length > 1 && (
                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider block">
                        Select Exercise:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setSelectedExercise('all')}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                            selectedExercise === 'all'
                              ? 'bg-[#1D1D1F] text-white'
                              : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
                          }`}
                        >
                          All Exercises ({allChapterQuestions.length})
                        </button>
                        {exercises.map((ex) => (
                          <button
                            key={ex.exerciseNumber}
                            onClick={() => setSelectedExercise(ex.exerciseNumber)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                              selectedExercise === ex.exerciseNumber
                                ? 'bg-[#0071E3] text-white'
                                : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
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
                        <label className="text-[11px] font-semibold uppercase text-[#86868B] block mb-1">
                          Section / Activity Type
                        </label>
                        <select
                          value={selectedType}
                          onChange={(e) => setSelectedType(e.target.value)}
                          className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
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
                      <label className="text-[11px] font-semibold uppercase text-[#86868B] block mb-1">
                        Search in this Lesson
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search questions or answers..."
                          className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl pl-8 pr-3 py-2 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                        >
                        </input>
                        <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-2.5 top-2.5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* List of Question & Answer Cards */}
                {filteredQuestions.length === 0 ? (
                  <div className="bg-white rounded-2xl p-8 border border-[#E5E5EA] text-center space-y-3">
                    <p className="text-sm text-[#6E6E73]">No questions match your current filter.</p>
                    <button
                      onClick={() => {
                        setSelectedExercise('all');
                        setSelectedType('all');
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 rounded-full bg-[#0071E3] text-white text-xs font-semibold"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredQuestions.map((q, qIdx) => {
                      const isExpanded = expandedQuestions.has(q.id);
                      return (
                        <div
                          key={q.id}
                          className="bg-white rounded-2xl border border-[#E5E5EA] p-6 sm:p-7 space-y-4 hover:border-[#D2D2D7] shadow-apple-sm transition-all"
                        >
                          {/* Question Top Metadata & Show/Hide Button */}
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                            <div className="flex flex-wrap items-center gap-2">
                              {q.sectionName && (
                                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] uppercase tracking-wider">
                                  {q.sectionName}
                                </span>
                              )}
                              {q.exerciseNumber && (
                                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                                  Ex {q.exerciseNumber}
                                </span>
                              )}
                              <span className="text-xs font-medium text-[#86868B]">
                                Question {q.questionNumber || qIdx + 1}{q.subQuestionNumber ? ` ${q.subQuestionNumber}` : ''}
                              </span>
                              {q.marks && (
                                <span className="text-xs font-medium text-[#86868B]">
                                  • {q.marks} Marks
                                </span>
                              )}
                            </div>

                            {/* Show Answer / Hide Answer Button */}
                            <button
                              onClick={() => toggleQuestion(q.id)}
                              aria-expanded={isExpanded}
                              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                                isExpanded
                                  ? 'bg-[#E5E5EA] text-[#1D1D1F]'
                                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#D2D2D7]'
                              }`}
                            >
                              <span>{isExpanded ? 'Hide Answer' : 'Show Answer'}</span>
                              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>
                          </div>

                          {/* Question Statement in Comfortable 18px+ Bold Font */}
                          <div className="text-[18px] sm:text-[19px] font-bold text-[#1D1D1F] leading-[1.6]">
                            <MathRenderer content={q.questionText} />
                          </div>

                          {/* Reference topic if available */}
                          {q.topicTitle && (
                            <p className="text-xs text-[#86868B] italic">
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
                                className="overflow-hidden pt-4 border-t border-[#E5E5EA] space-y-4"
                              >
                                {isLanguageSubject ? (
                                  /* LANGUAGE SUBJECT ANSWER FORMAT (Pure textbook paragraphs) */
                                  <div className="bg-[#F5F5F7] p-5 sm:p-6 rounded-2xl border border-[#E5E5EA] space-y-3">
                                    <span className="text-xs font-semibold text-[#0071E3] uppercase tracking-wider block">
                                      Answer & Comprehensive Explanation:
                                    </span>
                                    <div className="text-[17px] sm:text-[18px] text-[#1D1D1F] leading-[1.8] space-y-3">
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
                                  /* SCIENCE / NUMERICAL SUBJECT ANSWER FORMAT */
                                  <div className="space-y-4">
                                    {/* Given data & Objective */}
                                    {(q.givenData?.length || q.toCalculateOrProve) && (
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                        {q.givenData && q.givenData.length > 0 && (
                                          <div className="bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E5E5EA]">
                                            <span className="font-semibold text-[#86868B] uppercase text-xs block mb-1">
                                              Given Data:
                                            </span>
                                            <ul className="space-y-1 text-[#1D1D1F]">
                                              {q.givenData.map((g, gIdx) => (
                                                <li key={gIdx}>• <MathRenderer content={g} /></li>
                                              ))}
                                            </ul>
                                          </div>
                                        )}

                                        {q.toCalculateOrProve && (
                                          <div className="bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E5E5EA]">
                                            <span className="font-semibold text-[#86868B] uppercase text-xs block mb-1">
                                              Target / To Prove:
                                            </span>
                                            <p className="text-[#1D1D1F]">
                                              <MathRenderer content={q.toCalculateOrProve} />
                                            </p>
                                          </div>
                                        )}
                                      </div>
                                    )}

                                    {/* Formula Used */}
                                    {q.relevantFormula && (
                                      <div className="bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E5E5EA] text-sm">
                                        <span className="font-semibold text-[#0071E3] uppercase text-xs block mb-1">
                                          Formula Applied:
                                        </span>
                                        <MathRenderer content={`$$${q.relevantFormula}$$`} />
                                      </div>
                                    )}

                                    {/* Step-by-step calculation */}
                                    {q.intermediateSteps && q.intermediateSteps.length > 0 && (
                                      <div className="bg-[#F5F5F7] p-4 sm:p-5 rounded-2xl border border-[#E5E5EA] space-y-2.5">
                                        <span className="font-semibold text-[#1D1D1F] uppercase text-xs block">
                                          Step-by-Step Working:
                                        </span>
                                        <div className="space-y-2 text-[17px] sm:text-[18px] text-[#1D1D1F] leading-[1.8]">
                                          {q.intermediateSteps.map((step, sIdx) => (
                                            <div key={sIdx} className="bg-white p-3 rounded-xl border border-[#E5E5EA]">
                                              <MathRenderer content={step} />
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}

                                    {/* Final Answer Banner */}
                                    {q.finalAnswer && (
                                      <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#D2D2D7] text-sm sm:text-base font-bold text-[#1D1D1F]">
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
                <div className="bg-[#F5F5F7] rounded-2xl p-7 sm:p-8 border border-[#E5E5EA] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3.5">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#1D1D1F]" />
                      <h2 className="text-xl font-bold text-[#1D1D1F]">
                        High-Yield Exam Focus Questions ({chapterImportantQuestions.length})
                      </h2>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#6E6E73] border border-[#E5E5EA]">
                      CDC Spec Grid Verified
                    </span>
                  </div>

                  <p className="text-sm text-[#6E6E73] leading-relaxed">
                    High-probability exam questions curated specifically for {chapter.lessonTitle || chapter.title}.
                  </p>

                  <div className="space-y-4">
                    {chapterImportantQuestions.map((iq) => {
                      const isExpanded = expandedImportantId === iq.id;
                      return (
                        <div
                          key={iq.id}
                          className="bg-white rounded-xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#1D1D1F] text-white">
                                NEB Priority
                              </span>
                              {(iq.frequencyLabel || iq.examFrequency) && (
                                <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#F5F5F7] text-[#6E6E73]">
                                  {iq.frequencyLabel || iq.examFrequency}
                                </span>
                              )}
                              {iq.marks && (
                                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#F5F5F7] text-[#1D1D1F]">
                                  {iq.marks} Marks
                                </span>
                              )}
                            </div>

                            <button
                              onClick={() => setExpandedImportantId(isExpanded ? null : iq.id)}
                              className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA] flex items-center gap-1 transition-colors"
                            >
                              <span>{isExpanded ? 'Hide Solution' : 'View Answer Key'}</span>
                              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>
                          </div>

                          <h3 className="text-[18px] sm:text-[19px] font-bold text-[#1D1D1F] leading-[1.6]">
                            <MathRenderer content={iq.questionText} />
                          </h3>

                          {iq.defensibleBasis && (
                            <p className="text-xs text-[#6E6E73] italic bg-[#F5F5F7] p-2.5 rounded-lg">
                              Exam Rationale: {iq.defensibleBasis}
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
                                className="overflow-hidden pt-3 border-t border-[#E5E5EA] space-y-3"
                              >
                                {iq.keyPointsNeededForFullMarks && iq.keyPointsNeededForFullMarks.length > 0 && (
                                  <div className="bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E5E5EA] text-xs">
                                    <span className="font-semibold text-[#1D1D1F] uppercase text-[11px] block mb-1">
                                      Key Criteria Needed for Full Marks:
                                    </span>
                                    <ul className="space-y-1 text-[#6E6E73]">
                                      {iq.keyPointsNeededForFullMarks.map((pt, pIdx) => (
                                        <li key={pIdx}>✓ <MathRenderer content={pt} /></li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                                <div className="bg-[#F5F5F7] p-4 rounded-xl border border-[#E5E5EA] text-[17px] sm:text-[18px] text-[#1D1D1F] leading-[1.8] whitespace-pre-line">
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
                  <div className="bg-white rounded-2xl p-7 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-4">
                    <h2 className="text-xl font-bold text-[#1D1D1F]">
                      Quick Revision Takeaways
                    </h2>
                    <ul className="space-y-2.5 text-base sm:text-[17px] text-[#1D1D1F] leading-relaxed">
                      {note.quickRevisionPoints.map((pt, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2.5 shrink-0" />
                          <span><MathRenderer content={pt} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {note.commonMistakesToAvoid?.length > 0 && (
                  <div className="bg-[#F5F5F7] rounded-2xl p-7 sm:p-8 border border-[#E5E5EA] space-y-4">
                    <h2 className="text-xl font-bold text-[#1D1D1F]">
                      Common Exam Pitfalls to Avoid
                    </h2>
                    <div className="space-y-3">
                      {note.commonMistakesToAvoid.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-white p-4 rounded-xl border border-[#E5E5EA] text-sm space-y-1"
                        >
                          <p className="text-[#1D1D1F] font-semibold">
                            ⚠️ Common Error: {item.mistake}
                          </p>
                          <p className="text-[#6E6E73]">
                            ✓ Correct Approach: {item.correction}
                          </p>
                          {item.why && (
                            <p className="text-[#86868B] text-xs italic">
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
            <div className="pt-6 border-t border-[#E5E5EA] flex flex-col sm:flex-row items-center justify-between gap-4">
              {prevChapter ? (
                <Link
                  href={`/subjects/${subject.id}/chapters/${prevChapter.id}`}
                  className="w-full sm:w-auto flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#E5E5EA] hover:border-[#D2D2D7] hover:shadow-apple-card transition-all group"
                >
                  <ArrowLeft className="w-4 h-4 text-[#6E6E73] group-hover:-translate-x-1 transition-transform" />
                  <div className="text-left">
                    <span className="text-[11px] font-semibold text-[#86868B] block uppercase tracking-wider">
                      Previous Lesson
                    </span>
                    <span className="text-sm font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors line-clamp-1">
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
                  className="w-full sm:w-auto flex items-center justify-end gap-3 p-4 rounded-2xl bg-white border border-[#E5E5EA] hover:border-[#D2D2D7] hover:shadow-apple-card transition-all group sm:ml-auto"
                >
                  <div className="text-right">
                    <span className="text-[11px] font-semibold text-[#86868B] block uppercase tracking-wider">
                      Next Lesson
                    </span>
                    <span className="text-sm font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors line-clamp-1">
                      {nextChapter.lessonTitle || nextChapter.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6E6E73] group-hover:translate-x-1 transition-transform" />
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
              className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-white rounded-t-3xl border-t border-[#E5E5EA] shadow-apple-elevated flex flex-col overflow-hidden"
            >
              <div className="p-4 border-b border-[#E5E5EA] flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#0071E3] uppercase tracking-wider block">
                    {subject.name}
                  </span>
                  <h3 className="text-base font-bold text-[#1D1D1F]">
                    Select Lesson ({subjectChapters.length})
                  </h3>
                </div>
                <button
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="p-2 rounded-full bg-[#F5F5F7] text-[#6E6E73]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-4 space-y-4">
                {chaptersByUnit.map((unitGroup) => (
                  <div key={unitGroup.unitNumber} className="space-y-2">
                    <span className="text-xs font-semibold text-[#86868B] uppercase tracking-wider block px-1">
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
                                ? 'bg-[#0071E3] text-white font-semibold'
                                : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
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
