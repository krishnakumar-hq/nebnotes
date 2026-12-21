'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  ArrowRight,
  ChevronRight,
  BookOpen,
  Bell,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { SearchModal } from '../components/SearchModal';
import { GradeExplorer3D } from '../components/3d/GradeExplorer3D';
import { dataStore } from '../lib/dataStore';
import { NOTICES } from '../../shared/data/notices';
import { OFFICIAL_RESULTS } from '../../shared/data/results';

const academicStreams = [
  {
    name: 'Science Stream',
    subjects: 'Physics, Chemistry, Biology & Math',
    summary: 'Formula derivations, numerical calculations, and laboratory principles.',
    links: [
      { label: 'Grade 11 Science', href: '/grades/11?stream=science' },
      { label: 'Grade 12 Science', href: '/grades/12?stream=science' },
    ],
  },
  {
    name: 'Management Stream',
    subjects: 'Accountancy, Economics & Business',
    summary: 'Accounting ledgers, cash-flow statements, business mathematics, and economics.',
    links: [
      { label: 'Grade 11 Management', href: '/grades/11?stream=management' },
      { label: 'Grade 12 Management', href: '/grades/12?stream=management' },
    ],
  },
  {
    name: 'Humanities Stream',
    subjects: 'Sociology, Mass Communication & Politics',
    summary: 'Social structures, media and reporting, constitutional studies, and critical thinking.',
    links: [
      { label: 'Grade 11 Humanities', href: '/grades/11?stream=humanities' },
      { label: 'Grade 12 Humanities', href: '/grades/12?stream=humanities' },
    ],
  },
  {
    name: 'Education Stream',
    subjects: 'Pedagogy & Child Development',
    summary: 'Educational foundations, psychology, student-centered learning, and evaluation.',
    links: [
      { label: 'Grade 11 Education', href: '/grades/11?stream=education' },
      { label: 'Grade 12 Education', href: '/grades/12?stream=education' },
    ],
  },
  {
    name: 'Law Stream',
    subjects: 'Jurisprudence & Constitutional Law',
    summary: 'Legal sources, Nepalese courts, fundamental rights, and civil and criminal procedure.',
    links: [
      { label: 'Grade 11 Law', href: '/grades/11?stream=law' },
      { label: 'Grade 12 Law', href: '/grades/12?stream=law' },
    ],
  },
  {
    name: 'National Core',
    subjects: 'Compulsory English & Nepali',
    summary: 'Language development, literature, grammar, and writing.',
    links: [
      { label: 'Grade 11 English', href: '/subjects/g11-eng' },
      { label: 'Grade 11 Nepali', href: '/subjects/g11-nep' },
      { label: 'Grade 12 English', href: '/subjects/g12-eng' },
      { label: 'Grade 12 Nepali', href: '/subjects/g12-nep' },
    ],
  },
];

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const openSearch = (query = '') => {
    setSearchQuery(query);
    setSearchOpen(true);
  };
  const popularSubjects = dataStore.getSubjects().slice(0, 6);
  const latestNotice = NOTICES[0];
  const primaryResult = OFFICIAL_RESULTS[0];

  return (
    <div className="site-home min-h-screen selection:bg-[#2E7D32]/15 selection:text-[#2E7D32]">
      {/* Start with the curriculum path and a focused resource search. */}
      <section className="relative pt-10 pb-14 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#E5E5EA] bg-gradient-to-b from-white via-[#FCFCFE] to-[#F5F5F7]/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold text-[#1D1D1F] tracking-tight leading-[1.08]">
                Learn Clearly. <br className="hidden sm:inline" />
                <span className="text-[#2E7D32]">Practice Smartly.</span>
              </h1>

              <p className="text-[17px] sm:text-lg text-[#6E6E73] max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Find curriculum-linked notes, worked solutions, questions, and revision resources for Grades 6–12 and TU B.Sc. CSIT. Start from your class, stream, subject, or chapter.
              </p>

              <div className="pt-1 max-w-xl mx-auto lg:mx-0">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label="Search grades, subjects, chapters, or questions"
                  onClick={() => openSearch()}
                  className="w-full cursor-pointer bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] hover:border-[#2E7D32] rounded-full p-2.5 sm:p-3 flex items-center justify-between text-left transition-all duration-200 shadow-apple-sm group"
                >
                  <div className="flex items-center space-x-3 pl-2">
                    <Search className="w-4 h-4 text-[#51645A] group-hover:text-[#2E7D32] transition-colors" />
                    <span className="text-[14px] text-[#51645A] group-hover:text-[#1D1D1F] font-normal">
                      Search grades, subjects, chapters, or questions...
                    </span>
                  </div>
                  <kbd className="hidden sm:inline-block px-2.5 py-0.5 text-[11px] font-semibold bg-[#F5F5F7] text-[#51645A] rounded-full border border-[#D2D2D7]">
                    Ctrl / ⌘ K
                  </kbd>
                </button>

                {/* Popular Search Chips */}
                <div className="mt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[12px] text-[#6E6E73]">
                  <span className="text-[#51645A] font-medium">Quick Jump:</span>
                  {['Class 12 Physics', 'Class 11 Chemistry', 'Accounting Ledgers', 'Class 10 SEE Science', 'Class 11 English'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => openSearch(tag)}
                      className="px-2.5 py-0.5 rounded-full bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] transition-colors font-medium text-[11px]"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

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

            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <section aria-labelledby="study-path-heading" className="w-full max-w-md rounded-3xl border border-[#D5E0D7] bg-white p-6 shadow-apple-sm sm:p-8">
                <h2 id="study-path-heading" className="text-xl font-bold tracking-tight text-[#172A20]">
                  Choose your study path
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#51645A]">
                  Browse school subjects by grade or continue to university course materials.
                </p>
                <div className="mt-5 divide-y divide-[#D5E0D7] border-y border-[#D5E0D7]">
                  <Link href="/grades" className="group flex min-h-16 items-center justify-between gap-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]">
                    <span className="flex items-center gap-3">
                      <GraduationCap className="h-5 w-5 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                      <span>
                        <span className="block font-semibold text-[#172A20]">Grades 6–12</span>
                        <span className="block text-xs text-[#51645A]">Subjects, streams, chapters</span>
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#2E7D32] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <Link href="/bachelors/csit" className="group flex min-h-16 items-center justify-between gap-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]">
                    <span className="flex items-center gap-3">
                      <BookOpen className="h-5 w-5 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                      <span>
                        <span className="block font-semibold text-[#172A20]">Explore CSIT</span>
                        <span className="block text-xs text-[#51645A]">TU B.Sc. CSIT semesters, courses, units</span>
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#2E7D32] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  <Link href="/bachelors" className="text-[#005A96] hover:underline">Bachelor&apos;s programmes</Link>
                  <Link href="/solutions" className="text-[#005A96] hover:underline">Question bank</Link>
                  <Link href="/calendar" className="text-[#005A96] hover:underline">Academic calendar</Link>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GRADE 6–12 NAVIGATOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-2">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Choose your class
            </h2>
            <p className="text-[15px] text-[#6E6E73] mt-1">
              Browse available subjects, chapters, and questions for each grade.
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

      <section aria-labelledby="academic-stream-heading" className="border-y border-[#D5E0D7] bg-[#EAF3EC] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="academic-stream-heading" className="text-2xl font-bold tracking-tight text-[#172A20] sm:text-3xl">
                Explore by academic stream
              </h2>
              <p className="mt-1 text-sm text-[#51645A]">
                Choose a Grade 11 or Grade 12 stream to see its subjects and learning materials.
              </p>
            </div>
            <Link href="/grades" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[#21652A] hover:underline">
              All grades <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="divide-y divide-[#D5E0D7] overflow-hidden rounded-2xl border border-[#D5E0D7] bg-white">
            {academicStreams.map((stream) => (
              <li key={stream.name} className="grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-5">
                <div className="min-w-0">
                  <h3 className="font-semibold text-[#172A20]">{stream.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-[#2F4938]">{stream.subjects}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#51645A]">{stream.summary}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {stream.links.map((link) => (
                    <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center rounded-full border border-[#D5E0D7] bg-[#F7FAF6] px-3 text-sm font-semibold text-[#21652A] hover:bg-[#EAF3EC]">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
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
            Open a subject to see its available notes, worked examples, and questions.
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
                  <span className="text-[12px] font-semibold text-[#51645A]">
                    Class {sub.grade} • {sub.code}
                  </span>
                  <span className="text-[12px] font-bold text-[#2E7D32] bg-[#2E7D32]/10 px-2 py-0.5 rounded-full">
                    {sub.totalChapters} Units
                  </span>
                </div>

                <h3 className="text-[18px] font-bold text-[#1D1D1F] group-hover:text-[#2E7D32] transition-colors">
                  {sub.name}
                </h3>

                <p className="text-[13px] text-[#51645A] font-nepali">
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

      <section className="bg-[#F1F5F0] py-16 sm:py-20 border-y border-[#D5E0D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
              Examination resources
            </h2>
            <p className="text-[15px] text-[#6E6E73]">
              Browse available question banks and model papers for secondary and higher secondary study.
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
                  <span className="text-xs text-[#51645A] font-medium">Secondary Education Exam</span>
                </div>

                <h3 className="text-2xl font-bold text-[#1D1D1F]">
                  SEE Model Questions & Specification Grids
                </h3>

                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  Browse Grade 10 subjects and open the model-paper directory to see currently available practice sets.
                </p>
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
                  <span className="text-xs text-[#51645A] font-medium">National Examinations Board</span>
                </div>

                <h3 className="text-2xl font-bold text-[#1D1D1F]">
                  NEB Board Question Banks & Numerical Derivations
                </h3>

                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  Browse Grade 11 and 12 subjects, question banks, and available solved examples across streams.
                </p>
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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-apple-sm p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#E5E5EA]">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                Latest notices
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
            <div className="flex flex-col md:flex-row gap-6 items-center bg-[#F1F5F0] p-5 sm:p-7 rounded-2xl border border-[#D5E0D7]">
              {latestNotice.image && (
                <div className="w-full md:w-56 shrink-0 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={latestNotice.image}
                    alt={latestNotice.title}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-w-[200px] h-auto object-contain rounded-xl shadow-apple-sm border border-[#E5E5EA]"
                  />
                </div>
              )}

              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full font-bold bg-[#2E7D32]/10 text-[#2E7D32]">
                    Notice
                  </span>
                  <span className="text-[#51645A]">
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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-apple-sm p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#E5E5EA]">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                Board results and verification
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
            <div className="p-6 rounded-2xl bg-[#F1F5F0] border border-[#D5E0D7] space-y-4">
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

            <div className="p-6 rounded-2xl bg-[#F1F5F0] border border-[#D5E0D7] space-y-4">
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

      <section aria-labelledby="study-tools-heading" className="border-t border-[#D5E0D7] bg-[#F1F5F0] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div>
            <h2 id="study-tools-heading" className="text-2xl font-bold tracking-tight text-[#172A20] sm:text-3xl">
              Study tools for active revision
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#51645A]">
              Open the learning tool that fits your next study task.
            </p>
          </div>
          <ul className="divide-y divide-[#D5E0D7] overflow-hidden rounded-2xl border border-[#D5E0D7] bg-white">
            <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <h3 className="font-semibold text-[#172A20]">AI question solver</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#51645A]">Submit a numerical or theoretical question for structured guidance.</p>
              </div>
              <Link href="/ai-solver" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-[#005A96] hover:underline">
                Open solver <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
            <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <h3 className="font-semibold text-[#172A20]">Active recall tools</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#51645A]">Use available flashcards, practice quizzes, and subject formula sheets.</p>
              </div>
              <Link href="/study-tools" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-[#21652A] hover:underline">
                Open study tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
            <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <h3 className="font-semibold text-[#172A20]">Model question papers</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#51645A]">Review available papers with their recorded marks, time limits, and sections.</p>
              </div>
              <Link href="/model-papers" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-[#21652A] hover:underline">
                Browse papers <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 border-t border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7]/70 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
                Your student study workspace
              </h2>
              <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                Save bookmarks, resume school chapters or TU B.Sc. CSIT units, maintain your study streak, and review step-by-step platform guides.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] px-6 py-3 text-sm font-semibold text-white shadow-apple-sm transition-colors"
              >
                <span>Open Student Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/guides"
                className="inline-flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-white hover:bg-[#F5F5F7] px-6 py-3 text-sm font-semibold text-[#1D1D1F] transition-colors"
              >
                <span>Read Student Guides</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Global Search Dialog Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => { setSearchOpen(false); setSearchQuery(''); }} initialQuery={searchQuery} />
    </div>
  );
}
