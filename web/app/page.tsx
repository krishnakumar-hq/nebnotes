'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  BookOpen,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Atom,
  TrendingUp,
  FileText,
  HelpCircle,
  Award,
  CheckCircle2,
  Bookmark,
  Layers,
  ChevronRight,
  Flame,
  Zap,
} from 'lucide-react';
import { SearchModal } from '../components/SearchModal';
import { dataStore } from '../lib/dataStore';

export const runtime = 'edge';

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const grades = dataStore.getGrades();
  const popularSubjects = dataStore.getSubjects().slice(0, 6);
  const sampleNotes = dataStore.getAllNotes();
  const sampleQuestions = dataStore.getQuestions().slice(0, 4);
  const sampleAssignments = dataStore.getAssignments().slice(0, 2);
  const sampleImportant = dataStore.getImportantQuestions().slice(0, 3);
  const sampleModelPapers = dataStore.getModelPapers().slice(0, 2);

  return (
    <div className="space-y-16 pb-16">
      {/* 1. HERO SECTION WITH PROMINENT SEARCH */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-16 bg-gradient-to-b from-cream-100/60 via-cream-50 to-cream-50 border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            {/* Tagline Pill */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-nepal-teal-soft border border-nepal-teal/20 text-nepal-teal text-xs font-semibold shadow-soft">
              <Sparkles className="w-3.5 h-3.5 text-nepal-teal" />
              <span>Nepal Curriculum CDC & NEB Aligned • Grades 6 to 12</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-nepal-navy leading-[1.15]">
              Everything You Need to <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-nepal-teal to-emerald-600">
                Learn, Practice & Prepare.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-nepal-slate max-w-2xl mx-auto leading-relaxed">
              Clear chapter notes, verified step-by-step solutions, assignment breakdowns, and exam preparation designed specifically for students across Nepal.
            </p>

            {/* Prominent Search Bar (Immediate utility on first screen!) */}
            <div className="pt-2 max-w-2xl mx-auto">
              <div
                onClick={() => setSearchOpen(true)}
                className="cursor-pointer bg-white rounded-2xl p-2 sm:p-2.5 shadow-card border-2 border-cream-300 hover:border-nepal-teal transition-all flex items-center space-x-3 group"
              >
                <div className="w-10 h-10 rounded-xl bg-nepal-teal-soft text-nepal-teal flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Search className="w-5 h-5" />
                </div>
                <div className="flex-1 text-left">
                  <span className="text-xs sm:text-sm text-gray-400 group-hover:text-nepal-navy transition-colors font-medium">
                    Search your class, subject, chapter, or question...
                  </span>
                </div>
                <div className="flex items-center space-x-1.5 shrink-0">
                  <span className="hidden sm:inline-block px-2.5 py-1 text-[11px] font-semibold bg-cream-100 text-nepal-slate rounded-lg border border-cream-300">
                    Ctrl K
                  </span>
                  <div className="px-4 py-2 rounded-xl bg-nepal-teal text-white text-xs font-bold shadow-soft">
                    Search
                  </div>
                </div>
              </div>

              {/* Quick Jump Suggestions */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-xs text-nepal-slate">
                <span className="text-gray-400 text-[11px]">Popular searches:</span>
                {[
                  'Class 12 Physics',
                  'Forfeiture of Shares',
                  'SEE Class 10 Gravitation',
                  'Compound Interest',
                  'NEB 2080 Model Sets',
                ].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchOpen(true)}
                    className="px-2.5 py-0.5 rounded-full bg-cream-100 hover:bg-cream-200 text-nepal-navy text-[11px] font-medium transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK-SELECTION CARDS FOR GRADES 6–12 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-nepal-navy">
              Select Your Grade Level
            </h2>
            <p className="text-xs sm:text-sm text-nepal-slate">
              Complete subject syllabi and learning resources for Nepal&apos;s school curriculum
            </p>
          </div>
          <Link
            href="/grades"
            className="text-xs font-semibold text-nepal-teal hover:underline flex items-center gap-1"
          >
            <span>View All Grades</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {grades.map((g) => {
            const getBadgeInfo = (id: string) => {
              if (id === '12') return { text: 'NEB Board', color: 'bg-teal-50 text-teal-700 border-teal-200' };
              if (id === '11') return { text: 'NEB Board', color: 'bg-teal-50 text-teal-700 border-teal-200' };
              if (id === '10') return { text: 'SEE Board', color: 'bg-amber-50 text-amber-800 border-amber-200 font-bold' };
              if (id === '8') return { text: 'BLE Board', color: 'bg-indigo-50 text-indigo-800 border-indigo-200 font-bold' };
              if (id === '9') return { text: 'Secondary', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
              return { text: 'Basic Level', color: 'bg-slate-50 text-slate-700 border-slate-200' };
            };
            const badge = getBadgeInfo(g.id);

            return (
              <Link
                key={g.id}
                href={`/grades/${g.id}`}
                className="bg-white rounded-2xl p-4 border border-cream-200 hover:border-nepal-teal hover:shadow-card transition-all text-center group flex flex-col justify-between"
              >
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border inline-block mb-1.5 ${badge.color}`}>
                    {badge.text}
                  </span>
                  <h3 className="text-lg font-bold text-nepal-navy group-hover:text-nepal-teal transition-colors">
                    {g.name}
                  </h3>
                  <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                    {g.nepaliName}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-cream-100 flex items-center justify-center text-[11px] font-semibold text-nepal-teal group-hover:translate-x-0.5 transition-transform">
                  <span>Browse</span>
                  <ChevronRight className="w-3 h-3 ml-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. DEDICATED SCIENCE & MANAGEMENT ENTRY POINTS (Grade 11 & 12 Focus) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Science Stream Card */}
          <div className="bg-gradient-to-br from-nepal-teal/10 via-white to-emerald-50/50 rounded-3xl p-6 sm:p-8 border border-nepal-teal/20 shadow-card flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-3 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-nepal-teal text-white flex items-center justify-center shadow-soft">
                <Atom className="w-6 h-6" />
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
                  Grades 11 & 12
                </span>
                <span className="text-xs text-gray-400">• CDC Aligned</span>
              </div>
              <h3 className="text-2xl font-bold text-nepal-navy">
                Science Stream Hub
              </h3>
              <p className="text-xs sm:text-sm text-nepal-slate leading-relaxed">
                Master Physics, Chemistry, Biology, Mathematics, and Computer Science with step-by-step numerical derivations, formula sheets, and past board trends.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Rotational Dynamics', 'Ionic Equilibrium', 'Calculus Integration', 'Genetics', 'DBMS C++'].map((topic) => (
                  <span
                    key={topic}
                    className="text-[11px] font-medium bg-white px-2.5 py-1 rounded-lg border border-cream-200 text-nepal-navy"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-6 mt-4 border-t border-cream-200/80 flex items-center justify-between">
              <Link
                href="/grades/12?stream=science"
                className="inline-flex items-center space-x-2 text-xs font-bold text-nepal-teal hover:text-nepal-teal-dark"
              >
                <span>Enter Class 12 Science</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/grades/11?stream=science"
                className="text-xs font-semibold text-nepal-slate hover:text-nepal-navy"
              >
                Class 11 Science →
              </Link>
            </div>
          </div>

          {/* Management Stream Card */}
          <div className="bg-gradient-to-br from-amber-500/10 via-white to-orange-50/50 rounded-3xl p-6 sm:p-8 border border-amber-500/20 shadow-card flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-3 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-soft">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 uppercase tracking-wider">
                  Grades 11 & 12
                </span>
                <span className="text-xs text-gray-400">• CDC Aligned</span>
              </div>
              <h3 className="text-2xl font-bold text-nepal-navy">
                Management Stream Hub
              </h3>
              <p className="text-xs sm:text-sm text-nepal-slate leading-relaxed">
                Comprehensive practical guidance on Principles of Accounting, Economics, Business Studies, and Business Mathematics with Nepal Company Act formats.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Share Capital & Forfeiture', 'Cash Flow Statement', 'National Income', 'Financial Math', 'Management Principles'].map((topic) => (
                  <span
                    key={topic}
                    className="text-[11px] font-medium bg-white px-2.5 py-1 rounded-lg border border-cream-200 text-nepal-navy"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-6 mt-4 border-t border-cream-200/80 flex items-center justify-between">
              <Link
                href="/grades/12?stream=management"
                className="inline-flex items-center space-x-2 text-xs font-bold text-amber-700 hover:text-amber-800"
              >
                <span>Enter Class 12 Management</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/grades/11?stream=management"
                className="text-xs font-semibold text-nepal-slate hover:text-nepal-navy"
              >
                Class 11 Management →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. POPULAR SUBJECTS QUICK ACCESS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-nepal-navy">
              Popular Subjects
            </h2>
            <p className="text-xs sm:text-sm text-nepal-slate">
              Curriculum guides, chapter notes, and solutions ready for instant study
            </p>
          </div>
          <Link
            href="/subjects"
            className="text-xs font-semibold text-nepal-teal hover:underline flex items-center gap-1"
          >
            <span>All Subjects</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularSubjects.map((sub) => (
            <Link
              key={sub.id}
              href={`/subjects/${sub.id}`}
              className="bg-white rounded-2xl p-5 border border-cream-200 hover:border-nepal-teal hover:shadow-card transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-cream-100 text-nepal-slate">
                    {sub.code} • Class {sub.grade}
                  </span>
                  <span className="text-[11px] font-semibold text-nepal-teal">
                    {sub.totalChapters} Chapters
                  </span>
                </div>
                <h3 className="text-base font-bold text-nepal-navy group-hover:text-nepal-teal transition-colors">
                  {sub.name}
                </h3>
                <p className="text-xs text-gray-500 mb-2 font-medium">
                  {sub.nepaliName}
                </p>
                <p className="text-xs text-nepal-slate line-clamp-2 leading-relaxed">
                  {sub.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-cream-100 flex items-center justify-between text-xs text-nepal-teal font-semibold">
                <span>Explore Notes & Solutions</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. CHAPTER NOTES & VERIFIED SOLUTIONS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-cream-100/60 rounded-3xl p-6 sm:p-8 border border-cream-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  Editor Verified
                </span>
                <span className="text-xs text-gray-500">• 100% Original Pedagogy</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-nepal-navy">
                Featured Chapter Notes & Solved Questions
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-white border border-cream-300 text-xs font-semibold text-nepal-navy hover:bg-cream-200 transition-all shadow-soft"
            >
              <span>Browse All Solutions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Notes Card */}
            {sampleNotes.slice(0, 1).map((note) => (
              <div
                key={note.id}
                className="bg-white rounded-2xl p-6 border border-cream-200 shadow-soft flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-nepal-teal bg-nepal-teal-soft px-2.5 py-0.5 rounded-full">
                      Chapter Note
                    </span>
                    <span className="text-xs text-gray-400">Class {note.grade} Physics</span>
                  </div>
                  <h3 className="text-lg font-bold text-nepal-navy">
                    {note.title}
                  </h3>
                  <p className="text-xs text-nepal-slate line-clamp-3 leading-relaxed">
                    {note.summary}
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                    <div className="p-2 rounded-lg bg-cream-50">
                      <span className="text-[10px] text-gray-400 uppercase font-bold block">Definitions</span>
                      <span className="font-semibold text-nepal-navy">{note.definitions.length} Key Concepts</span>
                    </div>
                    <div className="p-2 rounded-lg bg-cream-50">
                      <span className="text-[10px] text-gray-400 uppercase font-bold block">Formulas</span>
                      <span className="font-semibold text-nepal-navy">{note.formulas.length} Mathematical Steps</span>
                    </div>
                  </div>
                </div>
                <div className="mt-5 pt-3 border-t border-cream-100 flex items-center justify-between">
                  <Link
                    href={`/subjects/${note.subjectId}/chapters/${note.chapterId}`}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-nepal-teal hover:underline"
                  >
                    <span>Read Full Note</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="text-xs text-gray-400">18 min read</span>
                </div>
              </div>
            ))}

            {/* Solved Questions Column */}
            <div className="space-y-3">
              {sampleQuestions.slice(0, 3).map((q) => (
                <Link
                  key={q.id}
                  href={`/solutions?id=${q.id}`}
                  className="block bg-white rounded-2xl p-4 border border-cream-200 hover:border-nepal-teal hover:shadow-soft transition-all group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cream-100 text-nepal-slate uppercase">
                      {q.type} • {q.marks} Marks
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700">
                      Verified Answer ✓
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-semibold text-nepal-navy group-hover:text-nepal-teal transition-colors line-clamp-2">
                    {q.questionText}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 line-clamp-1">
                    {q.curriculumRef || 'CDC Syllabus Question'}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. ASSIGNMENTS & IMPORTANT QUESTIONS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Assignment Solutions Preview */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-nepal-navy">
                  Assignment Solutions
                </h2>
                <p className="text-xs text-nepal-slate">
                  Multi-part problems with working steps & downloadable PDF
                </p>
              </div>
              <Link
                href="/assignments"
                className="text-xs font-semibold text-nepal-teal hover:underline flex items-center gap-0.5"
              >
                <span>All Assignments</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {sampleAssignments.map((asg) => (
                <div
                  key={asg.id}
                  className="bg-white rounded-2xl p-5 border border-cream-200 shadow-soft space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-cream-100 text-nepal-navy">
                      Assignment #{asg.assignmentNumber} • {asg.totalMarks} Marks
                    </span>
                    <span className="text-xs text-nepal-teal font-medium">
                      Class {asg.grade}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-nepal-navy">
                    {asg.title}
                  </h4>
                  <p className="text-xs text-nepal-slate line-clamp-2">
                    {asg.instructions}
                  </p>
                  <div className="pt-2 border-t border-cream-100 flex items-center justify-between text-xs">
                    <Link
                      href={`/assignments?id=${asg.id}`}
                      className="font-bold text-nepal-teal hover:underline flex items-center gap-1"
                    >
                      <span>View Detailed Solutions ({asg.subQuestions.length} parts)</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important Questions Preview */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-nepal-navy">
                  Important Exam Questions
                </h2>
                <p className="text-xs text-nepal-slate">
                  High-priority revision with defensible syllabus basis
                </p>
              </div>
              <Link
                href="/important-questions"
                className="text-xs font-semibold text-nepal-teal hover:underline flex items-center gap-0.5"
              >
                <span>View Bank</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {sampleImportant.map((iq) => (
                <div
                  key={iq.id}
                  className="bg-white rounded-2xl p-4 border border-cream-200 shadow-soft space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700">
                      {iq.frequencyLabel}
                    </span>
                    <div className="flex items-center space-x-1 text-amber-500 text-xs">
                      <Flame className="w-3.5 h-3.5 fill-amber-500" />
                      <span className="font-bold">Priority {iq.importanceRating}/5</span>
                    </div>
                  </div>
                  <h4 className="text-xs sm:text-sm font-semibold text-nepal-navy line-clamp-2">
                    {iq.questionText}
                  </h4>
                  <p className="text-[11px] text-gray-500 line-clamp-1 italic">
                    Basis: {iq.defensibleBasis}
                  </p>
                  <div className="pt-2 border-t border-cream-100 flex items-center justify-between text-xs">
                    <Link
                      href={`/important-questions?id=${iq.id}`}
                      className="font-bold text-nepal-teal hover:underline"
                    >
                      Read Marking Key & Solution →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. STUDY TOOLS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-nepal-navy to-slate-900 rounded-3xl p-8 text-white shadow-elevated relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-3">
            <span className="text-xs font-bold text-nepal-teal-light uppercase tracking-wider">
              Built-in Active Recall Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Practice Quizzes, Flashcards & Formula Sheets
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Test your recall with interactive quizzes, flip through essential formula cards, track completed chapters, and save questions for exam eve revision.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/study-tools"
                className="px-5 py-2.5 rounded-xl bg-nepal-teal text-white text-xs font-bold hover:bg-nepal-teal-dark shadow-card transition-all"
              >
                Open Study Tools
              </Link>
              <Link
                href="/ai-solver"
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold backdrop-blur-md transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Try AI Question Solver</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
