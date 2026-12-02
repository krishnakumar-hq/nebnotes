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
import { Grade11EnglishLessonVisual } from './Grade11EnglishVisuals';
import { GRADE11_ENGLISH_CHAPTERS } from '../../shared/data/grade11EnglishCurriculum';
import { GRADE11_ENGLISH_NOTES } from '../../shared/data/grade11EnglishNotes';
import { GRADE11_ENGLISH_QUESTIONS } from '../../shared/data/grade11EnglishQuestions';
import { GRADE11_ENGLISH_IMPORTANT_QUESTIONS } from '../../shared/data/grade11EnglishImportantQuestions';
import { Chapter, ChapterNote, SolvedQuestion, ImportantQuestion } from '../../shared/types';

interface Grade11EnglishLessonHubProps {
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
  fontSize?: 'normal' | 'large';
}

function QuestionCard({
  question,
  index,
  categoryLabel = 'Question',
  fontSize = 'normal',
}: QuestionCardProps) {
  const { prompt, subQuestions } = useMemo(
    () => parseQuestionText(question.questionText),
    [question.questionText]
  );

  return (
    <article
      id={question.id}
      className="py-5 first:pt-2 border-b border-[#E6DDE4] last:border-b-0 space-y-3.5 scroll-mt-24"
    >
      {/* Question Header & Meta */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-md text-xs font-bold border bg-[#F2ECF1] text-[#554052] border-[#E6DDE4]">
            {categoryLabel} {index + 1}
          </span>
          {question.sectionName && (
            <span className="text-xs font-medium text-[#817882]">
              • {question.sectionName}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 text-xs text-[#817882]">
          {question.marks && (
            <span>
              Marks: <strong className="text-[#554052]">{question.marks}</strong>
            </span>
          )}
          {question.difficulty && (
            <span className="capitalize px-2 py-0.5 rounded bg-[#FAF8F8] border border-[#E6DDE4] text-[11px] text-[#625A62]">
              {question.difficulty}
            </span>
          )}
        </div>
      </div>

      {/* Main Question Instruction / Prompt */}
      {prompt && (
        <div className={`text-[#554052] font-semibold leading-relaxed ${fontSize === 'large' ? 'text-lg' : 'text-base sm:text-[17px]'}`}>
          <MathRenderer content={prompt} />
        </div>
      )}

      {/* Subquestions (a, b, c, d...) Rendered as Individual Distinct Items */}
      {subQuestions.length > 0 && (
        <div className="space-y-2 pt-0.5">
          {subQuestions.map((sq, sqIdx) => (
            <div
              key={sqIdx}
              className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded-lg bg-white border border-[#E6DDE4]"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#795D73] text-white font-bold text-xs shrink-0 mt-0.5">
                {sq.label}
              </span>
              <span className={`text-[#302A30] font-medium leading-relaxed min-w-0 flex-1 ${fontSize === 'large' ? 'text-base' : 'text-sm sm:text-[15px]'}`}>
                <MathRenderer content={sq.text} inline />
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Intermediate Steps / Rules / Guiding Principles */}
      {question.intermediateSteps && question.intermediateSteps.length > 0 && (
        <div className="pl-3 sm:pl-4 border-l-2 border-[#B77B58]/60 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5 text-[#B77B58]" />
            <span>Key Principles & Analytical Working</span>
          </span>
          <ul className="text-xs sm:text-[13px] text-[#625A62] space-y-1 list-disc list-inside">
            {question.intermediateSteps.map((st, sIdx) => (
              <li key={sIdx}>
                <MathRenderer content={st} inline />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Model Answer / Solution Block — Full Width Clean Flow */}
      <div className="pt-1 pl-3 sm:pl-4 border-l-2 border-[#795D73]/70 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#554052] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#795D73]" />
            <span>Complete Model Answer & Solution</span>
          </span>
        </div>
        <div className={`text-[#302A30] leading-relaxed overflow-x-auto ${fontSize === 'large' ? 'text-base sm:text-[17px]' : 'text-sm sm:text-[16px]'}`}>
          <MathRenderer content={question.finalAnswer} />
        </div>
      </div>
    </article>
  );
}

export function Grade11EnglishLessonHub({ chapterId }: Grade11EnglishLessonHubProps) {
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');
  const [isTocOpen, setIsTocOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // Lookup chapter metadata
  const chapter: Chapter | undefined = useMemo(() => {
    return GRADE11_ENGLISH_CHAPTERS.find(
      (c) => c.id === chapterId || c.lessonNumber === parseInt(chapterId.replace('g11-eng-u0', '').replace('g11-eng-u', ''))
    );
  }, [chapterId]);

  // Lookup note for this chapter
  const note: ChapterNote | undefined = useMemo(() => {
    return GRADE11_ENGLISH_NOTES.find(
      (n) => n.chapterId === chapter?.id
    );
  }, [chapter?.id]);

  // Lookup questions for this chapter
  const questions: SolvedQuestion[] = useMemo(() => {
    return GRADE11_ENGLISH_QUESTIONS.filter(
      (q) => q.chapterId === chapter?.id
    );
  }, [chapter?.id]);

  // Lookup important questions for this chapter
  const importantQs: ImportantQuestion[] = useMemo(() => {
    return GRADE11_ENGLISH_IMPORTANT_QUESTIONS.filter(
      (iq) => iq.chapterId === chapter?.id
    );
  }, [chapter?.id]);

  const isLiterature = useMemo(() => {
    if (!chapter) return false;
    return chapter.section?.toLowerCase().includes('literature') || chapter.categoryTitle !== undefined;
  }, [chapter]);

  // Categorize questions matching authentic CDC Grade 11 structure:
  // Section One (Language Development):
  // 1. Vocabulary (Ways with words / Dictionary skills)
  // 2. Comprehension (Reading comprehension)
  // 3. Critical Thinking
  // 4. Writing
  // 5. Grammar
  const vocabularyQuestions = useMemo(() => {
    if (isLiterature) return [];
    return questions.filter(
      (q) => q.type === 'vocabulary' || q.sectionName?.toLowerCase().includes('word') || q.sectionName?.toLowerCase().includes('dictionary')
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

  const criticalThinkingQuestions = useMemo(() => {
    if (isLiterature) return [];
    return questions.filter(
      (q) => q.type === 'critical_thinking' || q.sectionName?.toLowerCase().includes('critical')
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

  // Literature questions (Stories, Poems, Essays, Plays)
  const literatureQuestions = useMemo(() => {
    if (!isLiterature) return [];
    return questions;
  }, [questions, isLiterature]);

  // Previous and Next chapter navigation
  const currentIndex = useMemo(() => {
    return GRADE11_ENGLISH_CHAPTERS.findIndex((c) => c.id === chapter?.id);
  }, [chapter?.id]);

  const prevChapter = currentIndex > 0 ? GRADE11_ENGLISH_CHAPTERS[currentIndex - 1] : null;
  const nextChapter = currentIndex < GRADE11_ENGLISH_CHAPTERS.length - 1 ? GRADE11_ENGLISH_CHAPTERS[currentIndex + 1] : null;

  // Active section tracking on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['notes', 'visual', 'vocabulary', 'comprehension', 'critical-thinking', 'writing', 'grammar', 'literature-exercises', 'important-questions'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!chapter) {
    return (
      <div className="g11-english min-h-screen bg-[#FAF8F8] flex items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-4">
          <AlertCircle className="w-12 h-12 text-[#B77B58] mx-auto" />
          <h2 className="text-2xl font-bold text-[#554052]">Lesson Record Not Located</h2>
          <p className="text-sm text-[#625A62]">The requested Grade 11 English lesson could not be found.</p>
          <Link
            href="/subjects/g11-eng"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#554052] text-white font-medium text-sm hover:bg-[#795D73] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Grade 11 English Overview</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="g11-english min-h-screen bg-[#FAF8F8] text-[#302A30] pb-24 antialiased selection:bg-[#F4E9E5] selection:text-[#554052]">
      {/* Top Header Sticky Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6DDE4] shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/subjects/g11-eng"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#795D73] hover:text-[#554052] transition-colors shrink-0"
              title="Return to Grade 11 English Index"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Grade 11 English</span>
              <span className="sm:hidden">Index</span>
            </Link>

            <span className="text-[#E6DDE4] shrink-0">•</span>

            <div className="min-w-0">
              <p className="text-xs text-[#817882] truncate">
                {chapter.section || (isLiterature ? 'Literature' : 'Language Development')}
              </p>
              <h1 className="text-sm sm:text-base font-bold text-[#554052] truncate">
                {chapter.lessonTitle || chapter.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Font Size Toggle */}
            <div className="flex items-center rounded-lg border border-[#E6DDE4] bg-[#FAF8F8] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setFontSize('normal')}
                className={`px-2 py-1 rounded font-medium transition-colors ${
                  fontSize === 'normal'
                    ? 'bg-white text-[#554052] shadow-2xs font-bold'
                    : 'text-[#817882] hover:text-[#554052]'
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontSize('large')}
                className={`px-2 py-1 rounded font-medium transition-colors ${
                  fontSize === 'large'
                    ? 'bg-white text-[#554052] shadow-2xs font-bold'
                    : 'text-[#817882] hover:text-[#554052]'
                }`}
              >
                A+
              </button>
            </div>

            {/* Share / Copy Link Button */}
            <button
              type="button"
              onClick={handleCopyLink}
              className="p-1.5 rounded-lg border border-[#E6DDE4] bg-white text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052] transition-colors"
              title="Copy lesson link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Reading Container */}
      <main className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Lesson Hero Banner */}
        <section className="rounded-2xl border border-[#E6DDE4] bg-white p-4 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F2ECF1] text-[#554052] border border-[#E6DDE4] uppercase tracking-wider">
              {isLiterature
                ? `${chapter.categoryTitle || 'Literature'} • Entry ${chapter.chapterNumberInCategory || chapter.number}`
                : `Unit ${chapter.unitNumber || chapter.number} • Language Development`}
            </span>
            {chapter.examWeightageMarks && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F7F0E8] text-[#B77B58] border border-[#E6DDE4]">
                Exam Weight: ~{chapter.examWeightageMarks} Marks
              </span>
            )}
            <span className="text-xs text-[#817882] flex items-center gap-1 ml-auto">
              <Clock className="w-3.5 h-3.5 text-[#B77B58]" />
              <span>Est. {chapter.estimatedStudyTimeMinutes || 120} Mins</span>
            </span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#554052] tracking-tight leading-tight">
              {chapter.title}
            </h1>
            {chapter.description && (
              <p className="mt-3 text-base sm:text-lg text-[#625A62] leading-relaxed">
                {chapter.description}
              </p>
            )}
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#F2ECF1]">
            <div className="rounded-xl bg-[#FAF8F8] p-3 border border-[#E6DDE4]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#817882] block">
                Total Exercises
              </span>
              <span className="text-lg font-bold text-[#554052] mt-0.5 block">
                {questions.length} Solved
              </span>
            </div>
            <div className="rounded-xl bg-[#FAF8F8] p-3 border border-[#E6DDE4]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#817882] block">
                Exam Focus
              </span>
              <span className="text-lg font-bold text-[#B77B58] mt-0.5 block">
                {importantQs.length} Important
              </span>
            </div>
            <div className="rounded-xl bg-[#FAF8F8] p-3 border border-[#E6DDE4]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#817882] block">
                Interactive Visual
              </span>
              <span className="text-lg font-bold text-[#795D73] mt-0.5 block">
                Working
              </span>
            </div>
            <div className="rounded-xl bg-[#FAF8F8] p-3 border border-[#E6DDE4]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#817882] block">
                Curriculum
              </span>
              <span className="text-lg font-bold text-[#554052] mt-0.5 block">
                CDC Grade 11
              </span>
            </div>
          </div>
        </section>

        {/* In-Page Quick Navigation Tabs */}
        <nav className="flex items-center gap-2 overflow-x-auto pb-1 text-xs sm:text-sm font-semibold border-b border-[#E6DDE4]">
          <a
            href="#visual"
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
              activeSection === 'visual'
                ? 'bg-[#554052] text-white shadow-xs'
                : 'text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052]'
            }`}
          >
            Educational Visual
          </a>
          {!isLiterature ? (
            <>
              {vocabularyQuestions.length > 0 && (
                <a
                  href="#vocabulary"
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                    activeSection === 'vocabulary'
                      ? 'bg-[#554052] text-white shadow-xs'
                      : 'text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052]'
                  }`}
                >
                  Ways with Words ({vocabularyQuestions.length})
                </a>
              )}
              {comprehensionQuestions.length > 0 && (
                <a
                  href="#comprehension"
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                    activeSection === 'comprehension'
                      ? 'bg-[#554052] text-white shadow-xs'
                      : 'text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052]'
                  }`}
                >
                  Comprehension ({comprehensionQuestions.length})
                </a>
              )}
              {criticalThinkingQuestions.length > 0 && (
                <a
                  href="#critical-thinking"
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                    activeSection === 'critical-thinking'
                      ? 'bg-[#554052] text-white shadow-xs'
                      : 'text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052]'
                  }`}
                >
                  Critical Thinking ({criticalThinkingQuestions.length})
                </a>
              )}
              {grammarQuestions.length > 0 && (
                <a
                  href="#grammar"
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                    activeSection === 'grammar'
                      ? 'bg-[#554052] text-white shadow-xs'
                      : 'text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052]'
                  }`}
                >
                  Grammar ({grammarQuestions.length})
                </a>
              )}
              {writingQuestions.length > 0 && (
                <a
                  href="#writing"
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                    activeSection === 'writing'
                      ? 'bg-[#554052] text-white shadow-xs'
                      : 'text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052]'
                  }`}
                >
                  Writing Activities ({writingQuestions.length})
                </a>
              )}
            </>
          ) : (
            literatureQuestions.length > 0 && (
              <a
                href="#literature-exercises"
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                  activeSection === 'literature-exercises'
                    ? 'bg-[#554052] text-white shadow-xs'
                    : 'text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052]'
                }`}
              >
                Textual Exercises ({literatureQuestions.length})
              </a>
            )
          )}
          {note && (
            <a
              href="#notes"
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                activeSection === 'notes'
                  ? 'bg-[#554052] text-white shadow-xs'
                  : 'text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052]'
              }`}
            >
              Lesson Analysis
            </a>
          )}
          {importantQs.length > 0 && (
            <a
              href="#important-questions"
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                activeSection === 'important-questions'
                  ? 'bg-[#554052] text-white shadow-xs'
                  : 'text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052]'
              }`}
            >
              Important Questions ({importantQs.length})
            </a>
          )}
          {note?.summary && (
            <a
              href="#summary"
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                activeSection === 'summary'
                  ? 'bg-[#554052] text-white shadow-xs'
                  : 'text-[#625A62] hover:bg-[#F2ECF1] hover:text-[#554052]'
              }`}
            >
              Summary
            </a>
          )}
        </nav>

        {/* SECTION 1: EDUCATIONAL ANIMATION & VISUAL */}
        <section id="visual" className="scroll-mt-20">
          <Grade11EnglishLessonVisual chapterId={chapter.id} />
        </section>

        {/* SECTION 2: SOLVED EXERCISES (AUTHENTIC CDC CATEGORIES) */}
        {!isLiterature ? (
          <div className="space-y-10">
            {/* 1. Vocabulary */}
            {vocabularyQuestions.length > 0 && (
              <section id="vocabulary" className="space-y-4 scroll-mt-20">
                <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#554052]">
                      1. Ways with Words (Vocabulary & Dictionary Skills)
                    </h2>
                    <p className="text-xs sm:text-sm text-[#625A62] mt-0.5">
                      Word origins, antonyms, homographs, contextual definitions, and phonetic classifications.
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F2ECF1] text-[#554052] border border-[#E6DDE4] shrink-0">
                    {vocabularyQuestions.length} Items
                  </span>
                </div>
                <div>
                  {vocabularyQuestions.map((q, idx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={idx}
                      categoryLabel="Vocabulary Question"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* 2. Reading Comprehension */}
            {comprehensionQuestions.length > 0 && (
              <section id="comprehension" className="space-y-4 scroll-mt-20">
                <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#554052]">
                      2. Reading Comprehension
                    </h2>
                    <p className="text-xs sm:text-sm text-[#625A62] mt-0.5">
                      Direct textual questions, event chronologies, and inferential understanding.
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F2ECF1] text-[#554052] border border-[#E6DDE4] shrink-0">
                    {comprehensionQuestions.length} Items
                  </span>
                </div>
                <div>
                  {comprehensionQuestions.map((q, idx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={idx}
                      categoryLabel="Comprehension Question"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* 3. Critical Thinking */}
            {criticalThinkingQuestions.length > 0 && (
              <section id="critical-thinking" className="space-y-4 scroll-mt-20">
                <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#554052]">
                      3. Critical Thinking & Thematic Evaluation
                    </h2>
                    <p className="text-xs sm:text-sm text-[#625A62] mt-0.5">
                      Higher-order analytical essays, evaluating societal implications, ethics, and philosophical claims.
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F2ECF1] text-[#554052] border border-[#E6DDE4] shrink-0">
                    {criticalThinkingQuestions.length} Items
                  </span>
                </div>
                <div>
                  {criticalThinkingQuestions.map((q, idx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={idx}
                      categoryLabel="Critical Thinking"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* 4. Grammar */}
            {grammarQuestions.length > 0 && (
              <section id="grammar" className="space-y-4 scroll-mt-20">
                <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#554052]">
                      4. Grammar in Context
                    </h2>
                    <p className="text-xs sm:text-sm text-[#625A62] mt-0.5">
                      Prescribed CDC grammatical structures, transformation drills, and sentence synthesis.
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F2ECF1] text-[#554052] border border-[#E6DDE4] shrink-0">
                    {grammarQuestions.length} Items
                  </span>
                </div>
                <div>
                  {grammarQuestions.map((q, idx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={idx}
                      categoryLabel="Grammar Item"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* 5. Writing */}
            {writingQuestions.length > 0 && (
              <section id="writing" className="space-y-4 scroll-mt-20">
                <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#554052]">
                      5. Creative & Expository Writing
                    </h2>
                    <p className="text-xs sm:text-sm text-[#625A62] mt-0.5">
                      Official letters, formal emails, analytical essays, news reports, and structured paragraphs.
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F2ECF1] text-[#554052] border border-[#E6DDE4] shrink-0">
                    {writingQuestions.length} Items
                  </span>
                </div>
                <div>
                  {writingQuestions.map((q, idx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      index={idx}
                      categoryLabel="Writing Activity"
                      fontSize={fontSize}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          /* Literature Questions (Short Stories, Poems, Essays, Plays) */
          literatureQuestions.length > 0 && (
            <section id="literature-exercises" className="space-y-4 scroll-mt-20">
              <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#554052]">
                    Textual Questions & Literary Analysis
                  </h2>
                  <p className="text-xs sm:text-sm text-[#625A62] mt-0.5">
                    Detailed comprehension, thematic analysis, literary devices, and character evaluations.
                  </p>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F2ECF1] text-[#554052] border border-[#E6DDE4] shrink-0">
                  {literatureQuestions.length} Questions
                </span>
              </div>
              <div>
                {literatureQuestions.map((q, idx) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    index={idx}
                    categoryLabel="Literature Question"
                    fontSize={fontSize}
                  />
                ))}
              </div>
            </section>
          )
        )}

        {/* SECTION 3: COMPREHENSIVE CHAPTER NOTES & READING TEXT */}
        {note && (
          <section id="notes" className="space-y-6 scroll-mt-20 pt-4 border-t border-[#E6DDE4]">
            <div className="flex items-center gap-2 border-b border-[#E6DDE4] pb-3">
              <BookOpen className="w-5 h-5 text-[#795D73]" />
              <h2 className="text-xl sm:text-2xl font-bold text-[#554052]">
                Comprehensive Lesson Notes & Analysis
              </h2>
            </div>

            {/* Main Themes Callout */}
            {note.mainThemes && note.mainThemes.length > 0 && (
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#B77B58]" />
                  <span>Core Thematic Pillars</span>
                </span>
                <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#302A30]">
                  {note.mainThemes.map((th, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2 bg-white p-3 rounded-lg border border-[#E6DDE4]">
                      <span className="text-[#795D73] font-bold">•</span>
                      <span>{th}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Prescribed / Source Reading Text if present */}
            {note.lessonText && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between border-b border-[#F2ECF1] pb-2">
                  <h3 className="text-lg font-bold text-[#554052] flex items-center gap-2">
                    <Feather className="w-4 h-4 text-[#795D73]" />
                    <span>Prescribed Reading Text</span>
                  </h3>
                  <span className="text-xs text-[#817882]">Official Textbook Prose</span>
                </div>
                <div className={`text-[#302A30] leading-relaxed font-serif ${fontSize === 'large' ? 'text-lg sm:text-[19px]' : 'text-base sm:text-[17px]'}`}>
                  <MathRenderer content={note.lessonText} />
                </div>
              </div>
            )}

            {/* Detailed Subsection Explanations */}
            {note.sections && note.sections.length > 0 && (
              <div className="divide-y divide-[#E6DDE4]">
                {note.sections.map((sec, sIdx) => (
                  <div key={sIdx} className="py-4 first:pt-1 space-y-2.5">
                    <h3 className="text-lg font-bold text-[#554052]">{sec.heading}</h3>
                    <div className={`text-[#302A30] leading-relaxed ${fontSize === 'large' ? 'text-lg' : 'text-base sm:text-[17px]'}`}>
                      <MathRenderer content={sec.content} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Definitions & Terminology */}
            {note.definitions && note.definitions.length > 0 && (
              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#554052] block">
                  Essential Definitions & Concepts
                </span>
                <div className="grid sm:grid-cols-2 gap-3">
                  {note.definitions.map((df, dIdx) => (
                    <div key={dIdx} className="p-3.5 rounded-xl bg-white border border-[#E6DDE4] space-y-1">
                      <strong className="text-sm font-bold text-[#554052] block">{df.term}</strong>
                      <p className="text-xs sm:text-sm text-[#625A62]">{df.definition}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Common Mistakes to Avoid */}
            {note.commonMistakesToAvoid && note.commonMistakesToAvoid.length > 0 && (
              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-[#B77B58]" />
                  <span>Frequent Grammatical & Analytical Pitfalls to Avoid</span>
                </span>
                <div className="space-y-3">
                  {note.commonMistakesToAvoid.map((cm, cIdx) => (
                    <div key={cIdx} className="p-3.5 rounded-xl bg-white border border-[#E6DDE4] space-y-1.5">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 font-bold border border-rose-200">
                          Mistake
                        </span>
                        <span className="text-rose-900 line-through font-medium">{cm.mistake}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                          Correction
                        </span>
                        <span className="text-emerald-900 font-semibold">{cm.correction}</span>
                      </div>
                      {cm.why && (
                        <p className="text-[11px] text-[#625A62] pt-0.5 italic">
                          Why: {cm.why}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* SECTION 4: IMPORTANT & MODEL EXAMINATION QUESTIONS */}
        {importantQs.length > 0 && (
          <section id="important-questions" className="space-y-4 scroll-mt-20 pt-4 border-t border-[#E6DDE4]">
            <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#554052] flex items-center gap-2">
                  <Award className="w-6 h-6 text-[#B77B58]" />
                  <span>Important Questions & Board Exam Focus</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#625A62] mt-0.5">
                  Frequently tested questions with high exam probability and model marking criteria.
                </p>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F7F0E8] text-[#B77B58] border border-[#E6DDE4] shrink-0">
                {importantQs.length} Model Question{importantQs.length > 1 ? 's' : ''}
              </span>
            </div>

            <div className="divide-y divide-[#E6DDE4]">
              {importantQs.map((iq, iqIdx) => (
                <article
                  key={iq.id}
                  id={iq.id}
                  className="py-5 first:pt-2 space-y-3.5"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#F7F0E8] text-[#B77B58] border border-[#E6DDE4]">
                        Important Question {iqIdx + 1}
                      </span>
                      {iq.category && (
                        <span className="text-xs text-[#817882]">
                          • {iq.category}
                        </span>
                      )}
                    </div>
                    {iq.marks && (
                      <span className="text-xs font-bold text-[#554052]">
                        {iq.marks} Marks
                      </span>
                    )}
                  </div>

                  <div className={`text-[#554052] font-semibold leading-relaxed ${fontSize === 'large' ? 'text-lg' : 'text-base sm:text-[17px]'}`}>
                    <MathRenderer content={iq.questionText} />
                  </div>

                  {iq.solutionSummary && (
                    <div className="pl-3 border-l-2 border-[#B77B58]/60 text-xs sm:text-sm text-[#B77B58] font-medium flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-xs uppercase tracking-wider">Exam Summary Pointer</strong>
                        <span>{iq.solutionSummary}</span>
                      </div>
                    </div>
                  )}

                  {iq.fullVerifiedAnswer && (
                    <div className="pt-1 pl-3 sm:pl-4 border-l-2 border-[#795D73]/70 space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#554052] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#795D73]" />
                        <span>Comprehensive Model Board Solution</span>
                      </span>
                      <div className={`text-[#302A30] leading-relaxed overflow-x-auto ${fontSize === 'large' ? 'text-base sm:text-[17px]' : 'text-sm sm:text-[16px]'}`}>
                        <MathRenderer content={iq.fullVerifiedAnswer} />
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 5: SUMMARY & THEMATIC EXPOSITION (AT THE VERY END) */}
        {note?.summary && (
          <section id="summary" className="space-y-4 scroll-mt-20 pt-4 border-t border-[#E6DDE4]">
            <div className="flex items-center gap-2 border-b border-[#E6DDE4] pb-3">
              <Lightbulb className="w-5 h-5 text-[#B77B58]" />
              <h2 className="text-xl sm:text-2xl font-bold text-[#554052]">
                Summary & Thematic Exposition
              </h2>
            </div>
            <div className="rounded-xl border border-[#E6DDE4] bg-white p-4 sm:p-6">
              <div className={`text-[#302A30] leading-relaxed space-y-3 ${fontSize === 'large' ? 'text-lg' : 'text-base sm:text-[17px]'}`}>
                <MathRenderer content={note.summary} />
              </div>
            </div>
          </section>
        )}

        {/* BOTTOM NAVIGATION (PREVIOUS / NEXT CHAPTER) */}
        <footer className="pt-8 border-t border-[#E6DDE4]">
          <div className="grid sm:grid-cols-2 gap-4">
            {prevChapter ? (
              <Link
                href={`/subjects/g11-eng/chapters/${prevChapter.id}`}
                className="group p-5 rounded-2xl border border-[#E6DDE4] bg-white hover:bg-[#FAF8F8] hover:border-[#C7ACBE] transition-all shadow-xs flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F2ECF1] text-[#554052] flex items-center justify-center shrink-0 group-hover:bg-[#554052] group-hover:text-white transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs text-[#817882] block">Previous Lesson</span>
                  <strong className="text-sm font-bold text-[#554052] truncate block group-hover:text-[#795D73]">
                    {prevChapter.lessonTitle || prevChapter.title}
                  </strong>
                </div>
              </Link>
            ) : <div />}

            {nextChapter ? (
              <Link
                href={`/subjects/g11-eng/chapters/${nextChapter.id}`}
                className="group p-5 rounded-2xl border border-[#E6DDE4] bg-white hover:bg-[#FAF8F8] hover:border-[#C7ACBE] transition-all shadow-xs flex items-center justify-between gap-4 text-right sm:ml-auto w-full"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-xs text-[#817882] block">Next Lesson</span>
                  <strong className="text-sm font-bold text-[#554052] truncate block group-hover:text-[#795D73]">
                    {nextChapter.lessonTitle || nextChapter.title}
                  </strong>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#F2ECF1] text-[#554052] flex items-center justify-center shrink-0 group-hover:bg-[#554052] group-hover:text-white transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            ) : <div />}
          </div>
        </footer>
      </main>
    </div>
  );
}
