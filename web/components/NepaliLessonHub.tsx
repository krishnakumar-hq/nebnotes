'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  FileText,
  HelpCircle,
  Sparkles,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  ArrowRight,
  Layers,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Clock,
  RotateCcw,
  BookCheck,
  Bookmark,
  Share2,
  ExternalLink,
} from 'lucide-react';
import { Breadcrumb } from './Breadcrumb';
import { MathRenderer } from './MathRenderer';
import { NepaliLessonVisual } from './NepaliVisuals';
import { dataStore } from '../lib/dataStore';
import { GRADE11_NEPALI_CHAPTERS } from '../../shared/data/grade11NepaliCurriculum';
import { GRADE11_NEPALI_NOTES } from '../../shared/data/grade11NepaliNotes';
import { GRADE11_NEPALI_QUESTIONS } from '../../shared/data/grade11NepaliQuestions';
import { GRADE11_NEPALI_IMPORTANT_QUESTIONS } from '../../shared/data/grade11NepaliImportantQuestions';
import { SolvedQuestion, ImportantQuestion, ChapterNote, Chapter } from '../../shared/types';

export type NepaliLearningModule = 'context' | 'study' | 'exercises' | 'revision';

interface ModuleTabConfig {
  id: NepaliLearningModule;
  label: string;
  sublabel: string;
  icon: React.ElementType;
}

const MODULE_TABS: ModuleTabConfig[] = [
  {
    id: 'context',
    label: 'पाठ परिचय तथा पृष्ठभूमि',
    sublabel: 'लेखक परिचय, विधा, सन्दर्भ र मूल भाव',
    icon: BookOpen,
  },
  {
    id: 'study',
    label: 'पाठ अध्ययन तथा व्याख्या',
    sublabel: 'मूल पाठ, गहन व्याख्या, चरित्र तथा एनिमेसन',
    icon: FileText,
  },
  {
    id: 'exercises',
    label: 'अभ्यास प्रश्न तथा उत्तर',
    sublabel: 'शब्दभण्डार, बोध, व्याकरण र सिर्जनात्मक लेखन',
    icon: HelpCircle,
  },
  {
    id: 'revision',
    label: 'महत्वपूर्ण प्रश्न तथा पुनरावृत्ति',
    sublabel: 'बोर्ड परीक्षा उच्च-प्राथमिकता प्रश्न र सारांश',
    icon: Sparkles,
  },
];

interface NepaliLessonHubProps {
  chapterId: string;
}

export function NepaliLessonHub({ chapterId }: NepaliLessonHubProps) {
  const [activeModule, setActiveModule] = useState<NepaliLearningModule>('context');
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  // Question section filter state (e.g., 'all', 'शब्दभण्डार', 'बोध र अभिव्यक्ति', 'व्याकरण', 'सिर्जनात्मक लेखन')
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);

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
    const list = GRADE11_NEPALI_QUESTIONS.filter(
      (q) => q.chapterId === chapter?.id || q.lessonNumber === lessonNumber
    );
    return list;
  }, [chapter?.id, lessonNumber]);

  // Available sections for filtering
  const availableSections = useMemo(() => {
    const secs = new Set<string>();
    questions.forEach((q) => {
      if (q.sectionName) secs.add(q.sectionName);
    });
    return Array.from(secs);
  }, [questions]);

  // Filtered questions
  const filteredQuestions = useMemo(() => {
    if (selectedSection === 'all') return questions;
    return questions.filter((q) => q.sectionName === selectedSection);
  }, [questions, selectedSection]);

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
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B42332] text-white font-medium text-sm shadow-apple-sm hover:bg-[#891C2B] transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>कक्षा ११ नेपाली पाठ्यसूचीमा फर्कनुहोस्</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFCF8] text-[#29252A] pb-24 font-nepali">
      {/* Top Breadcrumb & Navigation Bar */}
      <div className="bg-white/90 backdrop-blur-md border-b border-[#E9DDDF] sticky top-14 sm:top-16 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-x-auto min-w-0">
            <Link
              href="/subjects/g11-nep"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#B42332] hover:text-[#891C2B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>कक्षा ११ अनिवार्य नेपाली</span>
            </Link>

            <span className="text-[#E9DDDF] shrink-0">•</span>

            <Breadcrumb
              items={[
                { label: 'Grade 11 Subjects', href: '/grades/11' },
                { label: 'अनिवार्य नेपाली', href: '/subjects/g11-nep' },
                { label: `पाठ ${lessonNumber}: ${chapter.lessonTitle}` },
              ]}
            />
          </div>

          {/* Reading Controls */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs text-[#81777A] font-medium">अक्षरको आकार:</span>
            <div className="inline-flex rounded-lg border border-[#E9DDDF] bg-white p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setFontSize('normal')}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                  fontSize === 'normal'
                    ? 'bg-[#B42332] text-white shadow-2xs'
                    : 'text-[#625A5D] hover:text-[#B42332]'
                }`}
                title="सामान्य अक्षर"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontSize('large')}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                  fontSize === 'large'
                    ? 'bg-[#B42332] text-white shadow-2xs'
                    : 'text-[#625A5D] hover:text-[#B42332]'
                }`}
                title="ठूलो अक्षर"
              >
                A+
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Lesson Hero Header Card */}
        <header className="rounded-3xl border border-[#E9DDDF] bg-linear-to-br from-[#FFFDFC] via-white to-[#FFF6EA] p-6 sm:p-9 shadow-sm relative overflow-hidden">
          <div className="relative z-10 max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3.5 py-1 text-xs font-extrabold text-[#B42332] border border-[#F3EAEA]">
                <span>पाठ {lessonNumber}</span>
                <span>•</span>
                <span>{chapter.unitTitle || 'साहित्यिक रचना'}</span>
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white text-[#625A5D] border border-[#E9DDDF]">
                कक्षा ११ अनिवार्य नेपाली (Nep. 001)
              </span>
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-white text-[#D69A35] border border-[#F3EAEA]">
                पूर्णाङ्क भार: {chapter.examWeightageMarks || 8} अङ्क
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#29252A] tracking-tight leading-tight">
                {chapter.title}
              </h1>
              {chapter.nepaliTitle && chapter.nepaliTitle !== chapter.title && (
                <p className="mt-1.5 text-base sm:text-lg font-semibold text-[#891C2B]">
                  {chapter.nepaliTitle}
                </p>
              )}
            </div>

            <p className="text-base sm:text-[17px] text-[#625A5D] leading-relaxed pt-1">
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

        {/* 4 Prominent Learning Modules Navigation */}
        <nav
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          aria-label="नेपाली सिकाइ क्षेत्रहरू"
        >
          {MODULE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveModule(tab.id)}
                className={`flex flex-col items-start rounded-2xl border p-4 sm:p-5 text-left transition-all ${
                  isActive
                    ? 'border-[#B42332] bg-white shadow-md ring-2 ring-[#B42332]/25 -translate-y-0.5'
                    : 'border-[#E9DDDF] bg-white/80 hover:border-[#D69A35] hover:bg-white'
                }`}
              >
                <div
                  className={`grid h-10 w-10 place-items-center rounded-xl transition-colors ${
                    isActive ? 'bg-[#B42332] text-white shadow-2xs' : 'bg-[#FFF0F1] text-[#891C2B]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-3 text-base sm:text-[17px] font-bold text-[#29252A] leading-snug">
                  {tab.label}
                </span>
                <span className="mt-1 line-clamp-2 text-xs text-[#625A5D]">
                  {tab.sublabel}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Module Content View */}
        <div className={`space-y-8 ${fontSize === 'large' ? 'text-lg sm:text-[19px]' : 'text-base sm:text-[17px]'}`}>
          {/* ========================================================================= */}
          {/* MODULE 1: पाठ परिचय तथा पृष्ठभूमि (Introduction, Background & Context)    */}
          {/* ========================================================================= */}
          {activeModule === 'context' && (
            <div className="space-y-8">
              {/* Dedicated Background / Context Section (Explicit Requirement) */}
              <section className="rounded-2xl border border-[#E9DDDF] bg-white p-6 sm:p-8 shadow-xs space-y-5">
                <div className="flex items-center gap-2.5 border-b border-[#E9DDDF] pb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF0F1] grid place-items-center text-[#B42332]">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#29252A]">
                      पाठको पृष्ठभूमि तथा सन्दर्भ
                    </h2>
                    <span className="text-xs text-[#81777A]">ऐतिहासिक, साहित्यिक तथा सामाजिक सन्दर्भ</span>
                  </div>
                </div>

                {/* Introduction Text */}
                {note?.introduction && (
                  <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 leading-relaxed text-[#29252A]">
                    <h3 className="text-base font-bold text-[#891C2B] mb-2">परिचय तथा रचनाको उठान :</h3>
                    <p className="font-normal leading-[1.85]">{note.introduction}</p>
                  </div>
                )}

                {/* Key Figures / Author / Characters Cards */}
                {note?.keyCharactersOrFigures && note.keyCharactersOrFigures.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-[#29252A]">
                      प्रमुख पात्र तथा स्रष्टा परिचय :
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {note.keyCharactersOrFigures.map((fig, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-[#E9DDDF] bg-white p-4 space-y-1.5 shadow-2xs hover:border-[#D69A35] transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-base font-bold text-[#891C2B]">{fig.name}</span>
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FFF6EA] text-[#D69A35] font-semibold border border-[#E9DDDF]">
                              {fig.role}
                            </span>
                          </div>
                          <p className="text-sm text-[#625A5D] leading-relaxed pt-1">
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
                    <h3 className="text-lg font-bold text-[#29252A]">
                      पाठका मुख्य भाव तथा केन्द्रीय विचार :
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {note.mainThemes.map((theme, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-3.5 flex items-start gap-3"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#B42332] text-white grid place-items-center text-xs font-bold shrink-0 mt-0.5">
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

              {/* Working Educational Animation / Diagram Section */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-[#29252A] flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#D69A35]" />
                    <span>शैक्षिक अन्तरक्रियात्मक दृश्य तथा एनिमेसन</span>
                  </h3>
                  <span className="text-xs text-[#81777A]">अध्ययन सहजीकरण</span>
                </div>
                <NepaliLessonVisual lessonNumber={lessonNumber} />
              </section>
            </div>
          )}

          {/* ========================================================================= */}
          {/* MODULE 2: पाठ अध्ययन तथा व्याख्या (Study Text, Analysis & Detailed Notes) */}
          {/* ========================================================================= */}
          {activeModule === 'study' && (
            <div className="space-y-8">
              {/* Prescribed Lesson Text / Detailed Synopsis */}
              {note?.lessonText && (
                <section className="rounded-2xl border border-[#E9DDDF] bg-white p-6 sm:p-9 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9DDDF] pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#FFF6EA] grid place-items-center text-[#D69A35]">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#29252A]">
                          पाठको मूल पाठ तथा विस्तृत अध्ययन सामग्री
                        </h2>
                        <span className="text-xs text-[#81777A]">
                          पाठ्यक्रम विकास केन्द्र (CDC) आधिकारिक पाठ संरचना
                        </span>
                      </div>
                    </div>
                  </div>

                  <article className="prose prose-slate max-w-none text-[#29252A] leading-[1.9] space-y-4 bg-[#FFFCF8] rounded-xl p-5 sm:p-7 border border-[#E9DDDF] font-nepali">
                    <MathRenderer content={note.lessonText} />
                  </article>
                </section>
              )}

              {/* Summary Card */}
              {note?.summary && (
                <section className="rounded-2xl border border-[#E9DDDF] bg-[#FFF6EA] p-6 sm:p-8 space-y-3">
                  <div className="flex items-center gap-2 text-[#891C2B]">
                    <Lightbulb className="w-5 h-5 text-[#D69A35]" />
                    <h3 className="text-base sm:text-lg font-bold">
                      पाठको संक्षिप्त सारांश तथा निष्कर्ष
                    </h3>
                  </div>
                  <p className="text-base sm:text-[17px] leading-relaxed text-[#29252A]">
                    {note.summary}
                  </p>
                </section>
              )}

              {/* Detailed Sections & Analysis Tables */}
              {note?.sections && note.sections.length > 0 && (
                <div className="space-y-6">
                  {note.sections.map((sec, idx) => (
                    <section
                      key={idx}
                      className="rounded-2xl border border-[#E9DDDF] bg-white p-6 sm:p-8 shadow-xs space-y-4"
                    >
                      <h3 className="text-xl sm:text-2xl font-bold text-[#891C2B] border-b border-[#E9DDDF] pb-3">
                        {sec.heading}
                      </h3>
                      <div className="prose prose-slate max-w-none text-[#29252A] leading-[1.85] font-nepali">
                        <MathRenderer content={sec.content} />
                      </div>
                    </section>
                  ))}
                </div>
              )}

              {/* Working Educational Animation in Study Area */}
              <section className="space-y-4">
                <h3 className="text-xl font-bold text-[#29252A] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#D69A35]" />
                  <span>पाठको दृश्य अवधारणा तथा एनिमेसन</span>
                </h3>
                <NepaliLessonVisual lessonNumber={lessonNumber} />
              </section>
            </div>
          )}

          {/* ========================================================================= */}
          {/* MODULE 3: अभ्यास प्रश्न तथा उत्तर (Textbook Exercises & Step-by-Step QA) */}
          {/* ========================================================================= */}
          {activeModule === 'exercises' && (
            <div className="space-y-6">
              {/* Exercise Filter Header */}
              <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 sm:p-7 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9DDDF] pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#FFF0F1] grid place-items-center text-[#B42332]">
                      <BookCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#29252A]">
                        पाठ्यपुस्तकका सम्पूर्ण अभ्यास प्रश्न तथा उत्तर
                      </h2>
                      <span className="text-xs text-[#81777A]">
                        कुल {filteredQuestions.length} / {questions.length} प्रश्नहरू उपलब्ध
                      </span>
                    </div>
                  </div>
                </div>

                {/* Section Filter Pills */}
                {availableSections.length > 1 && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#81777A] uppercase tracking-wider block">
                      अभ्यास खण्ड छान्नुहोस् :
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedSection('all')}
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                          selectedSection === 'all'
                            ? 'bg-[#B42332] text-white shadow-2xs'
                            : 'bg-[#FFFDFC] text-[#625A5D] border border-[#E9DDDF] hover:border-[#D69A35]'
                        }`}
                      >
                        सबै अभ्यासहरू ({questions.length})
                      </button>
                      {availableSections.map((secName) => {
                        const count = questions.filter((q) => q.sectionName === secName).length;
                        return (
                          <button
                            key={secName}
                            type="button"
                            onClick={() => setSelectedSection(secName)}
                            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                              selectedSection === secName
                                ? 'bg-[#B42332] text-white shadow-2xs'
                                : 'bg-[#FFFDFC] text-[#625A5D] border border-[#E9DDDF] hover:border-[#D69A35]'
                            }`}
                          >
                            {secName} ({count})
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Questions List */}
              <div className="space-y-5">
                {filteredQuestions.map((q, qIdx) => {
                  const isExpanded = expandedQuestionId === q.id || filteredQuestions.length <= 3;
                  return (
                    <article
                      key={q.id || qIdx}
                      id={`question-${q.questionNumber || qIdx + 1}`}
                      className="rounded-2xl border border-[#E9DDDF] bg-white p-6 sm:p-7 shadow-xs space-y-4 hover:border-[#E6A0A7] transition-colors"
                    >
                      {/* Question Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9DDDF] pb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 rounded-lg bg-[#FFF0F1] text-[#B42332] font-extrabold text-xs border border-[#F3EAEA]">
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
                            अङ्क भार: {q.marks}
                          </span>
                        )}
                      </div>

                      {/* Question Text */}
                      <div className="text-base sm:text-[18px] font-bold text-[#29252A] leading-relaxed">
                        <MathRenderer content={q.questionText} />
                      </div>

                      {/* Intermediate Steps / Guidance (if present) */}
                      {q.intermediateSteps && q.intermediateSteps.length > 0 && (
                        <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-4 text-xs sm:text-sm text-[#625A5D] space-y-1.5">
                          <span className="text-xs font-bold text-[#B42332] block">
                            समाधान प्रक्रिया तथा बुँदाहरू :
                          </span>
                          <ul className="list-disc list-inside space-y-1">
                            {q.intermediateSteps.map((step, sIdx) => (
                              <li key={sIdx}>{step}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Final Answer Block */}
                      <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-5 sm:p-6 space-y-3">
                        <div className="flex items-center gap-2 text-[#891C2B]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span className="text-xs font-extrabold uppercase tracking-wider">
                            मानक नमुना उत्तर :
                          </span>
                        </div>
                        <div className="text-base sm:text-[17px] text-[#29252A] leading-[1.85] font-normal nepali-table-container">
                          <MathRenderer content={q.finalAnswer} />
                        </div>
                      </div>

                      {/* Conclusion or Linguistic Note */}
                      {q.conclusionOrNote && (
                        <div className="text-xs sm:text-sm text-[#625A5D] bg-white rounded-lg p-3 border border-[#E9DDDF] flex items-start gap-2">
                          <Lightbulb className="w-4 h-4 text-[#D69A35] shrink-0 mt-0.5" />
                          <div>
                            <strong>भाषिक तथा साहित्यिक टिप्पणी: </strong>
                            <span>{q.conclusionOrNote}</span>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* MODULE 4: महत्वपूर्ण प्रश्न तथा पुनरावृत्ति (Revision & High-Yield Qs)      */}
          {/* ========================================================================= */}
          {activeModule === 'revision' && (
            <div className="space-y-8">
              {/* High-Yield Board Exam Questions */}
              <section className="rounded-2xl border border-[#E9DDDF] bg-white p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex items-center gap-2.5 border-b border-[#E9DDDF] pb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF0F1] grid place-items-center text-[#B42332]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#29252A]">
                      बोर्ड परीक्षाका सम्भावित तथा उच्च प्राथमिकता प्रश्नहरू
                    </h2>
                    <span className="text-xs text-[#81777A]">
                      विगतका परीक्षा प्रवृत्ति तथा पाठ्यक्रम आधारित विशेष प्रश्नोत्तर
                    </span>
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
                          <span className="px-3 py-1 rounded-lg bg-[#B42332] text-white font-bold text-xs">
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
                          <strong>संक्षिप्त उत्तर दृष्टिकोण: </strong>
                          <span>{iq.solutionSummary}</span>
                        </div>
                      )}

                      <div className="rounded-xl border border-[#E9DDDF] bg-white p-5 sm:p-6 space-y-2">
                        <span className="text-xs font-bold text-[#B42332] uppercase tracking-wider block">
                          पूर्ण प्रमाणित उत्तर (Detailed Model Answer) :
                        </span>
                        <div className="text-base sm:text-[17px] leading-[1.85] text-[#29252A]">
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

              {/* Quick Revision Checklist */}
              {note?.quickRevisionPoints && note.quickRevisionPoints.length > 0 && (
                <section className="rounded-2xl border border-[#E9DDDF] bg-[#FFF6EA] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2 text-[#891C2B]">
                    <Lightbulb className="w-5 h-5 text-[#D69A35]" />
                    <h3 className="text-lg sm:text-xl font-bold">
                      द्रुत पुनरावृत्ति बुँदाहरू (Quick Revision Points)
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {note.quickRevisionPoints.map((point, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-[#E9DDDF] bg-white p-3.5 flex items-start gap-3 shadow-2xs"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                        <p className="text-sm sm:text-base text-[#29252A] leading-relaxed">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Common Pitfalls / Mistakes to Avoid */}
              {note?.commonMistakesToAvoid && note.commonMistakesToAvoid.length > 0 && (
                <section className="rounded-2xl border border-[#E9DDDF] bg-white p-6 sm:p-8 shadow-xs space-y-4">
                  <div className="flex items-center gap-2 text-[#B42332]">
                    <AlertCircle className="w-5 h-5" />
                    <h3 className="text-lg sm:text-xl font-bold">
                      परीक्षामा विद्यार्थीहरूले झुक्किन नहुने कुराहरू
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {note.commonMistakesToAvoid.map((m, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-4 space-y-2"
                      >
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#B42332]">
                          <span>❌ सामान्य गल्ती: </span>
                          <span className="font-normal">{m.mistake}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                          <span>✅ सही तरिका: </span>
                          <span className="font-normal">{m.correction}</span>
                        </div>
                        <p className="text-xs text-[#81777A] pt-1 border-t border-[#E9DDDF]">
                          <strong>कारण:</strong> {m.why}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Prev / Next Lesson Footer Navigation */}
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
