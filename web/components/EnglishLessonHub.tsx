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

interface ParsedSubQuestion {
  label: string;
  text: string;
}

/**
 * Parses raw question text to separate main prompt from lettered or numbered subquestions (a., b., c., etc.)
 * Prevents subquestions from collapsing into a single run-on paragraph.
 */
function parseQuestionText(raw: string): { prompt: string; subQuestions: ParsedSubQuestion[] } {
  if (!raw) return { prompt: '', subQuestions: [] };
  const text = raw.replace(/\r\n/g, '\n').trim();

  // Match lines starting with a., b., A., B., (a), (b), or 1., 2.
  const regex = /^[ \t]*(\(?[a-zA-Z0-9]+\)?[.)])[ \t]+(.*)$/gm;
  const matches: RegExpExecArray[] = [];
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    matches.push(m);
  }

  if (matches.length >= 2) {
    const firstMatchIndex = matches[0].index ?? -1;
    const prompt = firstMatchIndex > 0 ? text.slice(0, firstMatchIndex).trim() : '';
    const subQuestions: ParsedSubQuestion[] = matches.map((m) => ({
      label: m[1].replace(/[().]/g, '').trim(),
      text: m[2].trim(),
    }));
    return { prompt, subQuestions };
  }

  return { prompt: text, subQuestions: [] };
}

interface QuestionCardProps {
  question: SolvedQuestion;
  index: number;
  categoryLabel?: string;
  badgeTheme?: 'teal' | 'gold' | 'amber' | 'slate';
  fontSize?: 'normal' | 'large';
}

function QuestionCard({
  question,
  index,
  categoryLabel = 'Question',
  badgeTheme = 'teal',
  fontSize = 'normal',
}: QuestionCardProps) {
  const { prompt, subQuestions } = useMemo(
    () => parseQuestionText(question.questionText),
    [question.questionText]
  );

  const badgeStyles = {
    teal: 'bg-[#EAF2F1] text-[#244A50] border-[#A8C7C7]',
    gold: 'bg-[#F5F0E8] text-[#B88746] border-[#DCE5E4]',
    amber: 'bg-[#FEF6EE] text-[#B54708] border-[#F9DBAF]',
    slate: 'bg-[#F8F8F5] text-[#35636A] border-[#DCE5E4]',
  }[badgeTheme];

  return (
    <article
      id={question.id}
      className="py-5 first:pt-2 border-b border-[#DCE5E4] last:border-b-0 space-y-3.5 scroll-mt-24"
    >
      {/* Question Header & Meta */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${badgeStyles}`}>
            {categoryLabel} {index + 1}
          </span>
          {question.sectionName && (
            <span className="text-xs font-medium text-[#78858A]">
              • {question.sectionName}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 text-xs text-[#78858A]">
          {question.marks && (
            <span>
              Marks: <strong className="text-[#244A50]">{question.marks}</strong>
            </span>
          )}
          {question.difficulty && (
            <span className="capitalize px-2 py-0.5 rounded bg-[#F8F8F5] border border-[#E5E9E8] text-[11px]">
              {question.difficulty}
            </span>
          )}
        </div>
      </div>

      {/* Main Question Instruction / Prompt */}
      {prompt && (
        <div className={`text-[#244A50] font-semibold leading-relaxed ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}>
          <MathRenderer content={prompt} />
        </div>
      )}

      {/* Subquestions (a, b, c, d...) Rendered as Individual Distinct Items */}
      {subQuestions.length > 0 && (
        <div className="space-y-2 pt-0.5">
          {subQuestions.map((sq, sqIdx) => (
            <div
              key={sqIdx}
              className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded-lg bg-white border border-[#E5E9E8]"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#35636A] text-white font-bold text-xs shrink-0 mt-0.5">
                {sq.label}
              </span>
              <span className={`text-[#263238] font-medium leading-relaxed min-w-0 flex-1 ${fontSize === 'large' ? 'text-base' : 'text-sm'}`}>
                <MathRenderer content={sq.text} inline />
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Intermediate Steps / Rules / Guiding Principles */}
      {question.intermediateSteps && question.intermediateSteps.length > 0 && (
        <div className="pl-3 sm:pl-4 border-l-2 border-[#B88746]/60 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#59666B] flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5 text-[#B88746]" />
            <span>Key Principles & Analytical Steps</span>
          </span>
          <ul className="text-xs sm:text-sm text-[#59666B] space-y-1 list-disc list-inside">
            {question.intermediateSteps.map((st, sIdx) => (
              <li key={sIdx}>
                <MathRenderer content={st} inline />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Model Answer / Solution Block — Full Width Clean Flow */}
      <div className="pt-1 pl-3 sm:pl-4 border-l-2 border-emerald-600/70 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#35636A] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Complete Model Answer & Solution</span>
          </span>
        </div>
        <div className={`text-[#263238] leading-relaxed overflow-x-auto ${fontSize === 'large' ? 'text-base' : 'text-sm sm:text-[15px]'}`}>
          <MathRenderer content={question.finalAnswer} />
        </div>
      </div>
    </article>
  );
}

export function EnglishLessonHub({ chapterId }: EnglishLessonHubProps) {
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');
  const [isTocOpen, setIsTocOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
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
      (n) => n.chapterId === chapter?.id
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

  const isLiterature = useMemo(() => {
    if (!chapter) return false;
    return chapter.section?.toLowerCase().includes('literature') || chapter.categoryTitle !== undefined;
  }, [chapter]);

  // Categorize questions strictly matching authentic textbook structure:
  // Section One (Language Development):
  // 1. Vocabulary (Ways with words / Working with words)
  // 2. Comprehension (Reading comprehension)
  // 3. Critical Thinking
  // 4. Writing
  // 5. Grammar
  const vocabularyQuestions = useMemo(() => {
    if (isLiterature) return [];
    return questions.filter(
      (q) => q.type === 'vocabulary' || q.sectionName?.toLowerCase().includes('word')
    );
  }, [questions, isLiterature]);

  const comprehensionQuestions = useMemo(() => {
    if (isLiterature) return [];
    return questions.filter(
      (q) =>
        (q.type === 'comprehension' || q.sectionName?.toLowerCase().includes('comprehension')) &&
        !q.sectionName?.toLowerCase().includes('word')
    );
  }, [questions, isLiterature]);

  const criticalQuestions = useMemo(() => {
    if (isLiterature) return [];
    return questions.filter(
      (q) =>
        q.type === 'critical_thinking' ||
        q.sectionName?.toLowerCase().includes('critical') ||
        q.sectionName?.toLowerCase().includes('creative')
    );
  }, [questions, isLiterature]);

  const writingQuestions = useMemo(() => {
    if (isLiterature) return [];
    return questions.filter(
      (q) => q.type === 'writing' || q.sectionName?.toLowerCase().includes('writing')
    );
  }, [questions, isLiterature]);

  const grammarQuestions = useMemo(() => {
    if (isLiterature) return [];
    return questions.filter(
      (q) => q.type === 'grammar' || q.sectionName?.toLowerCase().includes('grammar')
    );
  }, [questions, isLiterature]);

  // Section Two (Literature: Short Stories, Poems, Essays, Plays):
  // 1. Understanding the text (Comprehension)
  // 2. Reference to the context (Critical Thinking & Literary Analysis)
  // 3. Reference beyond the text (Writing & Real-World Application)
  const understandingQuestions = useMemo(() => {
    if (!isLiterature) return [];
    return questions.filter(
      (q) => q.sectionName === 'Understanding the text' || q.type === 'comprehension'
    );
  }, [questions, isLiterature]);

  const contextQuestions = useMemo(() => {
    if (!isLiterature) return [];
    return questions.filter(
      (q) => q.sectionName === 'Reference to the context' || q.type === 'critical_thinking'
    );
  }, [questions, isLiterature]);

  const beyondQuestions = useMemo(() => {
    if (!isLiterature) return [];
    return questions.filter(
      (q) => q.sectionName === 'Reference beyond the text' || q.type === 'writing'
    );
  }, [questions, isLiterature]);

  // Dynamically assemble active sections in consistent English lesson order:
  // Introductory educational animation FIRST, followed by textbook exercises, analysis, exam questions, and summary last.
  const renderedSections = useMemo(() => {
    const list: { id: string; title: string; icon: any; count?: number }[] = [
      {
        id: 'sec-visual',
        title: isLiterature ? 'Concept Flow & Literary Visual' : 'Educational Visual & Concept Flow',
        icon: Sparkles,
      },
    ];

    if (!isLiterature) {
      if (vocabularyQuestions.length > 0) {
        list.push({
          id: 'sec-vocabulary',
          title: (chapter?.unitNumber ?? 0) <= 5 ? 'Ways with Words' : 'Working with Words',
          icon: Feather,
          count: vocabularyQuestions.length,
        });
      }
      if (comprehensionQuestions.length > 0) {
        list.push({
          id: 'sec-comprehension',
          title: 'Reading Comprehension',
          icon: HelpCircle,
          count: comprehensionQuestions.length,
        });
      }
      if (criticalQuestions.length > 0) {
        list.push({
          id: 'sec-critical',
          title: 'Critical Thinking',
          icon: Compass,
          count: criticalQuestions.length,
        });
      }
      if (grammarQuestions.length > 0) {
        list.push({
          id: 'sec-grammar',
          title: 'Grammar',
          icon: Layers,
          count: grammarQuestions.length,
        });
      }
      if (writingQuestions.length > 0) {
        list.push({
          id: 'sec-writing',
          title: 'Writing Tasks',
          icon: FileText,
          count: writingQuestions.length,
        });
      }
    } else {
      if (understandingQuestions.length > 0) {
        list.push({
          id: 'sec-lit-understanding',
          title: 'Understanding the Text',
          icon: HelpCircle,
          count: understandingQuestions.length,
        });
      }
      if (contextQuestions.length > 0) {
        list.push({
          id: 'sec-lit-context',
          title: 'Reference to the Context',
          icon: Compass,
          count: contextQuestions.length,
        });
      }
      if (beyondQuestions.length > 0) {
        list.push({
          id: 'sec-lit-beyond',
          title: 'Reference beyond the Text',
          icon: FileText,
          count: beyondQuestions.length,
        });
      }
    }

    // Supplementary Study Sections (placed after textbook exercises)
    if (note) {
      list.push({
        id: 'sec-notes',
        title: isLiterature ? 'Literary Notes & Analysis' : 'Comprehensive Lesson Analysis',
        icon: BookOpen,
      });
    }

    if (importantQs.length > 0) {
      list.push({
        id: 'sec-important',
        title: 'Important Examination Questions',
        icon: Award,
        count: importantQs.length,
      });
    }

    if (note?.summary) {
      list.push({
        id: 'sec-summary',
        title: 'Summary & Authorial Vision',
        icon: Lightbulb,
      });
    }

    return list;
  }, [
    isLiterature,
    chapter?.unitNumber,
    vocabularyQuestions.length,
    comprehensionQuestions.length,
    criticalQuestions.length,
    writingQuestions.length,
    grammarQuestions.length,
    understandingQuestions.length,
    contextQuestions.length,
    beyondQuestions.length,
    note,
    importantQs.length,
  ]);

  // Set default active section
  useEffect(() => {
    if (renderedSections.length > 0 && !activeSection) {
      setActiveSection(renderedSections[0].id);
    }
  }, [renderedSections, activeSection]);

  // Active section scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = renderedSections.map((s) => s.id);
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
  }, [renderedSections]);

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

  // Linear pagination (prev / next)
  const currentIndex = useMemo(() => {
    if (!chapter) return -1;
    return GRADE12_ENGLISH_CHAPTERS.findIndex((c) => c.id === chapter.id);
  }, [chapter]);

  const prevChapter = currentIndex > 0 ? GRADE12_ENGLISH_CHAPTERS[currentIndex - 1] : null;
  const nextChapter = currentIndex < GRADE12_ENGLISH_CHAPTERS.length - 1 ? GRADE12_ENGLISH_CHAPTERS[currentIndex + 1] : null;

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

  // Helper to obtain the sequential displayed number of any section
  const getSectionIndex = (secId: string) => {
    const idx = renderedSections.findIndex((s) => s.id === secId);
    return idx !== -1 ? idx + 1 : 1;
  };

  return (
    <div className="g12-english min-h-screen bg-[#F8F8F5] text-[#263238] font-sans pb-24 selection:bg-[#EAF2F1] selection:text-[#244A50]">
      {/* Top Breadcrumb & Control Bar */}
      <div className="sticky top-0 z-40 bg-[#F8F8F5]/95 backdrop-blur border-b border-[#DCE5E4] px-3.5 sm:px-6 lg:px-8 py-3">
        <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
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

      <main className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* =====================================================================
            LESSON HEADER CARD
            ===================================================================== */}
        <header className="rounded-2xl border border-[#DCE5E4] bg-white p-4 sm:p-7 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full font-bold bg-[#EAF2F1] text-[#244A50] border border-[#A8C7C7]">
              {isLiterature ? (chapter.categoryTitle || 'Literature') : `Unit ${chapter.unitNumber}: ${chapter.unitTitle}`}
            </span>
            <span className="text-[#78858A]">•</span>
            <span className="text-[#59666B] font-medium">
              {isLiterature ? 'Section Two: Literature' : 'Section One: Language Development'}
            </span>
            {chapter.author && (
              <>
                <span className="text-[#78858A]">•</span>
                <span className="text-[#B88746] font-semibold">Author: {chapter.author}</span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#244A50] tracking-tight">
            {chapter.lessonTitle || chapter.title}
          </h1>

          {chapter.alternateTitles && chapter.alternateTitles.length > 0 && (
            <p className="text-xs sm:text-sm text-[#78858A]">
              Textbook Reading: {chapter.alternateTitles.join(' / ')}
            </p>
          )}

          {/* Quick Metrics & Sequential Section Jump Pills */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#59666B] font-semibold">Jump to Exercise:</span>
            {renderedSections.map((sec, idx) => (
              <button
                key={sec.id}
                onClick={() => scrollTo(sec.id)}
                className={`px-3 py-1 rounded-full font-medium border transition-colors ${
                  activeSection === sec.id
                    ? 'bg-[#35636A] text-white border-[#35636A]'
                    : 'bg-[#F8F8F5] text-[#244A50] border-[#DCE5E4] hover:bg-[#EAF2F1]'
                }`}
              >
                {idx + 1}. {sec.title} {sec.count !== undefined ? `(${sec.count})` : ''}
              </button>
            ))}
          </div>
        </header>

        {/* =====================================================================
            COLLAPSIBLE TABLE OF CONTENTS
            ===================================================================== */}
        <section aria-label="Table of Contents" className="rounded-2xl border border-[#DCE5E4] bg-white overflow-hidden shadow-xs">
          <button
            onClick={() => setIsTocOpen(!isTocOpen)}
            className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-[#F8F8F5]/80 hover:bg-[#F2F5F4] transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <ListOrdered className="w-4 h-4 text-[#35636A]" />
              <span className="font-bold text-sm sm:text-base text-[#244A50]">Textbook Exercise & Lesson Index</span>
              <span className="text-xs text-[#78858A]">({renderedSections.length} Sections)</span>
            </div>
            {isTocOpen ? <ChevronUp className="w-4 h-4 text-[#78858A]" /> : <ChevronDown className="w-4 h-4 text-[#78858A]" />}
          </button>

          {isTocOpen && (
            <div className="p-4 sm:p-5 border-t border-[#DCE5E4] grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white">
              {renderedSections.map((item, idx) => {
                const IconComponent = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center gap-3 p-3 rounded-xl text-left text-xs sm:text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EAF2F1] text-[#244A50] font-bold border border-[#A8C7C7]'
                        : 'text-[#59666B] hover:bg-[#F8F8F5] border border-transparent'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#35636A]' : 'text-[#78858A]'}`} />
                    <span className="truncate">
                      {idx + 1}. {item.title}
                    </span>
                    {item.count !== undefined && (
                      <span className="ml-auto text-[11px] font-bold px-2 py-0.5 rounded-full bg-white border border-[#DCE5E4] text-[#35636A]">
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* =====================================================================
            SECTION 1: INTRODUCTORY EDUCATIONAL ANIMATION & VISUAL (FIRST)
            ===================================================================== */}
        <section id="sec-visual" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
              {getSectionIndex('sec-visual')}
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                {isLiterature ? 'Concept Flow & Dramatic Structure' : 'Interactive Educational Visual & Concept Flow'}
              </h2>
              <p className="text-xs text-[#78858A] mt-0.5">
                Visualizing thematic progression, linguistic frameworks, and character dynamics
              </p>
            </div>
          </div>

          <EnglishLessonVisual chapterId={chapter.id} />
        </section>

        {/* =====================================================================
            SECTION ONE: LANGUAGE DEVELOPMENT EXERCISES (IN TEXTBOOK ORDER)
            ===================================================================== */}
        {!isLiterature && (
          <>
            {/* 1. VOCABULARY: WAYS WITH WORDS / WORKING WITH WORDS */}
            {vocabularyQuestions.length > 0 && (
              <section id="sec-vocabulary" className="space-y-6 scroll-mt-28">
                <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
                    {getSectionIndex('sec-vocabulary')}
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                      {(chapter.unitNumber ?? 0) <= 5 ? 'Ways with Words' : 'Working with Words'}: Vocabulary & Lexicon
                    </h2>
                    <p className="text-xs text-[#78858A] mt-0.5">
                      Prescribed CDC textbook vocabulary, contextual meanings, and lexical exercises
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {vocabularyQuestions.map((q, qIdx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={qIdx}
                      categoryLabel="Vocabulary Task"
                      badgeTheme="teal"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* 2. READING COMPREHENSION */}
            {comprehensionQuestions.length > 0 && (
              <section id="sec-comprehension" className="space-y-6 scroll-mt-28">
                <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
                    {getSectionIndex('sec-comprehension')}
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                      Reading Comprehension
                    </h2>
                    <p className="text-xs text-[#78858A] mt-0.5">
                      Textbook question-answer sets, factual verification, and passage understanding
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {comprehensionQuestions.map((q, qIdx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={qIdx}
                      categoryLabel="Comprehension Q"
                      badgeTheme="teal"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* 3. CRITICAL THINKING */}
            {criticalQuestions.length > 0 && (
              <section id="sec-critical" className="space-y-6 scroll-mt-28">
                <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
                    {getSectionIndex('sec-critical')}
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                      Critical Thinking & Analysis
                    </h2>
                    <p className="text-xs text-[#78858A] mt-0.5">
                      Evaluative questions, analytical perspectives, and thematic discussions
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {criticalQuestions.map((q, qIdx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={qIdx}
                      categoryLabel="Critical Thinking Q"
                      badgeTheme="gold"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* 4. GRAMMAR */}
            {grammarQuestions.length > 0 && (
              <section id="sec-grammar" className="space-y-4 scroll-mt-28">
                <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
                    {getSectionIndex('sec-grammar')}
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                      Grammar & Structural Mastery
                    </h2>
                    <p className="text-xs text-[#78858A] mt-0.5">
                      CDC prescribed grammar rules, sentence transformations, and concord exercises
                    </p>
                  </div>
                </div>

                <div>
                  {grammarQuestions.map((q, qIdx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={qIdx}
                      categoryLabel="Grammar Exercise"
                      badgeTheme="teal"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* 5. WRITING TASKS */}
            {writingQuestions.length > 0 && (
              <section id="sec-writing" className="space-y-4 scroll-mt-28">
                <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
                    {getSectionIndex('sec-writing')}
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                      Composition & Applied Writing
                    </h2>
                    <p className="text-xs text-[#78858A] mt-0.5">
                      Prescribed authentic essays, official letters, emails, reviews, and reports
                    </p>
                  </div>
                </div>

                <div>
                  {writingQuestions.map((q, qIdx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={qIdx}
                      categoryLabel="Writing Task"
                      badgeTheme="amber"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* =====================================================================
            SECTION TWO: LITERATURE EXERCISES (IN TEXTBOOK ORDER)
            ===================================================================== */}
        {isLiterature && (
          <>
            {/* 1. UNDERSTANDING THE TEXT */}
            {understandingQuestions.length > 0 && (
              <section id="sec-lit-understanding" className="space-y-6 scroll-mt-28">
                <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
                    {getSectionIndex('sec-lit-understanding')}
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                      Understanding the Text
                    </h2>
                    <p className="text-xs text-[#78858A] mt-0.5">
                      Literal comprehension, plot checkpoints, and textual evidence
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {understandingQuestions.map((q, qIdx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={qIdx}
                      categoryLabel="Question"
                      badgeTheme="teal"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* 2. REFERENCE TO THE CONTEXT */}
            {contextQuestions.length > 0 && (
              <section id="sec-lit-context" className="space-y-6 scroll-mt-28">
                <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
                    {getSectionIndex('sec-lit-context')}
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                      Reference to the Context
                    </h2>
                    <p className="text-xs text-[#78858A] mt-0.5">
                      Literary interpretation, dramatic devices, character conflict, and motifs
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {contextQuestions.map((q, qIdx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={qIdx}
                      categoryLabel="Context Question"
                      badgeTheme="gold"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* 3. REFERENCE BEYOND THE TEXT */}
            {beyondQuestions.length > 0 && (
              <section id="sec-lit-beyond" className="space-y-6 scroll-mt-28">
                <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
                    {getSectionIndex('sec-lit-beyond')}
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                      Reference beyond the Text
                    </h2>
                    <p className="text-xs text-[#78858A] mt-0.5">
                      Extended reflective essays, sociopolitical synthesis, and modern applications
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {beyondQuestions.map((q, qIdx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={qIdx}
                      categoryLabel="Reflective Task"
                      badgeTheme="amber"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* =====================================================================
            SUPPLEMENTARY SECTION: DETAILED STUDY NOTES & ANALYSIS
            ===================================================================== */}
        {note && (
          <section id="sec-notes" className="space-y-6 scroll-mt-28">
            <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
                {getSectionIndex('sec-notes')}
              </span>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                  {isLiterature ? 'Literary Text Notes & Analysis' : 'Comprehensive Lesson Analysis'}
                </h2>
                <p className="text-xs text-[#78858A] mt-0.5">
                  Academic overview, contextual background, thematic pillars, and authorial vision
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Introduction & Context */}
              {note.introduction && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#35636A]">Context & Background</h3>
                  <div className={`text-[#263238] leading-relaxed ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}>
                    <MathRenderer content={note.introduction} />
                  </div>
                </div>
              )}

              {/* Key Characters / Figures (if present) */}
              {note.keyCharactersOrFigures && note.keyCharactersOrFigures.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#35636A]">Key Dramatis Personae & Figures</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {note.keyCharactersOrFigures.map((char, cIdx) => (
                      <div key={cIdx} className="rounded-xl border border-[#DCE5E4] bg-white p-4 space-y-1">
                        <div className="font-bold text-[#244A50] text-sm sm:text-base">{char.name}</div>
                        <div className="text-xs font-semibold text-[#B88746]">{char.role}</div>
                        <p className="text-xs sm:text-sm text-[#59666B] mt-1">{char.significance}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Core Thematic Pillars */}
              {note.mainThemes && note.mainThemes.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#35636A]">Core Thematic Pillars</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#263238]">
                    {note.mainThemes.map((th, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2 bg-white p-3 rounded-lg border border-[#DCE5E4]">
                        <CheckCircle2 className="w-4 h-4 text-[#35636A] shrink-0 mt-0.5" />
                        <span>{th}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Detailed Sections / Scene Breakdown (if present) */}
              {note.sections && note.sections.length > 0 && (
                <div className="space-y-4 pt-3 border-t border-[#DCE5E4]">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
                    {isLiterature ? 'Scene-by-Scene & Textual Analysis' : 'Detailed Reading Analysis'}
                  </h3>
                  <div className="divide-y divide-[#DCE5E4]">
                    {note.sections.map((sec, sIdx) => (
                      <div key={sIdx} className="py-4 first:pt-1 space-y-2">
                        <h4 className="font-bold text-[#244A50] text-base sm:text-lg flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#35636A] shrink-0" />
                          <span>{sec.heading}</span>
                        </h4>
                        <div className={`text-[#263238] leading-relaxed ${fontSize === 'large' ? 'text-base' : 'text-sm sm:text-[15px]'}`}>
                          <MathRenderer content={sec.content} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* =====================================================================
            SUPPLEMENTARY SECTION: IMPORTANT EXAMINATION QUESTIONS & REVISION
            ===================================================================== */}
        {importantQs.length > 0 && (
          <section id="sec-important" className="space-y-4 scroll-mt-28">
            <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#B88746] text-white text-xs font-bold">
                {getSectionIndex('sec-important')}
              </span>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                  High-Yield Examination Questions & Revision
                </h2>
                <p className="text-xs text-[#78858A] mt-0.5">
                  Curriculum-aligned NEB board exam questions with complete model answers
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#DCE5E4]">
              {importantQs.map((iq, idx) => (
                <article
                  key={iq.id}
                  className="py-5 first:pt-2 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F5F0E8] text-[#B88746] border border-[#DCE5E4]">
                      Exam Question {idx + 1} • {iq.frequencyLabel || 'High Probability'}
                    </span>
                    <span className="text-xs font-bold text-[#35636A] bg-[#EAF2F1] px-2.5 py-0.5 rounded-md">
                      Marks: {iq.marks || 5}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#244A50] leading-snug">
                    <MathRenderer content={iq.questionText} inline />
                  </h3>

                  {iq.defensibleBasis && (
                    <div className="text-xs sm:text-sm text-[#59666B] pl-3 border-l-2 border-[#B88746]/60 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-[#B88746] shrink-0 mt-0.5" />
                      <span><strong>Curriculum Alignment:</strong> {iq.defensibleBasis}</span>
                    </div>
                  )}

                  <div className="pt-1 pl-3 sm:pl-4 border-l-2 border-emerald-600/70 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#35636A] block">
                      Model Verified Examination Solution:
                    </span>
                    <div className={`text-[#263238] leading-relaxed ${fontSize === 'large' ? 'text-base' : 'text-sm sm:text-[15px]'}`}>
                      <MathRenderer content={iq.fullVerifiedAnswer || iq.solutionSummary} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            FINAL SECTION: SUMMARY & AUTHORIAL VISION (AT THE VERY END)
            ===================================================================== */}
        {note?.summary && (
          <section id="sec-summary" className="space-y-4 scroll-mt-28">
            <div className="flex items-center gap-3 border-b border-[#DCE5E4] pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#35636A] text-white text-xs font-bold">
                {getSectionIndex('sec-summary')}
              </span>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#244A50]">
                  Lesson Summary & Authorial Vision
                </h2>
                <p className="text-xs text-[#78858A] mt-0.5">
                  Core takeaway and consolidated overview of the lesson
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#A8C7C7] bg-[#EAF2F1]/50 p-4 sm:p-6 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#244A50] flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-[#B88746]" />
                <span>Central Theme & Summary</span>
              </h3>
              <div className={`text-[#263238] leading-relaxed ${fontSize === 'large' ? 'text-lg' : 'text-base'}`}>
                <MathRenderer content={note.summary} />
              </div>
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
