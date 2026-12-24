'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  ArrowRight,
  ChevronRight,
  BookOpen,
  ListChecks,
  Mail,
} from 'lucide-react';
import { SearchModal } from '../components/SearchModal';
import { GradeExplorer3D } from '../components/3d/GradeExplorer3D';
import { NOTICES } from '../../shared/data/notices';
import { NepaliDate } from 'nepdate-core';

const BS_MONTHS_NE = ['वैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'] as const;
const WEEKDAYS_NE = ['आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'] as const;

const toNepaliDigits = (value: number): string =>
  String(value).replace(/\d/g, (digit) => String.fromCharCode(0x0966 + Number(digit)));

function getHomepageDateLabels() {
  const nepaliToday = NepaliDate.today('Asia/Kathmandu');
  const gregorianToday = nepaliToday.toGregorian();
  const englishDate = new Date(
    Date.UTC(gregorianToday.year, gregorianToday.month - 1, gregorianToday.day)
  ).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return {
    englishDate,
    nepaliDate: `${WEEKDAYS_NE[nepaliToday.weekday]}, ${toNepaliDigits(nepaliToday.day)} ${BS_MONTHS_NE[nepaliToday.month - 1]} ${toNepaliDigits(nepaliToday.year)}`,
  };
}

export default function HomePage() {
  const [today, setToday] = useState<ReturnType<typeof getHomepageDateLabels> | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const openSearch = (query = '') => {
    setSearchQuery(query);
    setSearchOpen(true);
  };
  const currentNotices = NOTICES.filter((n) => n.status === 'active').slice(0, 2);

  useEffect(() => {
    const refreshNepalDate = () => setToday(getHomepageDateLabels());
    refreshNepalDate();
    const intervalId = window.setInterval(refreshNepalDate, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="site-home min-h-screen selection:bg-[#2E7D32]/15 selection:text-[#2E7D32]">
      {/* Hero: Clear value proposition, focused search, and direct curriculum entry */}
      <section className="relative pt-10 pb-14 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#E5E5EA] bg-gradient-to-b from-white via-[#FCFCFE] to-[#F5F5F7]/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold text-[#1D1D1F] tracking-tight leading-[1.08]">
                Learn Clearly. <br className="hidden sm:inline" />
                <span className="text-[#2E7D32]">Practice Smartly.</span>
              </h1>

              <p className="text-[17px] sm:text-lg text-[#51645A] max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Curriculum-linked notes, worked solutions, and practice questions for Grades 6–12 and TU B.Sc. CSIT.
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
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link prefetch={false}
                  href="/grades"
                  className="inline-flex items-center space-x-2 border border-[#B8DCC6] bg-white hover:bg-[#F1F7F3] hover:border-[#8FBFA0] text-[#246B45] px-6 py-3 rounded-full text-[14px] font-semibold transition-all shadow-apple-sm hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
                >
                  <span>Explore All Grades (6–12)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link prefetch={false}
                  href="/bachelors/csit"
                  className="inline-flex items-center space-x-2 border border-[#B8DCC6] bg-[#EAF5EE] hover:bg-[#DFF0E5] text-[#14532D] px-5 py-3 rounded-full text-[14px] font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
                >
                  <span>TU B.Sc. CSIT</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <section aria-labelledby="quick-start-heading" className="w-full max-w-md rounded-3xl border border-[#D5E0D7] bg-white p-5 shadow-apple-sm sm:p-6">
                <div className="flex flex-col items-center gap-1.5 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/neb-notes-logo.png" alt="NEB Notes Nepal official logo" width={32} height={32} className="h-8 w-8 rounded-full object-contain" />
                  <div className="space-y-0.5">
                    <h2 id="quick-start-heading" className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#51645A]">
                      TODAY&apos;S DATE · आजको मिति
                    </h2>
                    <p className="text-sm font-semibold leading-5 text-[#172A20]" aria-live="polite">
                      {today ? today.englishDate : 'Loading date…'}
                    </p>
                    <p className="font-nepali text-sm font-semibold leading-5 text-[#172A20]">
                      {today ? today.nepaliDate : 'मिति लोड हुँदैछ…'}
                    </p>
                  </div>
                </div>
                <nav aria-label="Quick learning links" className="mt-3 divide-y divide-[#D5E0D7] border-y border-[#D5E0D7]">
                  <Link prefetch={false} href="/subjects" className="group flex min-h-11 items-center justify-between gap-3 py-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]">
                    <span className="flex items-center gap-3">
                      <BookOpen className="h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                      <span className="text-sm font-semibold text-[#172A20]">Chapter Notes</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#2E7D32] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <Link prefetch={false} href="/solutions?type=mcq#question-bank-mcq-practice" className="group flex min-h-11 items-center justify-between gap-3 py-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]">
                    <span className="flex items-center gap-3">
                      <ListChecks className="h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                      <span className="text-sm font-semibold text-[#172A20]">Practice Questions</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#2E7D32] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <Link prefetch={false} href="/contact#contact-form" className="group flex min-h-11 items-center justify-between gap-3 py-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]">
                    <span className="flex items-center gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                      <span className="text-sm font-semibold text-[#172A20]">Contact Us</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#2E7D32] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </nav>
              </section>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Grade 6–12 Entry */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
              Browse by Grade
            </h2>
            <p className="text-[15px] text-[#51645A] mt-1">
              Select your class to view verified subjects, units, and available lessons.
            </p>
          </div>
          <Link prefetch={false}
            href="/subjects"
            className="text-[14px] font-semibold text-[#2E7D32] hover:underline inline-flex items-center gap-1"
          >
            <span>Subject Explorer</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <GradeExplorer3D />
      </section>

      {/* Current Notices (excludes archived/expired notices) */}
      {currentNotices.length > 0 && (
        <section className="border-t border-[#D5E0D7] bg-[#F1F5F0] py-10 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#172A20] tracking-tight">
                Current Notices
              </h2>
              <Link prefetch={false} href="/notices" className="inline-flex items-center gap-1 text-sm font-semibold text-[#2E7D32] hover:underline">
                <span>All notices</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentNotices.map((notice) => (
                <Link prefetch={false}
                  key={notice.id}
                  href={`/notices/${notice.slug}`}
                  className="rounded-2xl border border-[#D5E0D7] bg-white p-5 hover:border-[#2E7D32]/50 transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-[#51645A]">
                      {notice.publishedAtBS} ({notice.publishedAtAD})
                    </span>
                    <h3 className="text-base font-bold text-[#172A20] leading-snug">
                      {notice.title}
                    </h3>
                    <p className="text-xs text-[#51645A] line-clamp-2 leading-relaxed">
                      {notice.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E7D32]">
                    <span>Read notice</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Global Search Dialog Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => { setSearchOpen(false); setSearchQuery(''); }} initialQuery={searchQuery} />
    </div>
  );
}
