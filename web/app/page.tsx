'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Search,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Atom,
  TrendingUp,
  BookOpen,
  Award,
  Layers,
  HelpCircle,
  FileText,
} from 'lucide-react';
import { SearchModal } from '../components/SearchModal';
import { dataStore } from '../lib/dataStore';

export const runtime = 'edge';

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const grades = dataStore.getGrades();
  const popularSubjects = dataStore.getSubjects().slice(0, 6);

  return (
    <div className="bg-white min-h-screen">
      {/* 1. HERO SECTION — Apple-inspired restraint & massive typography */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-32 px-4 sm:px-6 lg:px-8 border-b border-[#E5E5EA] overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          {/* Subtle Category Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F5F5F7] border border-[#E5E5EA] text-[#6E6E73] text-[12px] font-medium tracking-wide uppercase"
          >
            <span>Nepal Curriculum Framework • Grades 6 to 12</span>
          </motion.div>

          {/* Large Hero Title */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: 'easeOut' }}
            className="text-4xl sm:text-6xl lg:text-[72px] font-bold text-[#1D1D1F] tracking-tight leading-[1.06]"
          >
            Learn Clearly. <br className="hidden sm:inline" />
            Practice Smartly.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
            className="text-lg sm:text-xl text-[#6E6E73] max-w-2xl mx-auto font-normal leading-relaxed"
          >
            Verified chapter notes, step-by-step textbook solutions, and board examination preparation crafted for students across Nepal.
          </motion.p>

          {/* Spotlight Search Field */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' }}
            className="pt-2 max-w-xl mx-auto"
          >
            <div
              onClick={() => setSearchOpen(true)}
              className="cursor-pointer bg-[#F5F5F7] hover:bg-[#E5E5EA] border border-[#D2D2D7] rounded-full p-2.5 sm:p-3 flex items-center justify-between transition-all duration-200 shadow-apple-sm hover:shadow-apple-card group"
            >
              <div className="flex items-center space-x-3 pl-2">
                <Search className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                <span className="text-[14px] text-[#86868B] group-hover:text-[#1D1D1F] font-normal">
                  Search subjects, chapters, or questions...
                </span>
              </div>
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-medium bg-white text-[#86868B] rounded-full border border-[#D2D2D7]">
                ⌘K
              </kbd>
            </div>

            {/* Quick Keyword Links */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[12px] text-[#6E6E73]">
              <span className="text-[#86868B]">Popular:</span>
              {['Class 12 Physics', 'SEE Science', 'Accounting Ledgers', 'Class 11 English'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchOpen(true)}
                  className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Primary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' }}
            className="pt-4 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/grades"
              className="inline-flex items-center space-x-2 bg-[#0071E3] hover:bg-[#0077ED] text-white px-6 py-2.5 rounded-full text-[14px] font-medium transition-all shadow-apple-sm"
            >
              <span>Explore All Grades</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/subjects"
              className="inline-flex items-center space-x-2 bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#D2D2D7] px-6 py-2.5 rounded-full text-[14px] font-medium transition-all"
            >
              <span>Browse Subjects</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. GRADE SELECTION — Minimalist editorial tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
              Select Your Class
            </h2>
            <p className="text-[15px] text-[#6E6E73] mt-1">
              Curriculum standards, chapter notes, and question banks for each grade.
            </p>
          </div>
          <Link
            href="/grades"
            className="text-[14px] font-medium text-[#0071E3] hover:underline inline-flex items-center gap-1"
          >
            <span>All Grades (6–12)</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
          {grades.map((g) => {
            const getBadgeLabel = (id: string) => {
              if (id === '12') return 'NEB Final';
              if (id === '11') return 'NEB Core';
              if (id === '10') return 'SEE Board';
              if (id === '9') return 'Secondary';
              if (id === '8') return 'BLE Board';
              return 'Basic';
            };

            return (
              <Link
                key={g.id}
                href={`/grades/${g.id}`}
                className="bg-white rounded-2xl p-5 border border-[#E5E5EA] hover:border-[#D2D2D7] hover:shadow-apple-card hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[11px] font-medium text-[#86868B] uppercase tracking-wider block mb-2">
                    {getBadgeLabel(g.id)}
                  </span>
                  <div className="text-2xl font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                    Class {g.id}
                  </div>
                  <p className="text-[13px] text-[#6E6E73] mt-0.5 font-nepali">
                    {g.nepaliName}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5E5EA] flex items-center justify-between text-[12px] font-medium text-[#6E6E73] group-hover:text-[#0071E3]">
                  <span>Explore</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. SCIENCE & MANAGEMENT SHOWCASE — Samsung / Apple editorial duality */}
      <section className="bg-[#F5F5F7] py-16 sm:py-24 border-y border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-[12px] font-semibold text-[#86868B] uppercase tracking-wider">
              Grades 11 & 12 Specialized Streams
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Two Streams. Pure Focus.
            </h2>
            <p className="text-[15px] text-[#6E6E73]">
              Curriculum material organized strictly by stream to eliminate confusion and cross-stream clutter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Science Stream Card */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E5E5EA] shadow-apple-card flex flex-col justify-between hover:shadow-apple-hover transition-all duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center">
                  <Atom className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[12px] font-semibold text-[#0071E3] uppercase tracking-wider block mb-1">
                    Science Stream
                  </span>
                  <h3 className="text-2xl font-bold text-[#1D1D1F] tracking-tight">
                    Physics, Chemistry, Biology & Math
                  </h3>
                </div>
                <p className="text-[15px] text-[#6E6E73] leading-relaxed">
                  Clear mathematical steps, formula derivations, solved numericals, and board blueprint trends.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science'].map((sub) => (
                    <span
                      key={sub}
                      className="text-[12px] font-medium bg-[#F5F5F7] text-[#1D1D1F] px-3 py-1 rounded-full border border-[#E5E5EA]"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-[#E5E5EA] flex items-center justify-between">
                <Link
                  href="/grades/12?stream=science"
                  className="inline-flex items-center space-x-1.5 text-[14px] font-semibold text-[#0071E3] hover:underline"
                >
                  <span>Class 12 Science →</span>
                </Link>
                <Link
                  href="/grades/11?stream=science"
                  className="text-[14px] font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  Class 11 Science →
                </Link>
              </div>
            </div>

            {/* Management Stream Card */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E5E5EA] shadow-apple-card flex flex-col justify-between hover:shadow-apple-hover transition-all duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[12px] font-semibold text-[#0071E3] uppercase tracking-wider block mb-1">
                    Management Stream
                  </span>
                  <h3 className="text-2xl font-bold text-[#1D1D1F] tracking-tight">
                    Accounting, Economics & Business
                  </h3>
                </div>
                <p className="text-[15px] text-[#6E6E73] leading-relaxed">
                  Nepal Company Act accounting formats, cash flow statements, macroeconomic formulas, and business principles.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Accountancy', 'Economics', 'Business Studies', 'Business Math', 'Finance'].map((sub) => (
                    <span
                      key={sub}
                      className="text-[12px] font-medium bg-[#F5F5F7] text-[#1D1D1F] px-3 py-1 rounded-full border border-[#E5E5EA]"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-[#E5E5EA] flex items-center justify-between">
                <Link
                  href="/grades/12?stream=management"
                  className="inline-flex items-center space-x-1.5 text-[14px] font-semibold text-[#0071E3] hover:underline"
                >
                  <span>Class 12 Management →</span>
                </Link>
                <Link
                  href="/grades/11?stream=management"
                  className="text-[14px] font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  Class 11 Management →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. POPULAR SUBJECTS — Uncluttered, clean typography */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
              Curriculum Subjects
            </h2>
            <p className="text-[15px] text-[#6E6E73] mt-1">
              Select any subject to view textbook chapters, revision points, and solutions.
            </p>
          </div>
          <Link
            href="/subjects"
            className="text-[14px] font-medium text-[#0071E3] hover:underline inline-flex items-center gap-1"
          >
            <span>All Subjects Directory</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularSubjects.map((sub) => (
            <Link
              key={sub.id}
              href={`/subjects/${sub.id}`}
              className="bg-white rounded-2xl p-6 border border-[#E5E5EA] hover:border-[#D2D2D7] hover:shadow-apple-card hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-[#86868B]">
                    Class {sub.grade} • {sub.code}
                  </span>
                  <span className="text-[12px] font-medium text-[#0071E3]">
                    {sub.totalChapters} Units
                  </span>
                </div>
                <h3 className="text-[18px] font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                  {sub.name}
                </h3>
                <p className="text-[13px] text-[#86868B] font-nepali">
                  {sub.nepaliName}
                </p>
                <p className="text-[14px] text-[#6E6E73] line-clamp-2 leading-relaxed pt-1">
                  {sub.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#E5E5EA] flex items-center justify-between text-[13px] font-medium text-[#1D1D1F] group-hover:text-[#0071E3]">
                <span>Read Notes & Solutions</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. DARK FEATURE SECTION — Samsung Flagship / Apple Pro Cinematic Module */}
      <section className="bg-[#141414] text-[#F5F5F7] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-[12px] font-semibold text-[#86868B] uppercase tracking-wider">
              Smart Study Tools
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Engineered for Exam Confidence.
            </h2>
            <p className="text-[16px] text-[#A1A1A6] leading-relaxed">
              Active recall flashcards, step-by-step AI question reasoning, and official NEB blueprint specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tool 1 */}
            <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-3xl p-7 flex flex-col justify-between hover:border-[#3A3A3C] transition-all">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#0071E3]" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  AI Question Solver
                </h3>
                <p className="text-[14px] text-[#A1A1A6] leading-relaxed">
                  Submit any numerical calculation or theoretical problem for instant structured steps with formulas and explanations.
                </p>
              </div>
              <div className="pt-6 mt-4">
                <Link
                  href="/ai-solver"
                  className="inline-flex items-center space-x-1.5 text-[14px] font-semibold text-[#0071E3] hover:underline"
                >
                  <span>Try AI Solver →</span>
                </Link>
              </div>
            </div>

            {/* Tool 2 */}
            <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-3xl p-7 flex flex-col justify-between hover:border-[#3A3A3C] transition-all">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Active Recall Suite
                </h3>
                <p className="text-[14px] text-[#A1A1A6] leading-relaxed">
                  Digital flashcards, interactive quizzes, and printable formula cheat sheets tailored to CDC specifications.
                </p>
              </div>
              <div className="pt-6 mt-4">
                <Link
                  href="/study-tools"
                  className="inline-flex items-center space-x-1.5 text-[14px] font-semibold text-[#0071E3] hover:underline"
                >
                  <span>Open Study Suite →</span>
                </Link>
              </div>
            </div>

            {/* Tool 3 */}
            <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-3xl p-7 flex flex-col justify-between hover:border-[#3A3A3C] transition-all">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Model Question Papers
                </h3>
                <p className="text-[14px] text-[#A1A1A6] leading-relaxed">
                  Authentic board question sets with marking schemes, time limits, and section breakdowns for high marks.
                </p>
              </div>
              <div className="pt-6 mt-4">
                <Link
                  href="/model-papers"
                  className="inline-flex items-center space-x-1.5 text-[14px] font-semibold text-[#0071E3] hover:underline"
                >
                  <span>Practice Model Sets →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Search Dialog Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
