'use client';

export const runtime = 'edge';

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
  RotateCw,
} from 'lucide-react';
import { SearchModal } from '../components/SearchModal';
import { Hero3DScene } from '../components/3d/Hero3DScene';
import { Card3D, Card3DLayer } from '../components/3d/Card3D';
import { GradeExplorer3D } from '../components/3d/GradeExplorer3D';
import { dataStore } from '../lib/dataStore';

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const popularSubjects = dataStore.getSubjects().slice(0, 6);

  return (
    <div className="bg-[#FCFCFE] min-h-screen selection:bg-[#0071E3]/15 selection:text-[#0071E3]">
      {/* 1. HERO SECTION — Premium 3D Educational Environment */}
      <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-[#E5E5EA] overflow-hidden bg-gradient-to-b from-white via-[#FCFCFE] to-[#F5F5F7]/40">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Category Pill */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] border border-[#E5E5EA] text-[#6E6E73] text-[12px] font-semibold tracking-wide uppercase shadow-apple-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#0071E3]" />
                <span>Nepal Curriculum Framework • Grades 6 to 12</span>
              </motion.div>

              {/* Large Hero Title */}
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05, ease: 'easeOut' }}
                className="text-4xl sm:text-5xl lg:text-[64px] font-bold text-[#1D1D1F] tracking-tight leading-[1.08]"
              >
                Learn Clearly. <br className="hidden sm:inline" />
                <span className="text-[#0071E3]">Practice Smartly.</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
                className="text-[17px] sm:text-lg text-[#6E6E73] max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed"
              >
                Your complete 3D digital learning companion for NEB examinations. Verified chapter notes, step-by-step textbook solutions, and board blueprint trends.
              </motion.p>

              {/* Spotlight Search Field */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' }}
                className="pt-1 max-w-xl mx-auto lg:mx-0"
              >
                <div
                  onClick={() => setSearchOpen(true)}
                  className="cursor-pointer bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] hover:border-[#0071E3] rounded-full p-2.5 sm:p-3 flex items-center justify-between transition-all duration-200 shadow-apple-sm hover:shadow-apple-card group"
                >
                  <div className="flex items-center space-x-3 pl-2">
                    <Search className="w-4 h-4 text-[#86868B] group-hover:text-[#0071E3] transition-colors" />
                    <span className="text-[14px] text-[#86868B] group-hover:text-[#1D1D1F] font-normal">
                      Search subjects, chapters, or questions...
                    </span>
                  </div>
                  <kbd className="hidden sm:inline-block px-2.5 py-0.5 text-[11px] font-semibold bg-[#F5F5F7] text-[#86868B] rounded-full border border-[#D2D2D7]">
                    ⌘K
                  </kbd>
                </div>

                {/* Popular Search Chips */}
                <div className="mt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[12px] text-[#6E6E73]">
                  <span className="text-[#86868B] font-medium">Quick Jump:</span>
                  {['Class 12 Physics', 'SEE Science', 'Accounting Ledgers', 'Class 11 English'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchOpen(true)}
                      className="px-2.5 py-0.5 rounded-full bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] transition-colors font-medium text-[11px]"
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
                className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3"
              >
                <Link
                  href="/grades"
                  className="inline-flex items-center space-x-2 bg-[#0071E3] hover:bg-[#0077ED] text-white px-6 py-3 rounded-full text-[14px] font-semibold transition-all shadow-apple-sm hover:shadow-apple-hover hover:-translate-y-0.5"
                >
                  <span>Explore Notes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/subjects"
                  className="inline-flex items-center space-x-2 bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] border border-[#D2D2D7] px-6 py-3 rounded-full text-[14px] font-semibold transition-all shadow-apple-sm"
                >
                  <span>Browse Subjects</span>
                </Link>
              </motion.div>
            </div>

            {/* Right 3D Scene Column */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              <div className="relative w-full max-w-lg">
                {/* Soft Ambient Glow backdrop */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#0071E3]/10 blur-3xl pointer-events-none" />
                <Hero3DScene />
              </div>

              <div className="mt-2 text-center">
                <span className="text-[11px] font-medium text-[#86868B] bg-white px-3 py-1 rounded-full border border-[#E5E5EA] shadow-apple-sm inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] animate-pulse" />
                  <span>3D Interactive Curriculum • Subtle Cursor Parallax</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3D GRADE EXPLORER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-2">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0071E3] uppercase tracking-wider mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span>Interactive Grade Navigator</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Select Your Class
            </h2>
            <p className="text-[15px] text-[#6E6E73] mt-1">
              Curriculum standards, chapter notes, and question banks tailored for each grade.
            </p>
          </div>

          <Link
            href="/grades"
            className="text-[14px] font-semibold text-[#0071E3] hover:underline inline-flex items-center gap-1"
          >
            <span>All Grades Directory (6–12)</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3D Interactive Grade Selector */}
        <GradeExplorer3D />
      </section>

      {/* 3. SCIENCE & MANAGEMENT SHOWCASE — 3D Duality Presentation */}
      <section className="bg-gradient-to-b from-[#F5F5F7] to-[#EBEBF0]/40 py-16 sm:py-24 border-y border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-[12px] font-bold text-[#0071E3] uppercase tracking-wider">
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
            {/* Science Stream 3D Card */}
            <Card3D maxTilt={7} depth={16} className="bg-white border border-[#E5E5EA] shadow-apple-card hover:shadow-apple-hover">
              <div className="p-8 sm:p-10 flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <Card3DLayer depth={30}>
                    <div className="w-12 h-12 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center">
                      <Atom className="w-6 h-6" />
                    </div>
                  </Card3DLayer>

                  <div>
                    <span className="text-[12px] font-bold text-[#0071E3] uppercase tracking-wider block mb-1">
                      Science Stream
                    </span>
                    <h3 className="text-2xl font-bold text-[#1D1D1F] tracking-tight">
                      Physics, Chemistry, Biology & Math
                    </h3>
                  </div>

                  <p className="text-[15px] text-[#6E6E73] leading-relaxed">
                    Step-by-step mathematical steps, formula derivations, solved numericals, and board blueprint trends.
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

                <div className="pt-6 border-t border-[#E5E5EA] flex items-center justify-between">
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
            </Card3D>

            {/* Management Stream 3D Card */}
            <Card3D maxTilt={7} depth={16} className="bg-white border border-[#E5E5EA] shadow-apple-card hover:shadow-apple-hover">
              <div className="p-8 sm:p-10 flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <Card3DLayer depth={30}>
                    <div className="w-12 h-12 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                  </Card3DLayer>

                  <div>
                    <span className="text-[12px] font-bold text-[#0071E3] uppercase tracking-wider block mb-1">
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

                <div className="pt-6 border-t border-[#E5E5EA] flex items-center justify-between">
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
            </Card3D>
          </div>
        </div>
      </section>

      {/* 4. POPULAR CURRICULUM SUBJECTS — 3D Interactive Tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
              Featured Subjects
            </h2>
            <p className="text-[15px] text-[#6E6E73] mt-1">
              Select any subject to view textbook chapters, revision points, and solutions.
            </p>
          </div>
          <Link
            href="/subjects"
            className="text-[14px] font-semibold text-[#0071E3] hover:underline inline-flex items-center gap-1"
          >
            <span>All Subjects Directory</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularSubjects.map((sub) => (
            <Card3D
              key={sub.id}
              maxTilt={6}
              depth={12}
              className="bg-white border border-[#E5E5EA] hover:border-[#D2D2D7] shadow-apple-sm hover:shadow-apple-card group"
            >
              <Link
                href={`/subjects/${sub.id}`}
                className="p-6 flex flex-col justify-between h-full space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-[#86868B]">
                      Class {sub.grade} • {sub.code}
                    </span>
                    <span className="text-[12px] font-bold text-[#0071E3] bg-[#0071E3]/10 px-2 py-0.5 rounded-full">
                      {sub.totalChapters} Units
                    </span>
                  </div>

                  <Card3DLayer depth={20}>
                    <h3 className="text-[19px] font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                      {sub.name}
                    </h3>
                  </Card3DLayer>

                  <p className="text-[13px] text-[#86868B] font-nepali">
                    {sub.nepaliName}
                  </p>

                  <p className="text-[14px] text-[#6E6E73] line-clamp-2 leading-relaxed pt-1">
                    {sub.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E5E5EA] flex items-center justify-between text-[13px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                  <span>Read Notes & Solutions</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </Card3D>
          ))}
        </div>
      </section>

      {/* 5. SMART STUDY TOOLS — Studio Presentation */}
      <section className="bg-[#141416] text-[#F5F5F7] py-20 sm:py-28 relative overflow-hidden">
        {/* Subtle radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#0071E3]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-[12px] font-bold text-[#0071E3] uppercase tracking-wider">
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
            <Card3D maxTilt={6} depth={14} className="bg-[#1C1C1E] border border-[#2C2C2E] hover:border-[#3A3A3C]">
              <div className="p-7 flex flex-col justify-between h-full space-y-4">
                <div className="space-y-3">
                  <Card3DLayer depth={25}>
                    <div className="w-11 h-11 rounded-2xl bg-white/10 text-white flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-[#0071E3]" />
                    </div>
                  </Card3DLayer>

                  <h3 className="text-xl font-bold text-white">
                    AI Question Solver
                  </h3>
                  <p className="text-[14px] text-[#A1A1A6] leading-relaxed">
                    Submit any numerical calculation or theoretical problem for instant structured steps with formulas and explanations.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#2C2C2E]">
                  <Link
                    href="/ai-solver"
                    className="inline-flex items-center space-x-1.5 text-[14px] font-semibold text-[#0071E3] hover:underline"
                  >
                    <span>Try AI Solver →</span>
                  </Link>
                </div>
              </div>
            </Card3D>

            {/* Tool 2 */}
            <Card3D maxTilt={6} depth={14} className="bg-[#1C1C1E] border border-[#2C2C2E] hover:border-[#3A3A3C]">
              <div className="p-7 flex flex-col justify-between h-full space-y-4">
                <div className="space-y-3">
                  <Card3DLayer depth={25}>
                    <div className="w-11 h-11 rounded-2xl bg-white/10 text-white flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                  </Card3DLayer>

                  <h3 className="text-xl font-bold text-white">
                    Active Recall Suite
                  </h3>
                  <p className="text-[14px] text-[#A1A1A6] leading-relaxed">
                    Digital flashcards, interactive quizzes, and printable formula cheat sheets tailored to CDC specifications.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#2C2C2E]">
                  <Link
                    href="/study-tools"
                    className="inline-flex items-center space-x-1.5 text-[14px] font-semibold text-[#0071E3] hover:underline"
                  >
                    <span>Open Study Suite →</span>
                  </Link>
                </div>
              </div>
            </Card3D>

            {/* Tool 3 */}
            <Card3D maxTilt={6} depth={14} className="bg-[#1C1C1E] border border-[#2C2C2E] hover:border-[#3A3A3C]">
              <div className="p-7 flex flex-col justify-between h-full space-y-4">
                <div className="space-y-3">
                  <Card3DLayer depth={25}>
                    <div className="w-11 h-11 rounded-2xl bg-white/10 text-white flex items-center justify-center">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                  </Card3DLayer>

                  <h3 className="text-xl font-bold text-white">
                    Model Question Papers
                  </h3>
                  <p className="text-[14px] text-[#A1A1A6] leading-relaxed">
                    Authentic board question sets with marking schemes, time limits, and section breakdowns for top exam performance.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#2C2C2E]">
                  <Link
                    href="/model-papers"
                    className="inline-flex items-center space-x-1.5 text-[14px] font-semibold text-[#0071E3] hover:underline"
                  >
                    <span>Practice Model Sets →</span>
                  </Link>
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      </section>

      {/* Global Search Dialog Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
