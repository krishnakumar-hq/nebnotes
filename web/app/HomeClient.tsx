'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  Search,
  ArrowRight,
  ChevronRight,
  BookOpen,
  ListChecks,
  Mail,
} from 'lucide-react';
import { NOTICES } from '../../shared/data/notices';
import type { HomepageDateLabels } from '../lib/nepalDateLabels';

const SearchModal = dynamic(
  () => import('../components/SearchModal').then((module) => module.SearchModal),
  { ssr: false },
);

const Hero3DScene = dynamic(
  () => import('../components/3d/Hero3DScene').then((module) => module.Hero3DScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[300px] w-full items-center justify-center sm:h-[380px] lg:h-[440px]" aria-hidden="true">
        <svg viewBox="0 0 320 220" className="h-full w-full max-w-[25rem]" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M160 78C124 53 83 48 43 61V151C86 138 125 144 160 167C195 144 234 138 277 151V61C237 48 196 53 160 78Z" fill="#FFFFFF" stroke="#2E7D32" strokeWidth="4"/>
          <path d="M160 78V167" stroke="#235F35" strokeWidth="4"/>
          <path d="M67 82L138 103M67 105L138 126M182 103L253 82M182 126L253 105" stroke="#A9C3AD" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </div>
    ),
  },
);
const HomepageScrollStory = dynamic(
  () => import('../components/motion/HomepageScrollStory').then((module) => module.HomepageScrollStory),
  { ssr: false },
);


export default function HomePage({ initialToday, gradeExplorer }: { initialToday: HomepageDateLabels; gradeExplorer: React.ReactNode }) {
  const [today, setToday] = useState<HomepageDateLabels>(initialToday);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const openSearch = (query = '') => {
    setSearchQuery(query);
    setSearchOpen(true);
  };
  const currentNotices = NOTICES.filter((n) => n.status === 'active').slice(0, 2);

  useEffect(() => {
    let timerId: number | undefined;
    let disposed = false;

    const scheduleNextNepalMidnight = () => {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kathmandu',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
      }).formatToParts(new Date());
      const partValue = (type: string) =>
        Number(parts.find((part) => part.type === type)?.value ?? '0');
      const secondsSinceMidnight =
        partValue('hour') * 3600 + partValue('minute') * 60 + partValue('second');
      const millisecondsUntilMidnight = Math.max(
        1_000,
        (24 * 60 * 60 - secondsSinceMidnight) * 1_000 + 250,
      );

      timerId = window.setTimeout(async () => {
        try {
          // The server renders today's Nepal date. Load the calendar converter
          // only if this tab remains open until the next Nepal day.
          const { getHomepageDateLabels } = await import('../lib/nepalDateLabels');
          if (!disposed) setToday(getHomepageDateLabels());
        } catch (error) {
          console.warn('Could not refresh the homepage Nepal date.', error);
        } finally {
          if (!disposed) scheduleNextNepalMidnight();
        }
      }, millisecondsUntilMidnight);
    };

    scheduleNextNepalMidnight();
    return () => {
      disposed = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  return (
    <div className="site-home min-h-screen selection:bg-[#2E7D32]/15 selection:text-[#2E7D32]">
      <HomepageScrollStory />
      {/* Hero: same learning pathways, now led by the brand's 3D study object */}
      <section
        data-scroll-story="hero"
        className="relative overflow-hidden border-b border-[#D5E0D7] bg-[var(--surface-canvas)]"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-28 -top-32 h-[30rem] w-[30rem] rounded-full bg-white/65 blur-3xl" />
          <div className="absolute -bottom-32 left-[38%] h-72 w-72 rounded-full bg-[#2E7D32]/[0.055] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
              <h1
                data-scroll-story-item
                className="mx-auto max-w-[13ch] text-[var(--color-foreground)] [font-size:var(--font-size-hero)] font-bold leading-[1.06] tracking-[-0.045em] lg:mx-0"
              >
                <span className="block">Learn Clearly.</span>
                <span className="block text-[var(--color-primary)]">Practice Smartly.</span>
              </h1>

              <p
                data-scroll-story-item
                className="mx-auto max-w-xl text-[17px] font-normal leading-relaxed text-[#51645A] sm:text-lg lg:mx-0"
              >
                Curriculum-linked notes, worked solutions, and practice questions for Grades 6–12 and TU B.Sc. CSIT.
              </p>

              <div data-scroll-story-item className="mx-auto max-w-xl pt-2 lg:mx-0">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label="Search grades, subjects, chapters, or questions"
                  onClick={() => openSearch()}
                  className="homepage-search-trigger group flex w-full cursor-pointer items-center justify-between rounded-full border border-[#D5E0D7] bg-white p-4 text-left shadow-apple-sm transition-all duration-200 hover:border-[#2E7D32] hover:bg-[#F8FBF8] sm:p-4"
                >
                  <span className="flex items-center space-x-4 pl-2">
                    <Search className="h-4 w-4 text-[#51645A] transition-colors group-hover:text-[#2E7D32]" />
                    <span className="text-[14px] font-normal text-[#51645A] transition-colors group-hover:text-[#172A20]">
                      Search grades, subjects, chapters, or questions...
                    </span>
                  </span>
                  <span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F0] text-[#2E7D32] transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </div>

              <div data-scroll-story-item className="flex flex-wrap items-center justify-center gap-4 pt-2 lg:justify-start">
                <Link
                  prefetch={false}
                  href="/grades"
                  className="homepage-explore-grades-link inline-flex min-h-12 items-center justify-center space-x-2 rounded-full border border-[#B8DCC6] bg-white hover:bg-[#F1F7F3] px-6 py-4 text-[14px] font-semibold text-[#246B45] shadow-apple-sm transition-all hover:-translate-y-0.5 hover:border-[#8FBFA0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
                >
                  <span>Explore All Grades (6–12)</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  prefetch={false}
                  href="/bachelors/csit"
                  className="inline-flex min-h-12 items-center justify-center space-x-2 rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white px-6 py-4 text-[14px] font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
                >
                  <span>TU B.Sc. CSIT</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div data-scroll-story-item className="relative isolate mx-auto flex w-full max-w-[34rem] items-center justify-center lg:col-span-5 lg:max-w-none">
              <div className="pointer-events-none absolute inset-x-4 inset-y-8 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(46,125,50,0.12),rgba(241,245,240,0)_68%)]" aria-hidden="true" />
              <div className="relative z-10 w-full">
                <Hero3DScene />
              </div>
            </div>
          </div>

          <section aria-labelledby="quick-start-heading" data-scroll-story-item className="homepage-date-quick-card mt-8 grid gap-4 lg:grid-cols-[minmax(15rem,0.82fr)_minmax(0,1.8fr)]">
            <div
              className="homepage-date-quick-panel flex min-w-0 items-center gap-4 rounded-[24px] border border-[#D5E0D7] bg-white p-4 shadow-apple-sm sm:p-6"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/neb-notes-logo-optimized.webp"
                alt="NEB Notes Nepal official logo"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-full object-contain"
              />
              <div className="min-w-0 space-y-2">
                <h2 id="quick-start-heading" className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#51645A]">
                  TODAY&apos;S DATE · आजको मिति
                </h2>
                <p className="text-sm font-semibold leading-5 text-[#172A20]" aria-live="polite">
                  {today.englishDate}
                </p>
                <p className="font-nepali text-sm font-semibold leading-5 text-[#172A20]">
                  {today.nepaliDate}
                </p>
              </div>
            </div>

            <nav
              aria-label="Quick learning links"
              className="homepage-date-quick-links grid min-w-0 grid-cols-1 gap-2 rounded-[24px] border border-[#D5E0D7] bg-white p-2 shadow-apple-sm sm:grid-cols-3"
            >
              <Link
                prefetch={false}
                href="/subjects"
                className="group flex min-h-12 items-center justify-between gap-4 rounded-2xl px-4 py-4 text-left transition-colors hover:bg-[#F1F5F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
              >
                <span className="flex items-center gap-4">
                  <BookOpen className="h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#172A20]">Chapter Notes</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#2E7D32] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                prefetch={false}
                href="/solutions?type=mcq#question-bank-mcq-practice"
                className="group flex min-h-12 items-center justify-between gap-4 rounded-2xl px-4 py-4 text-left transition-colors hover:bg-[#F1F5F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
              >
                <span className="flex items-center gap-4">
                  <ListChecks className="h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#172A20]">Practice Questions</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#2E7D32] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                prefetch={false}
                href="/contact#contact-neb-notes"
                className="group flex min-h-12 items-center justify-between gap-4 rounded-2xl px-4 py-4 text-left transition-colors hover:bg-[#F1F5F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
              >
                <span className="flex items-center gap-4">
                  <Mail className="h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#172A20]">Contact Us</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#2E7D32] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </nav>
          </section>
        </div>
      </section>

      {/* Compact Grade 6–12 Entry */}
      <section data-scroll-story="grades" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div data-scroll-story-item className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-2">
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

        <div data-scroll-story-item>{gradeExplorer}</div>
      </section>

      {/* Current Notices (excludes archived/expired notices) */}
      {currentNotices.length > 0 && (
        <section data-scroll-story="notices" className="border-t border-[#D5E0D7] bg-[#F1F5F0] py-10 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div data-scroll-story-item className="flex items-center justify-between gap-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#172A20] tracking-tight">
                Current Notices
              </h2>
              <Link prefetch={false} href="/notices" className="inline-flex items-center gap-1 text-sm font-semibold text-[#2E7D32] hover:underline">
                <span>All notices</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div data-scroll-story-item className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentNotices.map((notice) => (
                <Link prefetch={false}
                  key={notice.id}
                  href={`/notices/${notice.slug}`}
                  className="homepage-notice-card rounded-2xl border border-[#D5E0D7] bg-white p-5 hover:border-[#2E7D32]/50 transition-colors flex flex-col justify-between gap-3"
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
      {searchOpen && <SearchModal isOpen={searchOpen} onClose={() => { setSearchOpen(false); setSearchQuery(''); }} initialQuery={searchQuery} />}
    </div>
  );
}
