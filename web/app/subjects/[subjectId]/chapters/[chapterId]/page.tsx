'use client';

export const runtime = 'edge';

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
  Star,
  Users,
  Compass,
  Bookmark,
  Share2,
  Type,
  ListOrdered,
  Award,
} from 'lucide-react';

type TabType = 'all' | 'notes' | 'text' | 'solutions' | 'important' | 'quiz' | 'flashcards';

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

  // Determine initial tab: 'all' provides the comprehensive All-in-One experience requested
  const urlTab = searchParams?.get('tab') as TabType;
  const defaultTab: TabType = urlTab || 'all';

  const initialExercise = searchParams?.get('exercise') || 'all';
  const initialTopic = searchParams?.get('topic') || 'all';
  const initialType = searchParams?.get('type') || 'all';

  const [activeTab, setActiveTab] = useState<TabType>(defaultTab);
  const [selectedExercise, setSelectedExercise] = useState<string>(initialExercise);
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic);
  const [selectedType, setSelectedType] = useState<string>(initialType);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);
  const [expandedImportantId, setExpandedImportantId] = useState<string | null>(null);
  const [readingTextFontSize, setReadingTextFontSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [isReadingTextCollapsed, setIsReadingTextCollapsed] = useState<boolean>(false);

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

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    updateUrlParams({ tab: tab === 'all' ? undefined : tab });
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

  // Filter questions strictly within this chapter
  const filteredQuestions = useMemo(() => {
    return dataStore.getQuestions({
      chapterId,
      exercise: selectedExercise !== 'all' ? selectedExercise : undefined,
      topic: selectedTopic !== 'all' ? selectedTopic : undefined,
      type: selectedType !== 'all' ? (selectedType as any) : undefined,
      searchQuery: searchQuery || undefined,
    });
  }, [chapterId, selectedExercise, selectedTopic, selectedType, searchQuery]);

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
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-nepal-navy">Chapter not found.</h2>
        <Link href="/subjects" className="text-nepal-teal text-xs mt-2 inline-block underline">
          Return to Subjects
        </Link>
      </div>
    );
  }

  // Estimated reading time for lesson text
  const readingTimeMinutes = note?.lessonText
    ? Math.max(1, Math.ceil(note.lessonText.split(/\s+/).length / 180))
    : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Strict Hierarchy Breadcrumbs */}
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

      {/* Lesson / Chapter Reader Master Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
              {chapter.unitTitle
                ? `Unit ${chapter.unitNumber} • Lesson ${chapter.lessonNumber || chapter.number}`
                : `Unit ${chapter.number}`} • Class {subject.grade}
            </span>
            <span className="text-xs text-gray-500 font-medium">
              {subject.name} ({subject.code})
            </span>
            {chapter.unitTitle && (
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cream-100 text-nepal-navy font-semibold">
                Unit Theme: {chapter.unitTitle}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <BookmarkButton
              resourceId={note?.id || chapter.id}
              resourceType="notes"
              title={`${subject.name} - ${chapter.unitTitle ? `Unit ${chapter.unitNumber} L${chapter.lessonNumber || chapter.number}` : `Ch ${chapter.number}`}: ${chapter.title}`}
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
          <h1 className="text-2xl sm:text-4xl font-extrabold text-nepal-navy tracking-tight">
            {chapter.title}
          </h1>
          {chapter.nepaliTitle && (
            <p className="text-sm font-semibold text-gray-500 mt-1">
              {chapter.nepaliTitle}
            </p>
          )}
        </div>

        {/* View Switcher Tabs Bar */}
        <div className="pt-3 border-t border-cream-200 flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => handleTabChange('all')}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'all'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Complete All-in-One Lesson</span>
          </button>

          {note?.lessonText && (
            <button
              onClick={() => handleTabChange('text')}
              className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'text'
                  ? 'bg-nepal-teal text-white shadow-soft'
                  : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Lesson Reading Text</span>
            </button>
          )}

          <button
            onClick={() => handleTabChange('notes')}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'notes'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Summary & Themes</span>
          </button>

          <button
            onClick={() => handleTabChange('solutions')}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'solutions'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <BookCheck className="w-3.5 h-3.5" />
            <span>Solved Exercises ({allChapterQuestions.length})</span>
          </button>

          {chapterImportantQuestions.length > 0 && (
            <button
              onClick={() => handleTabChange('important')}
              className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'important'
                  ? 'bg-amber-600 text-white shadow-soft'
                  : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>Important Questions ({chapterImportantQuestions.length})</span>
            </button>
          )}

          <button
            onClick={() => handleTabChange('quiz')}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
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
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'flashcards'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Flashcards ({flashcards.length})</span>
          </button>
        </div>
      </div>

      {/* QUICK JUMP ANCHOR NAV (Only shown in Complete All-in-One view) */}
      {activeTab === 'all' && (
        <div className="sticky top-16 z-20 bg-cream-50/95 backdrop-blur-md border border-cream-300 rounded-2xl p-2.5 shadow-sm flex items-center gap-2 overflow-x-auto text-[11px] font-bold">
          <span className="text-gray-400 uppercase tracking-wider pl-1 shrink-0 flex items-center gap-1">
            <Compass className="w-3 h-3 text-nepal-teal" /> Quick Jump:
          </span>
          {note?.lessonText && (
            <a
              href="#section-lesson-text"
              className="px-2.5 py-1 rounded-lg bg-white border border-cream-200 text-nepal-navy hover:text-nepal-teal hover:border-nepal-teal shrink-0 transition-all"
            >
              📜 Reading Text
            </a>
          )}
          <a
            href="#section-summary-themes"
            className="px-2.5 py-1 rounded-lg bg-white border border-cream-200 text-nepal-navy hover:text-nepal-teal hover:border-nepal-teal shrink-0 transition-all"
          >
            💡 Summary & Themes
          </a>
          {note?.keyCharactersOrFigures && note.keyCharactersOrFigures.length > 0 && (
            <a
              href="#section-figures"
              className="px-2.5 py-1 rounded-lg bg-white border border-cream-200 text-nepal-navy hover:text-nepal-teal hover:border-nepal-teal shrink-0 transition-all"
            >
              👥 Figures & Context
            </a>
          )}
          <a
            href="#section-exercises-solutions"
            className="px-2.5 py-1 rounded-lg bg-white border border-cream-200 text-nepal-navy hover:text-nepal-teal hover:border-nepal-teal shrink-0 transition-all"
          >
            ✍️ Solved Q&A ({allChapterQuestions.length})
          </a>
          {chapterImportantQuestions.length > 0 && (
            <a
              href="#section-important-questions"
              className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 hover:bg-amber-100 shrink-0 transition-all"
            >
              ⭐ Important Exam Qs ({chapterImportantQuestions.length})
            </a>
          )}
          <a
            href="#section-revision-pitfalls"
            className="px-2.5 py-1 rounded-lg bg-white border border-cream-200 text-nepal-navy hover:text-nepal-teal hover:border-nepal-teal shrink-0 transition-all"
          >
            ⚡ Revision & Pitfalls
          </a>
          <a
            href="#section-practice-quiz"
            className="px-2.5 py-1 rounded-lg bg-white border border-cream-200 text-nepal-navy hover:text-nepal-teal hover:border-nepal-teal shrink-0 transition-all"
          >
            🎯 Quiz & Recall
          </a>
        </div>
      )}

      {/* ============================================================ */}
      {/* 1. LESSON READING TEXT SECTION (Authentic Prescribed Text)    */}
      {/* ============================================================ */}
      {(activeTab === 'all' || activeTab === 'text') && note?.lessonText && (
        <section id="section-lesson-text" className="space-y-4 scroll-mt-28">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-nepal-teal" />
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-nepal-navy">
                    Official Prescribed Lesson Text: {chapter.lessonTitle || chapter.title}
                  </h2>
                  <span className="text-[11px] text-gray-500 font-medium">
                    CDC Prescribed Reading Curriculum • Approx. {readingTimeMinutes} min read ({note.lessonText.split(/\s+/).length} words)
                  </span>
                </div>
              </div>

              {/* Font Size Selector & Collapse Button */}
              <div className="flex items-center space-x-2 text-xs">
                <div className="flex items-center bg-cream-100 rounded-lg p-0.5 border border-cream-200">
                  <button
                    onClick={() => setReadingTextFontSize('sm')}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      readingTextFontSize === 'sm' ? 'bg-white text-nepal-navy shadow-xs' : 'text-gray-500'
                    }`}
                  >
                    A-
                  </button>
                  <button
                    onClick={() => setReadingTextFontSize('base')}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      readingTextFontSize === 'base' ? 'bg-white text-nepal-navy shadow-xs' : 'text-gray-500'
                    }`}
                  >
                    A
                  </button>
                  <button
                    onClick={() => setReadingTextFontSize('lg')}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      readingTextFontSize === 'lg' ? 'bg-white text-nepal-navy shadow-xs' : 'text-gray-500'
                    }`}
                  >
                    A+
                  </button>
                </div>
                <button
                  onClick={() => setIsReadingTextCollapsed(!isReadingTextCollapsed)}
                  className="px-2.5 py-1 rounded-lg bg-cream-100 hover:bg-cream-200 text-nepal-slate text-xs font-semibold"
                >
                  {isReadingTextCollapsed ? 'Expand Text' : 'Collapse Text'}
                </button>
              </div>
            </div>

            {!isReadingTextCollapsed && (
              <article
                className={`bg-cream-50/60 rounded-2xl p-6 sm:p-8 border border-cream-200 leading-relaxed text-nepal-navy font-serif space-y-4 whitespace-pre-line ${
                  readingTextFontSize === 'sm'
                    ? 'text-xs sm:text-sm'
                    : readingTextFontSize === 'lg'
                    ? 'text-base sm:text-lg'
                    : 'text-sm sm:text-base'
                }`}
              >
                {note.lessonText}
              </article>
            )}
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* 2. SUMMARY, MAIN THEMES & FIGURES                            */}
      {/* ============================================================ */}
      {(activeTab === 'all' || activeTab === 'notes') && note && (
        <section id="section-summary-themes" className="space-y-6 scroll-mt-28">
          {/* Chapter Summary & Objectives */}
          <div className="bg-gradient-to-r from-nepal-teal/10 via-emerald-50/60 to-white rounded-3xl p-6 border border-nepal-teal/30 space-y-2">
            <div className="flex items-center space-x-2 text-nepal-teal">
              <Lightbulb className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Lesson Summary & Pedagogical Objectives
              </span>
            </div>
            <p className="text-xs sm:text-sm text-nepal-navy leading-relaxed font-medium">
              {note.summary}
            </p>
          </div>

          {/* Main Ideas / Themes Grid */}
          {note.mainThemes && note.mainThemes.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-bold text-nepal-navy">
                  Core Themes & Main Ideas
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {note.mainThemes.map((theme, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-cream-50/70 border border-cream-200 flex items-start space-x-3"
                  >
                    <span className="w-6 h-6 rounded-lg bg-nepal-teal text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-nepal-navy font-medium leading-relaxed">
                      {theme}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Characters or Figures */}
          {note.keyCharactersOrFigures && note.keyCharactersOrFigures.length > 0 && (
            <div id="section-figures" className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4 scroll-mt-28">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-indigo-600" />
                <h2 className="text-lg font-bold text-nepal-navy">
                  Key Figures & Historical/Literary Characters
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {note.keyCharactersOrFigures.map((fig, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-indigo-50/40 border border-indigo-100 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-indigo-900">
                        {fig.name}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-semibold">
                        {fig.role}
                      </span>
                    </div>
                    <p className="text-xs text-indigo-950/80 leading-relaxed">
                      {fig.significance}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pedagogical Introduction */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
            <h2 className="text-lg font-bold text-nepal-navy">
              1. Pedagogical Overview & Context
            </h2>
            <div className="text-xs sm:text-sm text-nepal-slate leading-relaxed space-y-2">
              <MathRenderer content={note.introduction} />
            </div>
          </div>

          {/* Curriculum Sections */}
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

          {/* Definitions & Terminology */}
          {note.definitions.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
              <h2 className="text-lg font-bold text-nepal-navy">
                Core Definitions & Vocabulary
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

          {/* Formulas (if Math/Science) */}
          {note.formulas.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
              <h2 className="text-lg font-bold text-nepal-navy">
                Essential Formulas & Principles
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
        </section>
      )}

      {/* ============================================================ */}
      {/* 3. DEDICATED CHAPTER EXERCISE SOLUTIONS SECTION              */}
      {/* ============================================================ */}
      {(activeTab === 'all' || activeTab === 'solutions') && (
        <section id="section-exercises-solutions" className="space-y-6 scroll-mt-28">
          {/* Chapter Exercise & Topic Filter Controls */}
          <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
              <div className="flex items-center space-x-2">
                <BookCheck className="w-5 h-5 text-nepal-teal" />
                <h2 className="text-base sm:text-lg font-bold text-nepal-navy">
                  Textbook Exercises & Solved Questions
                </h2>
              </div>
              <span className="text-xs font-bold text-nepal-teal">
                Showing {filteredQuestions.length} of {allChapterQuestions.length} Questions
              </span>
            </div>

            {/* Exercise Selector Buttons */}
            {exercises.length > 0 && (
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                  Filter by Exercise:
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

            {/* Secondary Filters: Question Type / Section, Topic, Contextual Search */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {/* Question Type Filter */}
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
                  Section / Question Type
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => handleTypeChange(e.target.value)}
                  className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 text-xs font-medium text-nepal-navy focus:outline-none"
                >
                  <option value="all">All Question Types ({allChapterQuestions.length})</option>
                  {availableTypes.map((t) => (
                    <option key={t} value={t}>
                      {getQuestionTypeLabel(t)} ({allChapterQuestions.filter((q) => q.type === t).length})
                    </option>
                  ))}
                </select>
              </div>

              {/* Topic Filter */}
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
                  Curriculum Topic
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

              {/* Contextual In-Lesson Search */}
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
                  Search in this Lesson
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search question or answer..."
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
                No solutions found matching the selected filter.
              </h3>
              <p className="text-xs text-gray-500">
                Try selecting "All Exercises" or resetting the search filter.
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
                Reset Lesson Filters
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
                        {q.sectionName && (
                          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-md bg-cream-100 text-nepal-navy uppercase tracking-wider">
                            {q.sectionName}
                          </span>
                        )}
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
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 uppercase">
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
                                  Given / Context:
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
                                  Objective / Task:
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

                        {/* Intermediate Steps / Detailed Explanation */}
                        <div className="space-y-2 bg-cream-50/50 p-4 rounded-2xl border border-cream-200 text-xs">
                          <span className="font-bold text-nepal-navy uppercase text-[10px] block">
                            Step-by-Step Working / Comprehensive Model Answer:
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
        </section>
      )}

      {/* ============================================================ */}
      {/* 4. HIGH-YIELD IMPORTANT QUESTIONS (Lesson-Specific)          */}
      {/* ============================================================ */}
      {(activeTab === 'all' || activeTab === 'important') && chapterImportantQuestions.length > 0 && (
        <section id="section-important-questions" className="space-y-4 scroll-mt-28">
          <div className="bg-gradient-to-r from-amber-500/10 via-amber-50/60 to-white rounded-3xl p-6 border border-amber-300 shadow-soft space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/60 pb-3">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-amber-600 fill-amber-500" />
                <h2 className="text-base sm:text-lg font-bold text-amber-950">
                  High-Yield Lesson Important Questions & NEB Exam Focus ({chapterImportantQuestions.length})
                </h2>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 uppercase tracking-wider">
                CDC Spec Grid Verified
              </span>
            </div>

            <p className="text-xs text-amber-900/80 leading-relaxed font-medium">
              These high-yield questions are curated strictly for {chapter.lessonTitle || chapter.title} based on past NEB board examinations and official CDC specification grids.
            </p>

            <div className="space-y-3.5">
              {chapterImportantQuestions.map((iq) => {
                const isExpanded = expandedImportantId === iq.id;
                return (
                  <div
                    key={iq.id}
                    className="bg-white rounded-2xl p-5 border border-amber-200 shadow-xs space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500 text-white uppercase tracking-wider">
                          NEB Priority Question
                        </span>
                        {(iq.frequencyLabel || iq.examFrequency) && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-cream-100 text-nepal-navy">
                            {iq.frequencyLabel || iq.examFrequency}
                          </span>
                        )}
                        {iq.marks && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                            {iq.marks} Marks
                          </span>
                        )}
                        <span className="text-[10px] font-medium text-gray-400 uppercase">
                          {iq.category?.replace(/_/g, ' ') || 'Exam Focus'}
                        </span>
                      </div>

                      <button
                        onClick={() => setExpandedImportantId(isExpanded ? null : iq.id)}
                        className="text-xs font-bold text-amber-700 hover:underline flex items-center gap-1"
                      >
                        <span>{isExpanded ? 'Hide Solution' : 'View Model Solution'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <h3 className="text-sm font-bold text-nepal-navy leading-relaxed">
                      <MathRenderer content={iq.questionText} />
                    </h3>

                    {iq.defensibleBasis && (
                      <p className="text-[11px] text-gray-500 italic bg-amber-50/50 p-2.5 rounded-xl border border-amber-100">
                        🎯 <strong>Exam Rationale:</strong> {iq.defensibleBasis}
                      </p>
                    )}

                    {isExpanded && (
                      <div className="pt-3 border-t border-cream-200 space-y-3 animate-in fade-in duration-150">
                        {iq.keyPointsNeededForFullMarks && iq.keyPointsNeededForFullMarks.length > 0 && (
                          <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-200 text-xs">
                            <span className="font-bold text-amber-900 uppercase text-[10px] block mb-1">
                              Key Points Needed for Full Marks:
                            </span>
                            <ul className="space-y-1 text-amber-950">
                              {iq.keyPointsNeededForFullMarks.map((pt, pIdx) => (
                                <li key={pIdx}>✓ <MathRenderer content={pt} /></li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div>
                          <span className="text-[11px] font-bold text-nepal-teal uppercase tracking-wider block mb-1">
                            Model Answer & Complete Solution:
                          </span>
                          <div className="bg-cream-50 p-4 rounded-xl border border-cream-200 text-xs text-nepal-slate leading-relaxed whitespace-pre-line">
                            <MathRenderer content={iq.fullVerifiedAnswer || iq.solutionSummary} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* 5. QUICK REVISION SHEET & COMMON MISTAKES                    */}
      {/* ============================================================ */}
      {(activeTab === 'all' || activeTab === 'notes') && note && (
        <section id="section-revision-pitfalls" className="space-y-6 scroll-mt-28">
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
        </section>
      )}

      {/* ============================================================ */}
      {/* 6. PRACTICE QUIZ & FLASHCARDS SECTION                        */}
      {/* ============================================================ */}
      {(activeTab === 'all' || activeTab === 'quiz' || activeTab === 'flashcards') && (
        <section id="section-practice-quiz" className="space-y-6 scroll-mt-28">
          {(activeTab === 'all' || activeTab === 'quiz') && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
              <div className="flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-nepal-teal" />
                <h2 className="text-lg font-bold text-nepal-navy">
                  Practice Interactive Quiz: {chapter.lessonTitle || chapter.title}
                </h2>
              </div>
              <QuizPlayer questions={allChapterQuestions} quizTitle={chapter.lessonTitle || chapter.title} />
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'flashcards') && flashcards.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-nepal-teal" />
                <h2 className="text-lg font-bold text-nepal-navy">
                  Active Recall Flashcards ({flashcards.length})
                </h2>
              </div>
              <FlashcardDeck cards={flashcards} />
            </div>
          )}
        </section>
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
