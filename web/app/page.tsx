'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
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
  Bell,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Users,
  GraduationCap,
  Scale,
  ShieldCheck,
  Flame,
  Clock,
} from 'lucide-react';
import { SearchModal } from '../components/SearchModal';
import { GradeExplorer3D } from '../components/3d/GradeExplorer3D';
import { dataStore } from '../lib/dataStore';
import { NOTICES } from '../../shared/data/notices';
import { ACADEMIC_CALENDAR_EVENTS } from '../../shared/data/academicCalendar';
import { OFFICIAL_RESULTS } from '../../shared/data/results';
import { getCurrentNepalDate } from '../../shared/utils/bikramSambat';

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const currentNepalDate = useMemo(() => getCurrentNepalDate(), []);
  const popularSubjects = dataStore.getSubjects().slice(0, 6);
  const latestNotice = NOTICES[0];
  const upcomingEvents = ACADEMIC_CALENDAR_EVENTS.slice(0, 4);
  const primaryResult = OFFICIAL_RESULTS[0];

  return (
    <div className="bg-[#FCFCFE] min-h-screen selection:bg-[#2E7D32]/15 selection:text-[#2E7D32]">
      {/* 1. HERO SECTION — Clean, Fast, Premium Static Design (No Heavy Video/3D) */}
      <section className="relative pt-10 pb-14 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#E5E5EA] bg-gradient-to-b from-white via-[#FCFCFE] to-[#F5F5F7]/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Category Pill */}
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F8] border border-[#E5E5EA] text-[#2E7D32] text-[12px] font-semibold tracking-wide uppercase shadow-apple-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#2E7D32]" />
                <span>Nepal National Curriculum • Grades 6 to 12</span>
              </div>

              {/* Large Hero Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold text-[#1D1D1F] tracking-tight leading-[1.08]">
                Learn Clearly. <br className="hidden sm:inline" />
                <span className="text-[#2E7D32]">Practice Smartly.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-[17px] sm:text-lg text-[#6E6E73] max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Your premier educational destination for Nepal school and higher secondary curriculum. Verified chapter notes, step-by-step solved numericals, textbook solutions, and board blueprint trends.
              </p>

              {/* Spotlight Search Field */}
              <div className="pt-1 max-w-xl mx-auto lg:mx-0">
                <div
                  onClick={() => setSearchOpen(true)}
                  className="cursor-pointer bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] hover:border-[#2E7D32] rounded-full p-2.5 sm:p-3 flex items-center justify-between transition-all duration-200 shadow-apple-sm group"
                >
                  <div className="flex items-center space-x-3 pl-2">
                    <Search className="w-4 h-4 text-[#86868B] group-hover:text-[#2E7D32] transition-colors" />
                    <span className="text-[14px] text-[#86868B] group-hover:text-[#1D1D1F] font-normal">
                      Search grades, subjects, chapters, or questions...
                    </span>
                  </div>
                  <kbd className="hidden sm:inline-block px-2.5 py-0.5 text-[11px] font-semibold bg-[#F5F5F7] text-[#86868B] rounded-full border border-[#D2D2D7]">
                    ⌘K
                  </kbd>
                </div>

                {/* Popular Search Chips */}
                <div className="mt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[12px] text-[#6E6E73]">
                  <span className="text-[#86868B] font-medium">Quick Jump:</span>
                  {['Class 12 Physics', 'Class 11 Chemistry', 'Accounting Ledgers', 'Class 10 SEE Science', 'Class 11 English'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchOpen(true)}
                      className="px-2.5 py-0.5 rounded-full bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] transition-colors font-medium text-[11px]"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/grades"
                  className="inline-flex items-center space-x-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white px-6 py-3 rounded-full text-[14px] font-semibold transition-all shadow-apple-sm hover:-translate-y-0.5"
                >
                  <span>Explore All Grades (6–12)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/notices"
                  className="inline-flex items-center space-x-2 bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] border border-[#D2D2D7] px-6 py-3 rounded-full text-[14px] font-semibold transition-all shadow-apple-sm"
                >
                  <Bell className="w-4 h-4 text-[#2E7D32]" />
                  <span>Notice Board</span>
                </Link>
              </div>
            </div>

            {/* Right Static Showcase Column — Fast, Beautiful, Lightweight */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="w-full max-w-md bg-white rounded-3xl border border-[#E5E5EA] shadow-apple-card p-6 sm:p-8 space-y-6">
                {/* Brand Badge */}
                <div className="flex items-center space-x-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/neb-notes-logo.png"
                    alt="NEB Notes Nepal Official Emblem"
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-full shadow-apple-sm border border-[#E5E5EA] p-1 bg-white shrink-0"
                    width={80}
                    height={80}
                  />
                  <div>
                    <span className="text-[11px] font-bold text-[#2E7D32] uppercase tracking-wider block">
                      Authoritative Platform
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight">
                      NEB Notes Nepal
                    </h2>
                    <p className="text-xs text-[#6E6E73] font-nepali">
                      सिक्ने नयाँ तरिका, सफलताको सुनौलो बाटो
                    </p>
                  </div>
                </div>

                {/* Key Statistics Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E5E5EA] text-center">
                  <div className="p-3 rounded-2xl bg-[#FAF8F8] border border-[#E5E5EA]">
                    <div className="text-2xl font-bold text-[#1D1D1F]">7 Grades</div>
                    <div className="text-[11px] text-[#6E6E73] font-medium">Class 6 to Class 12</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FAF8F8] border border-[#E5E5EA]">
                    <div className="text-2xl font-bold text-[#2E7D32]">5 Streams</div>
                    <div className="text-[11px] text-[#6E6E73] font-medium">Science, Mgmt & More</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FAF8F8] border border-[#E5E5EA]">
                    <div className="text-2xl font-bold text-[#1D1D1F]">525+</div>
                    <div className="text-[11px] text-[#6E6E73] font-medium">Curriculum Units</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FAF8F8] border border-[#E5E5EA]">
                    <div className="text-2xl font-bold text-[#D97706]">1,185+</div>
                    <div className="text-[11px] text-[#6E6E73] font-medium">Solved Questions</div>
                  </div>
                </div>

                {/* Live Nepal Date Status */}
                <div className="p-3.5 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#2E7D32]" />
                    <span className="font-semibold text-[#1D1D1F]">{currentNepalDate.formattedBS}</span>
                  </div>
                  <Link href="/calendar" className="text-[#2E7D32] font-semibold hover:underline">
                    View Calendar →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GRADE 6–12 NAVIGATOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-2">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#2E7D32] uppercase tracking-wider mb-1">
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
            className="text-[14px] font-semibold text-[#2E7D32] hover:underline inline-flex items-center gap-1"
          >
            <span>All Grades Directory (6–12)</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <GradeExplorer3D />
      </section>

      {/* 2B. BACHELOR'S ACADEMIC PORTAL ENTRY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="bg-white rounded-2xl border border-[#E5E5EA] p-6 sm:p-8 shadow-apple-sm space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#2E7D32] uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                <span>Undergraduate Learning • Bachelor&apos;s Portal</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                Bachelor&apos;s: Computer Science &amp; Information Technology (B.Sc. CSIT)
              </h2>
              <p className="text-sm text-[#6E6E73] leading-relaxed">
                Dedicated undergraduate workspace covering all eight semesters (126 credits, 66 verified courses, unit-wise syllabus, electives, project work, and internship) integrated with your existing NEB Notes Nepal account.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/bachelors"
                className="inline-flex items-center space-x-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-apple-sm"
              >
                <span>Open Bachelor&apos;s Portal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/bachelors/csit"
                className="inline-flex items-center space-x-1.5 bg-[#FAF8F8] hover:bg-[#F5F5F7] text-[#1D1D1F] border border-[#D2D2D7] px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              >
                <span>CSIT Dashboard</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E5EA] flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#86868B] mr-1">Semesters:</span>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <Link
                key={sem}
                href={`/bachelors/csit/semester-${sem}`}
                className="px-3 py-1.5 rounded-lg bg-[#FAF8F8] hover:bg-[#2E7D32] text-[#1D1D1F] hover:text-white border border-[#E5E5EA] text-xs font-semibold transition-colors"
              >
                Semester {sem}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GRADE 11–12 STREAM SELECTION — All 5 Prescribed Categories */}
      <section className="bg-[#FAF8F8] py-16 sm:py-20 border-y border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-[12px] font-bold text-[#2E7D32] uppercase tracking-wider">
              Grades 11 & 12 Specialized Streams
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Explore By Academic Stream
            </h2>
            <p className="text-[15px] text-[#6E6E73]">
              Curriculum material organized strictly by stream to eliminate confusion and cross-stream clutter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. Science Stream */}
            <div className="bg-white rounded-2xl p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] hover:shadow-apple-card transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center">
                  <Atom className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#0071E3] uppercase tracking-wider block mb-1">
                    Science Stream
                  </span>
                  <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight">
                    Physics, Chemistry, Biology & Math
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Formula derivations, step-by-step numerical calculations, laboratory principles, and board blueprint trends.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E5EA] flex items-center justify-between text-xs font-semibold">
                <Link href="/grades/12?stream=science" className="text-[#0071E3] hover:underline">
                  Class 12 Science →
                </Link>
                <Link href="/grades/11?stream=science" className="text-[#6E6E73] hover:text-[#1D1D1F]">
                  Class 11 Science →
                </Link>
              </div>
            </div>

            {/* 2. Management Stream */}
            <div className="bg-white rounded-2xl p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] hover:shadow-apple-card transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D97706]/10 text-[#D97706] flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#D97706] uppercase tracking-wider block mb-1">
                    Management Stream
                  </span>
                  <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight">
                    Accountancy, Economics & Business
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Company Act accounting ledgers, cash flow statements, macroeconomic analysis, and business mathematics.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E5EA] flex items-center justify-between text-xs font-semibold">
                <Link href="/grades/12?stream=management" className="text-[#D97706] hover:underline">
                  Class 12 Management →
                </Link>
                <Link href="/grades/11?stream=management" className="text-[#6E6E73] hover:text-[#1D1D1F]">
                  Class 11 Management →
                </Link>
              </div>
            </div>

            {/* 3. Humanities Stream */}
            <div className="bg-white rounded-2xl p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] hover:shadow-apple-card transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#2E7D32]/10 text-[#2E7D32] flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#2E7D32] uppercase tracking-wider block mb-1">
                    Humanities Stream
                  </span>
                  <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight">
                    Sociology, Mass Comm & Politics
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Social structures of Nepal, reporting principles, constitutional theories, and critical thinking frameworks.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E5EA] flex items-center justify-between text-xs font-semibold">
                <Link href="/grades/11?stream=humanities" className="text-[#2E7D32] hover:underline">
                  Class 11 Humanities →
                </Link>
                <Link href="/grades/12?stream=humanities" className="text-[#6E6E73] hover:text-[#1D1D1F]">
                  Class 12 Humanities →
                </Link>
              </div>
            </div>

            {/* 4. Education Stream */}
            <div className="bg-white rounded-2xl p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] hover:shadow-apple-card transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D97706]/10 text-[#D97706] flex items-center justify-center">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#D97706] uppercase tracking-wider block mb-1">
                    Education Stream
                  </span>
                  <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight">
                    Pedagogy & Child Development
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Foundations of education, student-centered learning methodologies, educational psychology, and evaluation.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E5EA] flex items-center justify-between text-xs font-semibold">
                <Link href="/grades/11?stream=education" className="text-[#D97706] hover:underline">
                  Class 11 Education →
                </Link>
                <Link href="/grades/12?stream=education" className="text-[#6E6E73] hover:text-[#1D1D1F]">
                  Class 12 Education →
                </Link>
              </div>
            </div>

            {/* 5. Law Stream */}
            <div className="bg-white rounded-2xl p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] hover:shadow-apple-card transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#4B5563]/10 text-[#4B5563] flex items-center justify-center">
                  <Scale className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#4B5563] uppercase tracking-wider block mb-1">
                    Law Stream
                  </span>
                  <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight">
                    Jurisprudence & Constitutional Law
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Sources of law, Nepalese court structure, fundamental rights analysis, and civil/criminal procedure.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E5EA] flex items-center justify-between text-xs font-semibold">
                <Link href="/grades/11?stream=law" className="text-[#4B5563] hover:underline">
                  Class 11 Law →
                </Link>
                <Link href="/grades/12?stream=law" className="text-[#6E6E73] hover:text-[#1D1D1F]">
                  Class 12 Law →
                </Link>
              </div>
            </div>

            {/* 6. Compulsory General Courses */}
            <div className="bg-white rounded-2xl p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] hover:shadow-apple-card transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#2E7D32]/10 text-[#2E7D32] flex items-center justify-center">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#2E7D32] uppercase tracking-wider block mb-1">
                    National Core
                  </span>
                  <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight">
                    Compulsory English & Nepali
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Language development units, literary analysis (stories, poems, essays, plays), grammar, and writing.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E5EA] flex items-center justify-between text-xs font-semibold">
                <Link href="/subjects/g11-eng" className="text-[#2E7D32] hover:underline">
                  Class 11 English →
                </Link>
                <Link href="/subjects/g12-eng" className="text-[#6E6E73] hover:text-[#1D1D1F]">
                  Class 12 English →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED STUDY RESOURCES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
              Featured Curriculum Subjects
            </h2>
            <p className="text-[15px] text-[#6E6E73] mt-1">
              Select any subject to read verified notes, practice worked examples, and review solutions.
            </p>
          </div>
          <Link
            href="/subjects"
            className="text-[14px] font-semibold text-[#2E7D32] hover:underline inline-flex items-center gap-1"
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
              className="bg-white rounded-2xl p-6 border border-[#E5E5EA] hover:border-[#D2D2D7] shadow-apple-sm hover:shadow-apple-card transition-all flex flex-col justify-between group space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold text-[#86868B]">
                    Class {sub.grade} • {sub.code}
                  </span>
                  <span className="text-[12px] font-bold text-[#2E7D32] bg-[#2E7D32]/10 px-2 py-0.5 rounded-full">
                    {sub.totalChapters} Units
                  </span>
                </div>

                <h3 className="text-[18px] font-bold text-[#1D1D1F] group-hover:text-[#2E7D32] transition-colors">
                  {sub.name}
                </h3>

                <p className="text-[13px] text-[#86868B] font-nepali">
                  {sub.nepaliName}
                </p>

                <p className="text-[13px] text-[#6E6E73] line-clamp-2 leading-relaxed pt-1">
                  {sub.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E5E5EA] flex items-center justify-between text-[13px] font-semibold text-[#1D1D1F] group-hover:text-[#2E7D32]">
                <span>Read Notes & Solutions</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. SEE & NEB EXAMINATION PREPARATION */}
      <section className="bg-[#FAF8F8] py-16 sm:py-20 border-y border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[12px] font-bold text-[#D97706] uppercase tracking-wider">
              Examination Excellence
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              SEE & NEB Board Preparation
            </h2>
            <p className="text-[15px] text-[#6E6E73]">
              Board specification grids, authentic model question papers, mark distribution schemes, and time management plans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Grade 10 SEE Card */}
            <div className="bg-white rounded-3xl p-8 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] transition-all space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20">
                    Grade 10 (SEE Level)
                  </span>
                  <span className="text-xs text-[#86868B] font-medium">Secondary Education Exam</span>
                </div>

                <h3 className="text-2xl font-bold text-[#1D1D1F]">
                  SEE Model Questions & Specification Grids
                </h3>

                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  Complete preparation package for Grade 10 SEE examinees in Science, Compulsory Math, Optional Math, English, Nepali, and Social Studies.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {['Science Solutions', 'Compulsory Math', 'Optional Math', 'Model Question Sets', 'Grammar Bank'].map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-md bg-[#F5F5F7] text-[#1D1D1F] font-medium border border-[#E5E5EA]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E5EA] flex items-center justify-between">
                <Link
                  href="/grades/10"
                  className="inline-flex items-center space-x-1.5 text-sm font-semibold text-[#0071E3] hover:underline"
                >
                  <span>Explore SEE Materials →</span>
                </Link>
                <Link
                  href="/model-papers"
                  className="text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  Model Sets →
                </Link>
              </div>
            </div>

            {/* Grades 11 & 12 NEB Card */}
            <div className="bg-white rounded-3xl p-8 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] transition-all space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20">
                    Grades 11 & 12 (NEB Higher Secondary)
                  </span>
                  <span className="text-xs text-[#86868B] font-medium">National Examinations Board</span>
                </div>

                <h3 className="text-2xl font-bold text-[#1D1D1F]">
                  NEB Board Question Banks & Numerical Derivations
                </h3>

                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  In-depth subject preparation for Science, Management, Humanities, Education, and Law. Verified derivations, journal entries, and model paper solutions.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {['Physics Derivations', 'Chemistry Numericals', 'Accounting Formats', 'English Literature', 'Model Sets'].map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-md bg-[#F5F5F7] text-[#1D1D1F] font-medium border border-[#E5E5EA]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E5EA] flex items-center justify-between">
                <Link
                  href="/important-questions"
                  className="inline-flex items-center space-x-1.5 text-sm font-semibold text-[#2E7D32] hover:underline"
                >
                  <span>High-Yield Questions →</span>
                </Link>
                <Link
                  href="/grades/12"
                  className="text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  Grade 12 Directory →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LATEST NOTICES PREVIEW — Connected to Notice Board */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-apple-sm p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#E5E5EA]">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2E7D32] uppercase tracking-wider">
                <Bell className="w-3.5 h-3.5" />
                <span>Notice Board</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                Latest Platform & Board Announcements
              </h2>
            </div>

            <Link
              href="/notices"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#2E7D32] hover:underline"
            >
              <span>View All Notices</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Featured Notice Card */}
          {latestNotice && (
            <div className="flex flex-col md:flex-row gap-6 items-center bg-[#FAF8F8] p-5 sm:p-7 rounded-2xl border border-[#E5E5EA]">
              {latestNotice.image && (
                <div className="w-full md:w-56 shrink-0 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={latestNotice.image}
                    alt={latestNotice.title}
                    className="w-full max-w-[200px] h-auto object-contain rounded-xl shadow-apple-sm border border-[#E5E5EA]"
                  />
                </div>
              )}

              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full font-bold bg-[#2E7D32]/10 text-[#2E7D32]">
                    Featured Announcement
                  </span>
                  <span className="text-[#86868B]">
                    {latestNotice.publishedAtBS} (B.S.) • {latestNotice.publishedAtAD} (A.D.)
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                  {latestNotice.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#3A3A3C] leading-relaxed">
                  {latestNotice.summary}
                </p>

                <div className="pt-2 flex items-center gap-4 text-xs font-semibold">
                  <Link
                    href={`/notices/${latestNotice.slug}`}
                    className="text-[#0071E3] hover:underline"
                  >
                    Read Full Notice →
                  </Link>
                  <Link
                    href="/notices"
                    className="text-[#6E6E73] hover:text-[#1D1D1F]"
                  >
                    All Notices Directory
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. UPCOMING IMPORTANT DATES & ACADEMIC CALENDAR PREVIEW */}
      <section className="bg-[#FAF8F8] py-16 sm:py-20 border-y border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706] uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                <span>Nepal Academic Calendar</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight mt-1">
                Upcoming Examination Milestones & Holidays
              </h2>
            </div>

            <Link
              href="/calendar"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#D97706] hover:underline"
            >
              <span>Open Full Calendar</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {upcomingEvents.map((evt) => (
              <div
                key={evt.id}
                className="bg-white p-5 rounded-2xl border border-[#E5E5EA] shadow-apple-sm flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F]">
                      {evt.category}
                    </span>
                    <span className="text-[11px] font-semibold text-[#2E7D32]">
                      {evt.status}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#1D1D1F] line-clamp-2">
                    {evt.title}
                  </h3>
                  <p className="text-[11px] text-[#6E6E73] line-clamp-2">
                    {evt.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E5E5EA] text-xs">
                  <div className="font-bold text-[#1D1D1F]">{evt.dateBS}</div>
                  <div className="text-[11px] text-[#86868B]">{evt.dateAD}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. RESULTS DIRECTORY PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-apple-sm p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#E5E5EA]">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0071E3] uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Board Results Board</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight mt-1">
                Official Board Results & Verification Portals
              </h2>
            </div>

            <Link
              href="/results"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline"
            >
              <span>All Results Information</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#FAF8F8] border border-[#E5E5EA] space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0071E3]/10 text-[#0071E3]">
                NEB Grade 12 Results
              </span>
              <h3 className="text-xl font-bold text-[#1D1D1F]">
                {primaryResult.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                Query subject-wise marksheets with symbol number and date of birth via official Government of Nepal and Nepal Telecom gateways.
              </p>
              <div className="pt-2 flex items-center justify-between text-xs font-semibold">
                <a
                  href="https://neb.ntc.net.np"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] hover:underline inline-flex items-center gap-1"
                >
                  <span>Open neb.ntc.net.np</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link href="/results" className="text-[#6E6E73] hover:text-[#1D1D1F]">
                  SMS & IVR Instructions →
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F8] border border-[#E5E5EA] space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2E7D32]/10 text-[#2E7D32]">
                SEE Grade 10 Results
              </span>
              <h3 className="text-xl font-bold text-[#1D1D1F]">
                SEE Secondary Education Examination Results
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                Direct lookup through the Office of Controller of Examinations (Sanothimi) and telecom SMS shortcode 1600.
              </p>
              <div className="pt-2 flex items-center justify-between text-xs font-semibold">
                <a
                  href="https://see.ntc.net.np"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2E7D32] hover:underline inline-flex items-center gap-1"
                >
                  <span>Open see.ntc.net.np</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link href="/results" className="text-[#6E6E73] hover:text-[#1D1D1F]">
                  Grading Scale Details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SMART STUDY TOOLS — Clean Academic Light Theme (Replaced Dark Background) */}
      <section className="bg-[#FAF8F8] py-16 sm:py-20 border-t border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-2">
            <span className="text-[12px] font-bold text-[#2E7D32] uppercase tracking-wider">
              Smart Study Tools
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">
              Engineered for Exam Confidence
            </h2>
            <p className="text-[16px] text-[#6E6E73] leading-relaxed">
              Active recall flashcards, step-by-step AI question reasoning, and official board blueprint specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  AI Question Solver
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Submit numerical calculations or theoretical questions for structured steps with formulas and SI units.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E5EA]">
                <Link
                  href="/ai-solver"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
                >
                  <span>Try AI Solver →</span>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#2E7D32]/10 text-[#2E7D32] flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  Active Recall Suite
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Digital flashcards, interactive quizzes, and printable formula cheat sheets tailored to CDC specifications.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E5EA]">
                <Link
                  href="/study-tools"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#2E7D32] hover:underline"
                >
                  <span>Open Study Suite →</span>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#D97706]/10 text-[#D97706] flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  Model Question Papers
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Authentic board question sets with marking schemes, time limits, and section breakdowns for top exam performance.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E5EA]">
                <Link
                  href="/model-papers"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#D97706] hover:underline"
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
