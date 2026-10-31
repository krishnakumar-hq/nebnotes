'use client';

import React, { useState, useMemo } from 'react';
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
} from 'lucide-react';
import { Breadcrumb } from './Breadcrumb';
import { MathRenderer } from './MathRenderer';
import { NepaliLessonVisual } from './NepaliVisuals';
import { GRADE11_NEPALI_CHAPTERS } from '../../shared/data/grade11NepaliCurriculum';
import { GRADE11_NEPALI_NOTES } from '../../shared/data/grade11NepaliNotes';
import { GRADE11_NEPALI_QUESTIONS } from '../../shared/data/grade11NepaliQuestions';
import { GRADE11_NEPALI_IMPORTANT_QUESTIONS } from '../../shared/data/grade11NepaliImportantQuestions';
import { SolvedQuestion, ImportantQuestion, ChapterNote, Chapter } from '../../shared/types';

interface NepaliLessonHubProps {
  chapterId: string;
}

export function NepaliLessonHub({ chapterId }: NepaliLessonHubProps) {
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  // Lookup chapter metadata
  const chapter: Chapter | undefined = useMemo(() => {
    return GRADE11_NEPALI_CHAPTERS.find(
      (c) => c.id === chapterId || c.lessonNumber === parseInt(chapterId.replace('g11-nep-p0', '').replace('g11-nep-p', ''))
    );
  }, [chapterId]);

  const lessonNumber = chapter?.lessonNumber || chapter?.number || 1;

  // Lookup note for this chapter
  const note: ChapterNote | undefined = useMemo(() => {
    return GRADE11_NEPALI_NOTES.find(
      (n) => n.chapterId === chapter?.id || n.lessonNumber === lessonNumber
    );
  }, [chapter?.id, lessonNumber]);

  // Lookup questions for this chapter
  const questions: SolvedQuestion[] = useMemo(() => {
    return GRADE11_NEPALI_QUESTIONS.filter(
      (q) => q.chapterId === chapter?.id || q.lessonNumber === lessonNumber
    );
  }, [chapter?.id, lessonNumber]);

  // Group questions by sectionName (e.g. शब्दभण्डार, बोध र अभिव्यक्ति, व्याकरण, सिर्जनात्मक लेखन)
  const groupedQuestions = useMemo(() => {
    const groups: { sectionName: string; questions: SolvedQuestion[] }[] = [];
    const sectionMap = new Map<string, SolvedQuestion[]>();

    questions.forEach((q) => {
      const sec = q.sectionName || 'अभ्यास';
      if (!sectionMap.has(sec)) {
        sectionMap.set(sec, []);
      }
      sectionMap.get(sec)!.push(q);
    });

    sectionMap.forEach((qList, secName) => {
      groups.push({ sectionName: secName, questions: qList });
    });

    return groups;
  }, [questions]);

  // Lookup important questions for this chapter
  const importantQuestions: ImportantQuestion[] = useMemo(() => {
    return GRADE11_NEPALI_IMPORTANT_QUESTIONS.filter(
      (iq) => iq.chapterId === chapter?.id || iq.lessonNumber === lessonNumber
    );
  }, [chapter?.id, lessonNumber]);

  // Prev / Next chapter navigation
  const currentIndex = GRADE11_NEPALI_CHAPTERS.findIndex((c) => c.id === chapter?.id);
  const prevChapter = currentIndex > 0 ? GRADE11_NEPALI_CHAPTERS[currentIndex - 1] : null;
  const nextChapter =
    currentIndex >= 0 && currentIndex < GRADE11_NEPALI_CHAPTERS.length - 1
      ? GRADE11_NEPALI_CHAPTERS[currentIndex + 1]
      : null;

  if (!chapter) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4 font-nepali">
        <h2 className="text-2xl font-bold text-[#29252A]">पाठ फेला परेन</h2>
        <p className="text-[#625A5D]">अनुरोध गरिएको नेपाली पाठको पहिचान हुन सकेन ।</p>
        <Link
          href="/subjects/g11-nep"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B42332] text-white font-medium text-sm shadow-xs hover:bg-[#891C2B] transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>कक्षा ११ नेपाली पाठ्यसूचीमा फर्कनुहोस्</span>
        </Link>
      </div>
    );
  }

  // Smooth scroll handler for in-page anchors
  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const bodyClass = fontSize === 'large' ? 'text-[19px] leading-[1.9]' : 'text-[18px] leading-[1.85]';

  return (
    <div className="min-h-screen bg-[#FFFCF8] text-[#29252A] pb-24 font-nepali">
      {/* Top Breadcrumb & Reading Settings Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#E9DDDF] sticky top-14 sm:top-16 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-x-auto min-w-0">
            <Link
              href="/subjects/g11-nep"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B42332] hover:text-[#891C2B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>कक्षा ११ अनिवार्य नेपाली</span>
            </Link>

            <span className="text-[#E9DDDF] shrink-0">•</span>

            <Breadcrumb
              items={[
                { label: 'कक्षा ११', href: '/grades/11' },
                { label: 'अनिवार्य नेपाली', href: '/subjects/g11-nep' },
                { label: `पाठ ${lessonNumber}: ${chapter.lessonTitle}` },
              ]}
            />
          </div>

          {/* Reading Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline text-xs text-[#81777A] font-medium">अक्षर:</span>
            <div className="inline-flex rounded-lg border border-[#E9DDDF] bg-white p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setFontSize('normal')}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                  fontSize === 'normal'
                    ? 'bg-[#B42332] text-white shadow-2xs'
                    : 'text-[#625A5D] hover:text-[#B42332]'
                }`}
                title="मानक आकार (१८px)"
              >
                १८px
              </button>
              <button
                type="button"
                onClick={() => setFontSize('large')}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                  fontSize === 'large'
                    ? 'bg-[#B42332] text-white shadow-2xs'
                    : 'text-[#625A5D] hover:text-[#B42332]'
                }`}
                title="ठूलो आकार (१९px)"
              >
                १९px
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Single Continuous Reading Container */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* ========================================================================= */}
        {/* 1. LESSON TITLE & HERO HEADER                                             */}
        {/* ========================================================================= */}
        <header className="rounded-3xl border border-[#E9DDDF] bg-linear-to-br from-[#FFFDFC] via-white to-[#FFF6EA] p-6 sm:p-9 shadow-sm relative overflow-hidden">
          <div className="relative z-10 max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3.5 py-1 text-xs font-extrabold text-[#B42332] border border-[#F3EAEA]">
                <span>पाठ {lessonNumber}</span>
                <span>•</span>
                <span>{chapter.unitTitle || 'साहित्यिक विधा'}</span>
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white text-[#625A5D] border border-[#E9DDDF]">
                कक्षा ११ अनिवार्य नेपाली (Nep. 001)
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white text-[#D69A35] border border-[#F3EAEA]">
                पूर्णाङ्क भार: {chapter.examWeightageMarks || 8} अङ्क
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#29252A] tracking-tight leading-tight">
                {chapter.title}
              </h1>
              {chapter.nepaliTitle && chapter.nepaliTitle !== chapter.title && (
                <p className="mt-1.5 text-base sm:text-lg font-semibold text-[#891C2B]">
                  {chapter.nepaliTitle}
                </p>
              )}
            </div>

            <p className="text-[17px] text-[#625A5D] leading-relaxed pt-1">
              {chapter.description}
            </p>

            {/* Quick Stats Pill Strip */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#625A5D]">
              <span className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 border border-[#E9DDDF] shadow-2xs">
                <Clock className="w-3.5 h-3.5 text-[#B42332]" />
                अध्ययन समय: ~{chapter.estimatedStudyTimeMinutes || 120} मिनेट
              </span>
              <span className="rounded-full bg-white px-3.5 py-1.5 border border-[#E9DDDF] shadow-2xs">
                हल गरिएका अभ्यास: {questions.length} प्रश्न
              </span>
              <span className="rounded-full bg-white px-3.5 py-1.5 border border-[#E9DDDF] shadow-2xs">
                उच्च प्राथमिकता प्रश्न: {importantQuestions.length}
              </span>
              <span className="rounded-full bg-white px-3.5 py-1.5 border border-[#E9DDDF] shadow-2xs text-[#D69A35]">
                पाठ्यक्रम विकास केन्द्र (CDC) आधिकारिक
              </span>
            </div>
          </div>
        </header>

        {/* ========================================================================= */}
        {/* 2. IN-PAGE TABLE OF CONTENTS (SMOOTH ANCHOR NAVIGATION)                   */}
        {/* ========================================================================= */}
        <section
          aria-label="पाठको विषयसूची"
          className="rounded-2xl border border-[#E9DDDF] bg-white p-5 sm:p-6 shadow-xs space-y-3"
        >
          <div className="flex items-center gap-2 border-b border-[#E9DDDF] pb-3 text-[#891C2B]">
            <ListOrdered className="w-5 h-5 text-[#B42332]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#29252A]">
              पाठ विषयसूची (द्रुत अवलोकन तथा सिधा पहुँच)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#625A5D]">
            यो सम्पूर्ण पाठ एउटै निरन्तर पृष्ठमा उपलब्ध छ । तल दिइएका शीर्षकहरूमा क्लिक गरी सोझै सम्बन्धित खण्डमा पुग्न सक्नुहुन्छ :
          </p>

          <nav className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => scrollToAnchor('sec-intro')}
              className="flex items-center gap-2 text-left rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-2.5 text-xs sm:text-sm font-bold text-[#29252A] hover:border-[#B42332] hover:bg-[#FFF0F1] hover:text-[#B42332] transition-all"
            >
              <span className="w-6 h-6 rounded-md bg-[#FFF0F1] text-[#B42332] grid place-items-center text-xs shrink-0">
                १
              </span>
              <span className="line-clamp-1">पाठ परिचय तथा पृष्ठभूमि</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToAnchor('sec-reading')}
              className="flex items-center gap-2 text-left rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-2.5 text-xs sm:text-sm font-bold text-[#29252A] hover:border-[#B42332] hover:bg-[#FFF0F1] hover:text-[#B42332] transition-all"
            >
              <span className="w-6 h-6 rounded-md bg-[#FFF6EA] text-[#D69A35] grid place-items-center text-xs shrink-0">
                २
              </span>
              <span className="line-clamp-1">मूल पाठ तथा विस्तृत व्याख्या</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToAnchor('sec-visual')}
              className="flex items-center gap-2 text-left rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-2.5 text-xs sm:text-sm font-bold text-[#29252A] hover:border-[#B42332] hover:bg-[#FFF0F1] hover:text-[#B42332] transition-all"
            >
              <span className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-800 grid place-items-center text-xs shrink-0">
                ३
              </span>
              <span className="line-clamp-1">शैक्षिक दृश्य तथा एनिमेसन</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToAnchor('sec-exercises')}
              className="flex items-center gap-2 text-left rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-2.5 text-xs sm:text-sm font-bold text-[#29252A] hover:border-[#B42332] hover:bg-[#FFF0F1] hover:text-[#B42332] transition-all"
            >
              <span className="w-6 h-6 rounded-md bg-[#FFF0F1] text-[#B42332] grid place-items-center text-xs shrink-0">
                ४
              </span>
              <span className="line-clamp-1">पाठ्यपुस्तकका सम्पूर्ण अभ्यास ({questions.length})</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToAnchor('sec-important')}
              className="flex items-center gap-2 text-left rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-2.5 text-xs sm:text-sm font-bold text-[#29252A] hover:border-[#B42332] hover:bg-[#FFF0F1] hover:text-[#B42332] transition-all"
            >
              <span className="w-6 h-6 rounded-md bg-amber-50 text-amber-800 grid place-items-center text-xs shrink-0">
                ५
              </span>
              <span className="line-clamp-1">महत्वपूर्ण बोर्ड प्रश्नोत्तर ({importantQuestions.length})</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToAnchor('sec-revision')}
              className="flex items-center gap-2 text-left rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-2.5 text-xs sm:text-sm font-bold text-[#29252A] hover:border-[#B42332] hover:bg-[#FFF0F1] hover:text-[#B42332] transition-all"
            >
              <span className="w-6 h-6 rounded-md bg-sky-50 text-sky-800 grid place-items-center text-xs shrink-0">
                ६
              </span>
              <span className="line-clamp-1">द्रुत पुनरावृत्ति र सचेतना</span>
            </button>
          </nav>
        </section>

        {/* ========================================================================= */}
        {/* 3. SECTION: पाठ परिचय तथा पृष्ठभूमि                                      */}
        {/* ========================================================================= */}
        <section
          id="sec-intro"
          className="rounded-3xl border border-[#E9DDDF] bg-white p-6 sm:p-9 shadow-xs space-y-6 scroll-mt-24"
        >
          <div className="flex items-center gap-3 border-b border-[#E9DDDF] pb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FFF0F1] grid place-items-center text-[#B42332]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#891C2B] uppercase tracking-wider block">
                खण्ड १
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#29252A]">
                पाठ परिचय, पृष्ठभूमि तथा साहित्यिक सन्दर्भ
              </h2>
            </div>
          </div>

          {/* Introduction Text */}
          {note?.introduction && (
            <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 sm:p-6 text-[#29252A]">
              <h3 className="text-base sm:text-lg font-bold text-[#891C2B] mb-2 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#D69A35]" />
                <span>परिचय तथा रचनाको उठान :</span>
              </h3>
              <p className={`${bodyClass} font-normal`}>{note.introduction}</p>
            </div>
          )}

          {/* Key Figures / Author / Characters Cards */}
          {note?.keyCharactersOrFigures && note.keyCharactersOrFigures.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-lg sm:text-xl font-bold text-[#29252A]">
                प्रमुख पात्र तथा स्रष्टा परिचय :
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {note.keyCharactersOrFigures.map((fig, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#E9DDDF] bg-white p-5 space-y-2 shadow-2xs hover:border-[#D69A35] transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base sm:text-lg font-bold text-[#891C2B]">{fig.name}</span>
                      <span className="text-xs px-3 py-1 rounded-full bg-[#FFF6EA] text-[#D69A35] font-semibold border border-[#E9DDDF]">
                        {fig.role}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#625A5D] leading-relaxed pt-1">
                      {fig.significance}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Core Themes */}
          {note?.mainThemes && note.mainThemes.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-lg sm:text-xl font-bold text-[#29252A]">
                पाठका मुख्य भाव तथा केन्द्रीय विचार :
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {note.mainThemes.map((theme, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-4 flex items-start gap-3.5"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#B42332] text-white grid place-items-center text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-sm sm:text-base text-[#29252A] leading-relaxed">
                      {theme}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ========================================================================= */}
        {/* 4. SECTION: मूल पाठ तथा विस्तृत व्याख्या                                  */}
        {/* ========================================================================= */}
        <section
          id="sec-reading"
          className="rounded-3xl border border-[#E9DDDF] bg-white p-6 sm:p-9 shadow-xs space-y-6 scroll-mt-24"
        >
          <div className="flex items-center gap-3 border-b border-[#E9DDDF] pb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FFF6EA] grid place-items-center text-[#D69A35]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#891C2B] uppercase tracking-wider block">
                खण्ड २
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#29252A]">
                मूल पाठ तथा विस्तृत अध्ययन सामग्री
              </h2>
            </div>
          </div>

          {/* Prescribed Lesson Text */}
          {note?.lessonText && (
            <article className="prose prose-slate max-w-none text-[#29252A] bg-[#FFFCF8] rounded-2xl p-6 sm:p-8 border border-[#E9DDDF] font-nepali">
              <div className={bodyClass}>
                <MathRenderer content={note.lessonText} />
              </div>
            </article>
          )}

          {/* Summary Card */}
          {note?.summary && (
            <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFF6EA] p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-2 text-[#891C2B]">
                <Lightbulb className="w-5 h-5 text-[#D69A35]" />
                <h3 className="text-base sm:text-lg font-bold">
                  पाठको संक्षिप्त सारांश तथा मूल निष्कर्ष
                </h3>
              </div>
              <p className={`${bodyClass} text-[#29252A]`}>
                {note.summary}
              </p>
            </div>
          )}

          {/* Detailed Subsections & Content Tables */}
          {note?.sections && note.sections.length > 0 && (
            <div className="space-y-6 pt-2">
              {note.sections.map((sec, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#E9DDDF] bg-white p-6 sm:p-8 shadow-xs space-y-4"
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-[#891C2B] border-b border-[#E9DDDF] pb-3">
                    {sec.heading}
                  </h3>
                  <div className={`prose prose-slate max-w-none text-[#29252A] font-nepali ${bodyClass}`}>
                    <MathRenderer content={sec.content} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ========================================================================= */}
        {/* 5. SECTION: शैक्षिक अन्तरक्रियात्मक दृश्य तथा एनिमेसन                      */}
        {/* ========================================================================= */}
        <section id="sec-visual" className="space-y-4 scroll-mt-24">
          <div className="flex items-center justify-between border-b border-[#E9DDDF] pb-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 grid place-items-center text-xs font-bold">
                ३
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#29252A] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D69A35]" />
                <span>शैक्षिक अन्तरक्रियात्मक दृश्य तथा एनिमेसन</span>
              </h2>
            </div>
            <span className="text-xs text-[#81777A]">सिकाइ सहजीकरण</span>
          </div>

          <NepaliLessonVisual lessonNumber={lessonNumber} />
        </section>

        {/* ========================================================================= */}
        {/* 6. SECTION: पाठ्यपुस्तकका सम्पूर्ण अभ्यास प्रश्न तथा पूर्ण उत्तर          */}
        {/* ========================================================================= */}
        <section
          id="sec-exercises"
          className="rounded-3xl border border-[#E9DDDF] bg-white p-6 sm:p-9 shadow-xs space-y-8 scroll-mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9DDDF] pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FFF0F1] grid place-items-center text-[#B42332]">
                <BookCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#891C2B] uppercase tracking-wider block">
                  खण्ड ४
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#29252A]">
                  पाठ्यपुस्तकका सम्पूर्ण अभ्यास प्रश्न तथा प्रमाणित समाधान
                </h2>
              </div>
            </div>
            <span className="rounded-full bg-[#FFF6EA] px-3.5 py-1 text-xs font-bold text-[#D69A35] border border-[#E9DDDF]">
              कुल {questions.length} अभ्यास प्रश्नहरू (सम्पूर्ण उत्तर तुरुन्तै देखिने)
            </span>
          </div>

          {/* Sequential Question Display (Categorized by Section with Fully Visible Answers) */}
          <div className="space-y-10">
            {groupedQuestions.map((group, gIdx) => (
              <div key={gIdx} className="space-y-6">
                <div className="flex items-center gap-2 border-b-2 border-[#B42332]/40 pb-2.5">
                  <span className="text-base sm:text-lg font-extrabold text-[#B42332]">
                    ● {group.sectionName}
                  </span>
                  <span className="text-xs font-semibold text-[#81777A]">
                    ({group.questions.length} प्रश्न)
                  </span>
                </div>

                <div className="space-y-6">
                  {group.questions.map((q, qIdx) => (
                    <article
                      key={q.id || `${gIdx}-${qIdx}`}
                      id={`question-${q.questionNumber || qIdx + 1}`}
                      className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-6 sm:p-7 shadow-xs space-y-4 hover:border-[#E6A0A7] transition-colors"
                    >
                      {/* Question Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9DDDF] pb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 rounded-lg bg-[#FFF0F1] text-[#B42332] font-extrabold text-xs sm:text-sm border border-[#F3EAEA]">
                            प्रश्न {q.questionNumber || qIdx + 1}
                          </span>
                          {q.sectionName && (
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FFF6EA] text-[#D69A35]">
                              {q.sectionName}
                            </span>
                          )}
                        </div>

                        {q.marks && (
                          <span className="text-xs font-semibold text-[#81777A]">
                            अङ्क भार: {q.marks} अङ्क
                          </span>
                        )}
                      </div>

                      {/* Question Text */}
                      <div className="text-base sm:text-[18px] font-bold text-[#29252A] leading-relaxed">
                        <MathRenderer content={q.questionText} />
                      </div>

                      {/* Intermediate Steps / Guidance (if present) */}
                      {q.intermediateSteps && q.intermediateSteps.length > 0 && (
                        <div className="rounded-xl border border-[#E9DDDF] bg-white p-4 text-xs sm:text-sm text-[#625A5D] space-y-1.5">
                          <span className="text-xs font-bold text-[#B42332] block">
                            समाधान प्रक्रिया तथा विचार बुँदाहरू :
                          </span>
                          <ul className="list-disc list-inside space-y-1">
                            {q.intermediateSteps.map((step, sIdx) => (
                              <li key={sIdx}>{step}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Final Answer Block — FULLY VISIBLE INLINE (NEVER COLLAPSED) */}
                      <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFBF5] p-5 sm:p-7 space-y-3">
                        <div className="flex items-center gap-2 text-[#891C2B]">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#891C2B]">
                            उत्तर (मानक पूर्ण समाधान) :
                          </span>
                        </div>
                        <div className={`${bodyClass} text-[#29252A] nepali-table-container overflow-x-auto`}>
                          <MathRenderer content={q.finalAnswer} />
                        </div>
                      </div>

                      {/* Conclusion or Linguistic Note */}
                      {q.conclusionOrNote && (
                        <div className="text-xs sm:text-sm text-[#625A5D] bg-white rounded-xl p-3.5 border border-[#E9DDDF] flex items-start gap-2.5">
                          <Lightbulb className="w-4 h-4 text-[#D69A35] shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-[#891C2B]">भाषिक तथा व्याकरणिक टिप्पणी: </strong>
                            <span>{q.conclusionOrNote}</span>
                          </div>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 7. SECTION: बोर्ड परीक्षाका उच्च-प्राथमिकता प्रश्न तथा प्रमाणित उत्तर       */}
        {/* ========================================================================= */}
        <section
          id="sec-important"
          className="rounded-3xl border border-[#E9DDDF] bg-white p-6 sm:p-9 shadow-xs space-y-6 scroll-mt-24"
        >
          <div className="flex items-center gap-3 border-b border-[#E9DDDF] pb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FFF0F1] grid place-items-center text-[#B42332]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#891C2B] uppercase tracking-wider block">
                खण्ड ५
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#29252A]">
                बोर्ड परीक्षाका सम्भावित तथा उच्च प्राथमिकता प्रश्नहरू
              </h2>
            </div>
          </div>

          <div className="space-y-6">
            {importantQuestions.map((iq, iqIdx) => (
              <article
                key={iq.id || iqIdx}
                className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-6 sm:p-7 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9DDDF] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-[#B42332] text-white font-bold text-xs sm:text-sm">
                      महत्वपूर्ण प्रश्न {iqIdx + 1}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FFF6EA] text-[#D69A35] border border-[#F3EAEA]">
                      {iq.frequencyLabel || 'NEB High-Yield'}
                    </span>
                  </div>
                  <span className="text-xs text-[#81777A]">पूर्णाङ्क: {iq.marks} अङ्क</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#29252A] leading-relaxed">
                  {iq.questionText}
                </h3>

                {iq.solutionSummary && (
                  <div className="rounded-xl bg-[#FFF0F1] p-3.5 border border-[#F3EAEA] text-xs sm:text-sm text-[#891C2B]">
                    <strong>संक्षिप्त दृष्टिकोण: </strong>
                    <span>{iq.solutionSummary}</span>
                  </div>
                )}

                <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 sm:p-7 space-y-2">
                  <span className="text-xs font-bold text-[#B42332] uppercase tracking-wider block">
                    पूर्ण प्रमाणित उत्तर (Detailed Model Answer) :
                  </span>
                  <div className={`${bodyClass} text-[#29252A] nepali-table-container overflow-x-auto`}>
                    <MathRenderer content={iq.fullVerifiedAnswer} />
                  </div>
                </div>

                {iq.keyPointsNeededForFullMarks && iq.keyPointsNeededForFullMarks.length > 0 && (
                  <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-4 text-xs sm:text-sm space-y-1.5">
                    <span className="text-xs font-bold text-[#D69A35] block">
                      पूर्ण अङ्कका लागि उत्तरमा हुनैपर्ने मुख्य बुँदाहरू :
                    </span>
                    <ul className="list-disc list-inside space-y-1 text-[#625A5D]">
                      {iq.keyPointsNeededForFullMarks.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 8. SECTION: द्रुत पुनरावृत्ति बुँदाहरू र परीक्षा सचेतना                     */}
        {/* ========================================================================= */}
        <section
          id="sec-revision"
          className="rounded-3xl border border-[#E9DDDF] bg-white p-6 sm:p-9 shadow-xs space-y-8 scroll-mt-24"
        >
          <div className="flex items-center gap-3 border-b border-[#E9DDDF] pb-4">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-800 grid place-items-center">
              <Lightbulb className="w-5 h-5 text-[#D69A35]" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#891C2B] uppercase tracking-wider block">
                खण्ड ६
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#29252A]">
                द्रुत पुनरावृत्ति तथा परीक्षा सचेतना
              </h2>
            </div>
          </div>

          {/* Quick Revision Checklist */}
          {note?.quickRevisionPoints && note.quickRevisionPoints.length > 0 && (
            <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFF6EA] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-[#891C2B]">
                <Lightbulb className="w-5 h-5 text-[#D69A35]" />
                <h3 className="text-lg sm:text-xl font-bold">
                  द्रुत पुनरावृत्ति बुँदाहरू (Quick Revision Points)
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {note.quickRevisionPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#E9DDDF] bg-white p-4 flex items-start gap-3 shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <p className="text-sm sm:text-base text-[#29252A] leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Common Pitfalls / Mistakes to Avoid */}
          {note?.commonMistakesToAvoid && note.commonMistakesToAvoid.length > 0 && (
            <div className="rounded-2xl border border-[#E9DDDF] bg-white p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-[#B42332]">
                <AlertCircle className="w-5 h-5" />
                <h3 className="text-lg sm:text-xl font-bold">
                  परीक्षामा विद्यार्थीहरूले झुक्किन नहुने सामान्य गल्तीहरू
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {note.commonMistakesToAvoid.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 space-y-2.5"
                  >
                    <div className="text-xs sm:text-sm font-bold text-[#B42332]">
                      <span>❌ सामान्य गल्ती: </span>
                      <span className="font-normal text-[#29252A]">{m.mistake}</span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-emerald-700">
                      <span>✅ सही तरिका: </span>
                      <span className="font-normal text-[#29252A]">{m.correction}</span>
                    </div>
                    <p className="text-xs text-[#81777A] pt-2 border-t border-[#E9DDDF]">
                      <strong>कारण:</strong> {m.why}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ========================================================================= */}
        {/* 9. PREV / NEXT LESSON FOOTER NAVIGATION                                   */}
        {/* ========================================================================= */}
        <footer className="pt-8 border-t border-[#E9DDDF]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevChapter ? (
              <Link
                href={`/subjects/g11-nep/chapters/${prevChapter.id}`}
                className="w-full sm:w-auto inline-flex items-center gap-3 rounded-2xl border border-[#E9DDDF] bg-white p-4 shadow-2xs hover:border-[#B42332] hover:bg-[#FFFDFC] transition-all"
              >
                <ArrowLeft className="w-5 h-5 text-[#B42332] shrink-0" />
                <div className="text-left">
                  <span className="text-xs font-bold text-[#81777A] block">अघिल्लो पाठ</span>
                  <span className="text-sm sm:text-base font-bold text-[#29252A]">
                    पाठ {prevChapter.lessonNumber || prevChapter.number}: {prevChapter.lessonTitle}
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextChapter ? (
              <Link
                href={`/subjects/g11-nep/chapters/${nextChapter.id}`}
                className="w-full sm:w-auto inline-flex items-center justify-end gap-3 rounded-2xl border border-[#E9DDDF] bg-white p-4 shadow-2xs hover:border-[#B42332] hover:bg-[#FFFDFC] transition-all"
              >
                <div className="text-right">
                  <span className="text-xs font-bold text-[#81777A] block">पछिल्लो पाठ</span>
                  <span className="text-sm sm:text-base font-bold text-[#29252A]">
                    पाठ {nextChapter.lessonNumber || nextChapter.number}: {nextChapter.lessonTitle}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-[#B42332] shrink-0" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </footer>
      </main>
    </div>
  );
}
