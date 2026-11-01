'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  FileText,
  HelpCircle,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Clock,
  BookCheck,
  ListOrdered,
  ChevronDown,
  ChevronUp,
  Share2,
  Copy,
  Check,
  Award,
  Layers,
  Feather,
  Globe,
  Compass,
} from 'lucide-react';
import { Breadcrumb } from './Breadcrumb';
import { MathRenderer } from './MathRenderer';
import { EnglishLessonVisual } from './EnglishVisuals';
import { GRADE12_ENGLISH_CHAPTERS } from '../../shared/data/grade12EnglishCurriculum';
import { GRADE12_ENGLISH_NOTES } from '../../shared/data/grade12EnglishNotes';
import { GRADE12_ENGLISH_QUESTIONS } from '../../shared/data/grade12EnglishQuestions';
import { GRADE12_ENGLISH_IMPORTANT_QUESTIONS } from '../../shared/data/grade12EnglishImportantQuestions';
import { Chapter, ChapterNote, SolvedQuestion, ImportantQuestion } from '../../shared/types';

interface EnglishLessonHubProps {
  chapterId: string;
}

export function EnglishLessonHub({ chapterId }: EnglishLessonHubProps) {
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');
  const [isTocOpen, setIsTocOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('sec-overview');
  const [copied, setCopied] = useState(false);

  // Lookup chapter metadata
  const chapter: Chapter | undefined = useMemo(() => {
    return GRADE12_ENGLISH_CHAPTERS.find(
      (c) => c.id === chapterId || c.lessonNumber === parseInt(chapterId.replace('g12-eng-u0', '').replace('g12-eng-u', ''))
    );
  }, [chapterId]);

  // Lookup note for this chapter
  const note: ChapterNote | undefined = useMemo(() => {
    return GRADE12_ENGLISH_NOTES.find(
      (n) => n.chapterId === chapter?.id || (chapter && n.chapterId === chapter.id)
    );
  }, [chapter?.id]);

  // Lookup questions for this chapter
  const questions: SolvedQuestion[] = useMemo(() => {
    return GRADE12_ENGLISH_QUESTIONS.filter(
      (q) => q.chapterId === chapter?.id
    );
  }, [chapter?.id]);

  // Lookup important questions for this chapter
  const importantQs: ImportantQuestion[] = useMemo(() => {
    return GRADE12_ENGLISH_IMPORTANT_QUESTIONS.filter(
      (iq) => iq.chapterId === chapter?.id
    );
  }, [chapter?.id]);

  // Categorize questions into sections
  const vocabularyQuestions = useMemo(() => {
    return questions.filter((q) => q.type === 'vocabulary' || q.sectionName?.toLowerCase().includes('word'));
  }, [questions]);

  const grammarQuestions = useMemo(() => {
    return questions.filter((q) => q.type === 'grammar' || q.sectionName?.toLowerCase().includes('grammar'));
  }, [questions]);

  const writingQuestions = useMemo(() => {
    return questions.filter((q) => q.type === 'writing' || q.sectionName?.toLowerCase().includes('writing'));
  }, [questions]);

  const comprehensionQuestions = useMemo(() => {
    return questions.filter(
      (q) =>
        q.type !== 'vocabulary' &&
        q.type !== 'grammar' &&
        q.type !== 'writing' &&
        !q.sectionName?.toLowerCase().includes('word') &&
        !q.sectionName?.toLowerCase().includes('grammar') &&
        !q.sectionName?.toLowerCase().includes('writing')
    );
  }, [questions]);

  // Calculate previous and next chapters for seamless linear navigation
  const currentIndex = useMemo(() => {
    if (!chapter) return -1;
    return GRADE12_ENGLISH_CHAPTERS.findIndex((c) => c.id === chapter.id);
  }, [chapter]);

  const prevChapter = currentIndex > 0 ? GRADE12_ENGLISH_CHAPTERS[currentIndex - 1] : null;
  const nextChapter = currentIndex < GRADE12_ENGLISH_CHAPTERS.length - 1 ? GRADE12_ENGLISH_CHAPTERS[currentIndex + 1] : null;

  // Active section scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = [
        'sec-overview',
        'sec-visual',
        'sec-reading',
        'sec-vocabulary',
        'sec-grammar',
        'sec-writing',
        'sec-exercises',
        'sec-important',
      ];
      const scrollPos = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
      setIsTocOpen(false);
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!chapter) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-[#244A50]">Lesson Not Found</h2>
        <p className="text-[#59666B] text-base">The requested Grade 12 English chapter identifier ({chapterId}) could not be resolved.</p>
        <Link
          href="/subjects/g12-eng"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#35636A] text-white font-medium text-sm shadow-sm hover:bg-[#244A50] transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Return to Grade 12 English Overview</span>
        </Link>
      </div>
    );
  }

  const isLiterature = chapter.section?.toLowerCase().includes('literature') || chapter.categoryTitle !== undefined;
  const isPoem = chapter.categoryTitle?.toLowerCase().includes('poem') || chapter.id.includes('-pm-');
  const isPlay = chapter.categoryTitle?.toLowerCase().includes('play') || chapter.id.includes('-pl-');

  // Dynamic Table of Contents items
  const tocItems = [
    { id: 'sec-overview', label: '1. Overview & Context', icon: Compass },
    { id: 'sec-visual', label: '2. Concept & Animation', icon: Sparkles },
    { id: 'sec-reading', label: isLiterature ? '3. Literary Text & Themes' : '3. Reading & Analysis', icon: BookOpen },
    ...(vocabularyQuestions.length > 0 ? [{ id: 'sec-vocabulary', label: '4. Vocabulary & Lexicon', icon: Feather }] : []),
    ...(grammarQuestions.length > 0 ? [{ id: 'sec-grammar', label: '5. Grammar Mastery', icon: Layers }] : []),
    ...(writingQuestions.length > 0 ? [{ id: 'sec-writing', label: '6. Writing Tasks', icon: FileText }] : []),
    { id: 'sec-exercises', label: '7. Solved Questions', icon: HelpCircle },
    ...(importantQs.length > 0 ? [{ id: 'sec-important', label: '8. Important Questions', icon: Award }] : []),
  ];

  return (
    <div className="g12-english min-h-screen bg-[#F8F8F5] text-[#263238] font-sans pb-24 selection:bg-[#EAF2F1] selection:text-[#244A50]">
      {/* Top Breadcrumb & Control Bar */}
      <div className="sticky top-0 z-40 bg-[#F8F8F5]/95 backdrop-blur border-b border-[#DCE5E4] px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-hidden text-xs sm:text-sm">
            <Link
              href="/subjects/g12-eng"
              className="inline-flex items-center gap-1.5 font-medium text-[#35636A] hover:text-[#244A50] hover:underline transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Grade 12 English</span>
            </Link>
            <span className="text-[#78858A]">/</span>
            <span className="text-[#59666B] font-medium truncate">{chapter.lessonTitle || chapter.title}</span>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={() => setFontSize(fontSize === 'normal' ? 'large' : 'normal')}
              className="px-2.5 py-1 rounded-md text-xs font-medium border border-[#DCE5E4] bg-white text-[#244A50] hover:bg-[#EAF2F1] transition-colors"
              title="Toggle reading font size"
            >
              {fontSize === 'normal' ? 'Font: Standard' : 'Font: Large'}
            </button>
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border border-[#DCE5E4] bg-white text-[#244A50] hover:bg-[#EAF2F1] transition-colors"
              title="Copy lesson link"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Share'}</span>
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* =====================================================================
            LESSON HEADER CARD
            ===================================================================== */}
        <header className="rounded-3xl border border-[#DCE5E4] bg-white p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#EAF2F1] to-transparent rounded-bl-full pointer-events-none opacity-60" />
          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EAF2F1] text-[#244A50] border border-[#A8C7C7]">
                {chapter.section || (isLiterature ? 'Section II: Literature' : 'Section I: Language Development')}
              </span>
              {chapter.categoryTitle && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F5F0E8] text-[#B88746] border border-[#DCE5E4]">
                  {chapter.categoryTitle}
                </span>
              )}
              {chapter.unitTitle && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F8F8F5] text-[#59666B] border border-[#DCE5E4]">
                  Unit {chapter.unitNumber}: {chapter.unitTitle}
                </span>
              )}
              <span className="text-xs text-[#78858A] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {chapter.estimatedStudyTimeMinutes || 90} mins
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#244A50] tracking-tight leading-tight">
              {chapter.title}
            </h1>

            {chapter.description && (
              <p className="text-base sm:text-lg text-[#59666B] leading-relaxed max-w-4xl">
                {chapter.description}
              </p>
            )}

            {/* Quick stats pills */}
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-[#59666B]">
              <div className="flex items-center gap-1.5 bg-[#F8F8F5] px-3 py-1.5 rounded-lg border border-[#DCE5E4]">
                <HelpCircle className="w-4 h-4 text-[#35636A]" />
                <span>{questions.length} Solved Questions</span>
              </div>
              {importantQs.length > 0 && (
                <div className="flex items-center gap-1.5 bg-[#F8F8F5] px-3 py-1.5 rounded-lg border border-[#DCE5E4]">
                  <Award className="w-4 h-4 text-[#B88746]" />
                  <span>{importantQs.length} Important Exam Items</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 bg-[#F8F8F5] px-3 py-1.5 rounded-lg border border-[#DCE5E4]">
                <BookCheck className="w-4 h-4 text-emerald-600" />
                <span>100% CDC Verified</span>
              </div>
            </div>
          </div>
        </header>

        {/* =====================================================================
            IN-PAGE TABLE OF CONTENTS (CONTINUOUS SCROLL COMPASS)
            ===================================================================== */}
        <nav aria-label="Table of Contents" className="rounded-2xl border border-[#DCE5E4] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#35636A]" />
              <h2 className="text-base sm:text-lg font-bold text-[#244A50]">Lesson Contents Navigation</h2>
            </div>
            <button
              onClick={() => setIsTocOpen(!isTocOpen)}
              className="sm:hidden text-xs font-semibold text-[#35636A] flex items-center gap-1"
            >
              <span>{isTocOpen ? 'Collapse' : 'Expand'}</span>
              {isTocOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          <div className={`mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 ${isTocOpen ? 'block' : 'hidden sm:grid'}`}>
            {tocItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all text-left border ${
                    isActive
                      ? 'bg-[#35636A] text-white border-[#244A50] shadow-sm'
                      : 'bg-[#F8F8F5] text-[#244A50] border-[#DCE5E4] hover:bg-[#EAF2F1] hover:border-[#A8C7C7]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#35636A]'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* =====================================================================
            SECTION 1: OVERVIEW & CONTEXT
            ===================================================================== */}
        <section id="sec-overview" className="space-y-6 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">1</span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">Introduction & Academic Context</h2>
          </div>

          {/* Dedicated Academic Lesson Theme & Conceptual Nexus */}
          <div className="rounded-2xl border border-[#35636A] bg-gradient-to-br from-[#EAF2F1] via-[#FFFFFF] to-[#F5F0E8] p-6 sm:p-7 shadow-sm space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#35636A] text-white">
                {isLiterature ? 'Prescribed Literary Focus' : 'CDC Curriculum Subject Theme'}
              </span>
              <span className="text-xs font-semibold text-[#B88746] bg-[#FFFFFF] px-3 py-1 rounded-full border border-[#DCE5E4]">
                {isLiterature ? (chapter.categoryTitle || 'Literature') : `Unit ${chapter.unitNumber}: ${chapter.unitTitle}`}
              </span>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#244A50]">
                {isLiterature
                  ? `${chapter.lessonTitle || chapter.title} — Literary Themes & Explication`
                  : `${chapter.unitTitle}: Explorations through "${chapter.lessonTitle || chapter.title}"`}
              </h3>
              <p className="text-xs sm:text-sm text-[#59666B] mt-1 leading-relaxed">
                {isLiterature
                  ? `An in-depth critical inquiry into the central themes, stylistic motifs, character conflicts, and moral questions posed by ${chapter.author || 'the author'}.`
                  : `Connecting the macro curriculum theme of "${chapter.unitTitle}" with the contextual reading passage "${chapter.lessonTitle || chapter.title}", synthesizing linguistic development, critical inquiry, and communicative competence.`}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE5E4] bg-white p-6 sm:p-8 space-y-6 shadow-sm">
            {note?.introduction && (
              <div className="space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#35636A]">Context & Background</h3>
                <p className={`text-[#263238] leading-relaxed ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}>
                  {note.introduction}
                </p>
              </div>
            )}

            {note?.summary && (
              <div className="rounded-xl border border-[#A8C7C7] bg-[#EAF2F1]/50 p-5 space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#244A50] flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-[#B88746]" />
                  <span>Central Theme & Authorial Vision</span>
                </h3>
                <p className={`text-[#263238] leading-relaxed ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}>
                  {note.summary}
                </p>
              </div>
            )}

            {/* Key Characters / Figures if present */}
            {note?.keyCharactersOrFigures && note.keyCharactersOrFigures.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#35636A]">Key Dramatis Personae & Figures</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {note.keyCharactersOrFigures.map((char, cIdx) => (
                    <div key={cIdx} className="rounded-xl border border-[#DCE5E4] bg-[#F8F8F5] p-4 space-y-1">
                      <div className="font-bold text-[#244A50] text-sm sm:text-base">{char.name}</div>
                      <div className="text-xs font-semibold text-[#B88746]">{char.role}</div>
                      <p className="text-xs text-[#59666B] mt-1">{char.significance}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Main Themes */}
            {note?.mainThemes && note.mainThemes.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#35636A]">Core Thematic Pillars</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#263238]">
                  {note.mainThemes.map((th, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2 bg-[#F8F8F5] p-3 rounded-lg border border-[#DCE5E4]">
                      <CheckCircle2 className="w-4 h-4 text-[#35636A] shrink-0 mt-0.5" />
                      <span>{th}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* =====================================================================
            SECTION 2: MANDATORY INTERACTIVE VISUAL & EDUCATIONAL ANIMATION
            ===================================================================== */}
        <section id="sec-visual" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">2</span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">Interactive Educational Visual & Concept Flow</h2>
          </div>

          <EnglishLessonVisual chapterId={chapter.id} />
        </section>

        {/* =====================================================================
            SECTION 3: READING ANALYSIS & THEMES
            ===================================================================== */}
        {note?.sections && note.sections.length > 0 && (
          <section id="sec-reading" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">3</span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                {isLiterature ? 'Literary Text Analysis & Explication' : 'Reading Text Comprehension & Notes'}
              </h2>
            </div>

            <div className="space-y-6">
              {note.sections.map((sec, sIdx) => (
                <div key={sIdx} className="rounded-2xl border border-[#DCE5E4] bg-white p-6 sm:p-8 space-y-4 shadow-sm">
                  <h3 className="text-lg sm:text-xl font-bold text-[#244A50] border-b border-[#DCE5E4]/60 pb-2">
                    {sec.heading}
                  </h3>
                  <div
                    className={`text-[#263238] leading-relaxed space-y-4 ${
                      isPoem ? 'font-serif whitespace-pre-line italic text-base leading-loose bg-[#F8F8F5] p-5 rounded-xl border border-[#DCE5E4]' : ''
                    } ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}
                  >
                    <MathRenderer content={sec.content} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            SECTION 4: VOCABULARY & LEXICON (IF PRESENT IN CHAPTER)
            ===================================================================== */}
        {vocabularyQuestions.length > 0 && (
          <section id="sec-vocabulary" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">4</span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">Ways with Words: Vocabulary & Lexicon</h2>
            </div>

            <div className="space-y-6">
              {vocabularyQuestions.map((q, qIdx) => (
                <div key={q.id} className="rounded-2xl border border-[#DCE5E4] bg-white p-6 sm:p-8 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-[#EAF2F1] text-[#35636A] border border-[#A8C7C7]">
                      Vocabulary Exercise {qIdx + 1}
                    </span>
                    <span className="text-xs text-[#78858A]">Marks: {q.marks || 4}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#244A50]">
                    {q.questionText}
                  </h3>

                  <div className="rounded-xl border border-[#DCE5E4] bg-[#F8F8F5] p-5 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#35636A] block">
                      Answer & Lexical Breakdown:
                    </span>
                    <div className="text-xs sm:text-sm text-[#263238] leading-relaxed overflow-x-auto">
                      <MathRenderer content={q.finalAnswer} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            SECTION 5: GRAMMAR MASTERY (IF PRESENT IN CHAPTER)
            ===================================================================== */}
        {grammarQuestions.length > 0 && (
          <section id="sec-grammar" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">5</span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">Grammar & Structural Mastery</h2>
            </div>

            <div className="space-y-6">
              {grammarQuestions.map((q, qIdx) => (
                <div key={q.id} className="rounded-2xl border border-[#DCE5E4] bg-white p-6 sm:p-8 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-[#F5F0E8] text-[#B88746] border border-[#DCE5E4]">
                      Grammar Exercise {qIdx + 1}
                    </span>
                    <span className="text-xs text-[#78858A]">Marks: {q.marks || 5}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#244A50]">
                    {q.questionText}
                  </h3>

                  {q.intermediateSteps && q.intermediateSteps.length > 0 && (
                    <div className="rounded-lg bg-[#F8F8F5] p-3.5 border border-[#DCE5E4] space-y-1.5">
                      <span className="text-xs font-semibold text-[#59666B] block">Grammar Rules & Structural Clues:</span>
                      <ul className="text-xs text-[#59666B] space-y-1 list-disc list-inside">
                        {q.intermediateSteps.map((st, sIdx) => (
                          <li key={sIdx}>{st}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="rounded-xl border border-[#DCE5E4] bg-[#F8F8F5] p-5 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#35636A] block">
                      Answer & Solved Sentences:
                    </span>
                    <div className="text-xs sm:text-sm text-[#263238] leading-relaxed">
                      <MathRenderer content={q.finalAnswer} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            SECTION 6: WRITING TASKS (IF PRESENT IN CHAPTER)
            ===================================================================== */}
        {writingQuestions.length > 0 && (
          <section id="sec-writing" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">6</span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">Composition & Applied Writing</h2>
            </div>

            <div className="space-y-6">
              {writingQuestions.map((q, qIdx) => (
                <div key={q.id} className="rounded-2xl border border-[#DCE5E4] bg-white p-6 sm:p-8 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-[#EAF2F1] text-[#244A50] border border-[#A8C7C7]">
                      Writing Task {qIdx + 1}
                    </span>
                    <span className="text-xs text-[#78858A]">Marks: {q.marks || 7}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#244A50]">
                    {q.questionText}
                  </h3>

                  <div className="rounded-xl border border-[#DCE5E4] bg-[#F8F8F5] p-5 sm:p-7 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#35636A] block">
                      Model Composition & Authentic Layout:
                    </span>
                    <div className="text-xs sm:text-sm text-[#263238] leading-relaxed bg-white p-5 rounded-lg border border-[#DCE5E4]">
                      <MathRenderer content={q.finalAnswer} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            SECTION 7: TEXTBOOK SOLVED COMPREHENSION & CRITICAL QUESTIONS
            ===================================================================== */}
        <section id="sec-exercises" className="space-y-6 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">7</span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">Textbook Comprehension & Critical Interpretation</h2>
          </div>

          <div className="space-y-6">
            {comprehensionQuestions.map((q, qIdx) => (
              <div key={q.id} className="rounded-2xl border border-[#DCE5E4] bg-white p-6 sm:p-8 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-[#F8F8F5] text-[#244A50] border border-[#DCE5E4]">
                    Question {qIdx + 1}
                  </span>
                  <span className="text-xs text-[#78858A]">Type: {q.type}</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#244A50] leading-snug">
                  {q.questionText}
                </h3>

                {q.intermediateSteps && q.intermediateSteps.length > 0 && (
                  <div className="rounded-lg bg-[#F8F8F5] p-3 border border-[#DCE5E4] space-y-1">
                    <span className="text-xs font-semibold text-[#59666B] block">Guiding Analytical Steps:</span>
                    <ul className="text-xs text-[#59666B] space-y-0.5 list-disc list-inside">
                      {q.intermediateSteps.map((st, sIdx) => (
                        <li key={sIdx}>{st}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-xl border border-[#DCE5E4] bg-[#F8F8F5] p-5 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#35636A] block">
                    Answer:
                  </span>
                  <div className={`text-[#263238] leading-relaxed ${fontSize === 'large' ? 'text-base' : 'text-xs sm:text-sm'}`}>
                    <MathRenderer content={q.finalAnswer} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================================
            SECTION 8: IMPORTANT EXAMINATION QUESTIONS & REVISION
            ===================================================================== */}
        {importantQs.length > 0 && (
          <section id="sec-important" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#B88746] text-white text-xs font-bold">8</span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">High-Yield Examination Questions & Revision</h2>
            </div>

            <div className="space-y-6">
              {importantQs.map((iq, idx) => (
                <div key={iq.id} className="rounded-2xl border-2 border-[#DCE5E4] bg-white p-6 sm:p-8 space-y-4 shadow-sm hover:border-[#A8C7C7] transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F5F0E8] text-[#B88746] border border-[#DCE5E4]">
                      Exam Question {idx + 1} • {iq.frequencyLabel || 'High Probability'}
                    </span>
                    <span className="text-xs font-bold text-[#35636A] bg-[#EAF2F1] px-2.5 py-1 rounded-md">
                      Marks: {iq.marks || 5}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#244A50] leading-snug">
                    {iq.questionText}
                  </h3>

                  {iq.defensibleBasis && (
                    <div className="text-xs text-[#59666B] bg-[#F8F8F5] p-3 rounded-lg border border-[#DCE5E4] flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-[#B88746] shrink-0 mt-0.5" />
                      <span><strong>Curriculum Alignment:</strong> {iq.defensibleBasis}</span>
                    </div>
                  )}

                  <div className="rounded-xl border border-[#DCE5E4] bg-[#F8F8F5] p-5 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#35636A] block">
                      Model Verified Examination Solution:
                    </span>
                    <div className={`text-[#263238] leading-relaxed ${fontSize === 'large' ? 'text-base' : 'text-xs sm:text-sm'}`}>
                      <MathRenderer content={iq.fullVerifiedAnswer || iq.solutionSummary} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            BOTTOM CHAPTER NAVIGATION (PREVIOUS / NEXT)
            ===================================================================== */}
        <nav aria-label="Chapter Pagination" className="pt-8 border-t border-[#DCE5E4] grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prevChapter ? (
            <Link
              href={`/subjects/g12-eng/chapters/${prevChapter.id}`}
              className="flex items-center gap-3 p-5 rounded-2xl border border-[#DCE5E4] bg-white hover:bg-[#EAF2F1] hover:border-[#A8C7C7] transition-all group"
            >
              <ArrowLeft className="w-5 h-5 text-[#35636A] group-hover:-translate-x-1 transition-transform shrink-0" />
              <div className="overflow-hidden">
                <span className="text-xs font-semibold text-[#78858A] uppercase tracking-wider block">Previous Lesson</span>
                <span className="text-sm font-bold text-[#244A50] truncate block">{prevChapter.lessonTitle || prevChapter.title}</span>
              </div>
            </Link>
          ) : <div />}

          {nextChapter ? (
            <Link
              href={`/subjects/g12-eng/chapters/${nextChapter.id}`}
              className="flex items-center justify-end text-right gap-3 p-5 rounded-2xl border border-[#DCE5E4] bg-white hover:bg-[#EAF2F1] hover:border-[#A8C7C7] transition-all group sm:col-start-2"
            >
              <div className="overflow-hidden">
                <span className="text-xs font-semibold text-[#78858A] uppercase tracking-wider block">Next Lesson</span>
                <span className="text-sm font-bold text-[#244A50] truncate block">{nextChapter.lessonTitle || nextChapter.title}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-[#35636A] group-hover:translate-x-1 transition-transform shrink-0" />
            </Link>
          ) : <div />}
        </nav>
      </main>
    </div>
  );
}
