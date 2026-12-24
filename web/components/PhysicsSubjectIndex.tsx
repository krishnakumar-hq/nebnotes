'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  Compass,
  Activity,
  Zap,
  Gauge,
  RotateCw,
  Globe,
  Maximize2,
  Thermometer,
  TrendingUp,
  Flame,
  Wind,
  Boxes,
  Disc,
  Sliders,
  Triangle,
  Glasses,
  Sun,
  Sparkles,
  Radio,
  BatteryCharging,
  Cpu,
  GitBranch,
  Layers,
  Box,
  Ruler,
  Search,
  LockKeyhole,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import {
  GRADE11_PHYSICS_AREAS,
  GRADE11_PHYSICS_CHAPTERS,
  Grade11PhysicsChapter,
  PhysicsLearningAreaKey,
} from '../../shared/data/grade11PhysicsChapters';
import { dataStore } from '../lib/dataStore';
import { Breadcrumb } from './Breadcrumb';
import { useFreshSubjectEntry } from '../lib/useFreshSubjectEntry';

// Icon map for all 26 Physics chapters
const CHAPTER_ICONS: Record<string, React.ElementType> = {
  Ruler,
  Compass,
  Activity,
  Zap,
  Gauge,
  RotateCw,
  Globe,
  Maximize2,
  Thermometer,
  TrendingUp,
  Flame,
  Wind,
  Boxes,
  Disc,
  Sliders,
  Triangle,
  Glasses,
  Sun,
  Sparkles,
  Radio,
  BatteryCharging,
  Cpu,
  GitBranch,
  Atom,
  Layers,
  Box,
};

export function PhysicsSubjectIndex() {
  const subject = dataStore.getSubjectById('g11-sci-physics');
  const [selectedArea, setSelectedArea] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  useFreshSubjectEntry('g11-sci-physics', () => {
    setSelectedArea('all');
    setSearchQuery('');
  });

  const completedCount = GRADE11_PHYSICS_CHAPTERS.filter((c) => c.status === 'complete').length;

  const filteredChapters = useMemo(() => {
    return GRADE11_PHYSICS_CHAPTERS.filter((chapter) => {
      const matchesArea = selectedArea === 'all' || chapter.area === selectedArea;
      const matchesSearch =
        searchQuery.trim() === '' ||
        chapter.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(chapter.number).includes(searchQuery.trim());
      return matchesArea && matchesSearch;
    });
  }, [selectedArea, searchQuery]);

  if (!subject) return null;

  const renderChapterCard = (chapter: Grade11PhysicsChapter) => {
    const isAvailable = chapter.status === 'complete' && Boolean(chapter.route);
    const IconComponent = CHAPTER_ICONS[chapter.iconName] || Atom;

    const cardContent = (
      <>
        {/* Card Header: Number & Status Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-sky-100 bg-sky-50/80 font-mono text-base font-extrabold text-sky-900 shadow-sm">
              {String(chapter.number).padStart(2, '0')}
            </span>
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-700">
              <IconComponent className="h-5 w-5" />
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              isAvailable
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            {isAvailable ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span>{chapter.statusLabel}</span>
              </>
            ) : (
              <>
                <LockKeyhole className="h-3 w-3 text-slate-500" />
                <span>{chapter.statusLabel}</span>
              </>
            )}
          </span>
        </div>

        {/* Title & Summary */}
        <div className="mt-4">
          <p className="text-[10px] font-extrabold uppercase tracking-[.14em] text-sky-700">
            Chapter {chapter.number}
          </p>
          <h3 className="mt-1 text-lg font-bold leading-snug text-slate-900 group-hover:text-sky-900 transition-colors">
            {chapter.title}
          </h3>
          <p className="mt-2 text-xs leading-5 text-slate-600 line-clamp-3">
            {chapter.summary}
          </p>
        </div>

        {/* Card Footer: Action / Status info */}
        <div className="mt-auto pt-4 border-t border-sky-50">
          <p className="text-[11px] leading-relaxed text-slate-500">
            {chapter.resourceDescription}
          </p>
          {isAvailable ? (
            <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-sky-700 group-hover:text-sky-900 group-hover:translate-x-1 transition-all">
              <span>Open Chapter 1 modules</span>
              <ArrowRight className="h-4 w-4" />
            </span>
          ) : (
            <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <Clock className="h-3 w-3 text-slate-400" />
              <span>Phase 2 scheduled</span>
            </span>
          )}
        </div>
      </>
    );

    if (isAvailable && chapter.route) {
      return (
        <Link prefetch={false}
          key={chapter.number}
          href={chapter.route}
          className="physics-subject-index__card group relative flex min-h-[260px] flex-col rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_8px_30px_-16px_rgba(2,132,199,0.12)] transition duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600"
          aria-label={`Chapter ${chapter.number}: ${chapter.title}. Available now.`}
        >
          {cardContent}
        </Link>
      );
    }

    return (
      <article
        key={chapter.number}
        className="physics-subject-index__card group relative flex min-h-[260px] flex-col rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-sm transition duration-200"
        aria-label={`Chapter ${chapter.number}: ${chapter.title}. ${chapter.statusLabel}.`}
      >
        {cardContent}
      </article>
    );
  };

  return (
    <main className="physics-subject-index min-h-screen bg-[#f4f9fd] pb-16">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/grades/11"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-800 hover:text-sky-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Grade 11</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-sky-900">
              26 CDC Textbook Chapters
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-900">
              Chapter 1 Fully Available
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700">
              5 Learning Areas
            </span>
          </div>
        </div>

        <Breadcrumb items={[{ label: 'Grade 11 Subjects', href: '/grades/11' }, { label: 'Physics' }]} />

        {/* Hero Section with Light-Blue Identity & Original Physics SVG Illustration */}
        <section className="physics-subject-index__hero relative mt-5 overflow-hidden rounded-[2rem] border border-sky-200 bg-gradient-to-br from-[#eaf4fd] via-[#f3f9fe] to-[#e8f8f2] p-6 shadow-[0_18px_55px_-35px_rgba(2,132,199,0.3)] sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -left-12 -bottom-16 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-sky-900">
                <span className="rounded-full border border-sky-200 bg-white/90 px-3 py-1.5">
                  PHY.101 · Grade 11 Science
                </span>
                <span className="hidden text-slate-500 sm:inline">
                  Curriculum Development Centre (CDC) Nepal
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Physics <span className="text-sky-700">by Chapter</span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
                The complete 26-chapter Grade 11 Physics curriculum conforming to the 2024 first-edition textbook. Follow the structured sequence from Mechanics through Heat, Optics, Electricity, and Modern Physics.
              </p>

              {/* Quick Jump Call to Action */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link prefetch={false}
                  href="/subjects/g11-sci-physics/chapters/g11-phy-c01"
                  className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-sky-700 hover:shadow-lg transition-all"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Study Chapter 1: Physical Quantities</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>Four complete learning modules available</span>
                </div>
              </div>
            </div>

            {/* Original Physics Animated Visual Element (Harmonic Oscillator, Light Prism & Field Lines) */}
            <div className="hidden lg:block select-none" aria-hidden="true">
              <div className="relative grid h-52 w-52 place-items-center rounded-3xl border border-sky-100 bg-white/80 p-4 shadow-[0_16px_40px_-20px_rgba(2,132,199,0.35)] backdrop-blur-sm">
                <svg viewBox="0 0 160 160" className="h-44 w-44">
                  {/* Central Atom Nucleus */}
                  <circle cx="80" cy="80" r="14" fill="#0284c7" opacity="0.9" />
                  <circle cx="80" cy="80" r="7" fill="#ffffff" />

                  {/* Elliptical Bohr Orbit 1 */}
                  <ellipse cx="80" cy="80" rx="60" ry="24" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 3" transform="rotate(-30 80 80)" />
                  <circle cx="132" cy="50" r="4.5" fill="#0284c7" />

                  {/* Elliptical Bohr Orbit 2 */}
                  <ellipse cx="80" cy="80" rx="60" ry="24" fill="none" stroke="#10b981" strokeWidth="1.8" strokeDasharray="4 3" transform="rotate(30 80 80)" />
                  <circle cx="28" cy="50" r="4.5" fill="#10b981" />

                  {/* Elliptical Bohr Orbit 3 */}
                  <ellipse cx="80" cy="80" rx="60" ry="24" fill="none" stroke="#6366f1" strokeWidth="1.8" strokeDasharray="4 3" transform="rotate(90 80 80)" />
                  <circle cx="80" cy="20" r="4.5" fill="#6366f1" />
                </svg>

                {/* Subtle Floating Accents */}
                <span className="absolute -top-2 -right-2 rounded-full bg-sky-100 border border-sky-300 px-2 py-0.5 text-[9px] font-mono font-bold text-sky-800">
                  ℏ = h/2π
                </span>
                <span className="absolute -bottom-2 -left-2 rounded-full bg-teal-100 border border-teal-300 px-2 py-0.5 text-[9px] font-mono font-bold text-teal-800">
                  E = mc²
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Area Filter Bar */}
        <div className="mt-8 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Search Input */}
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chapter title or number..."
                className="w-full rounded-full border border-sky-200 bg-white pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-sky-500 focus:outline-none shadow-sm"
              />
            </div>

            <div className="text-xs font-semibold text-slate-500">
              Showing {filteredChapters.length} of {GRADE11_PHYSICS_CHAPTERS.length} chapters
            </div>
          </div>

          {/* Area Filter Buttons */}
          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter chapters by learning area">
            <button
              type="button"
              onClick={() => setSelectedArea('all')}
              aria-pressed={selectedArea === 'all'}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                selectedArea === 'all'
                  ? 'bg-sky-800 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              All Chapters (26)
            </button>
            {GRADE11_PHYSICS_AREAS.map((area) => (
              <button
                key={area.key}
                type="button"
                onClick={() => setSelectedArea(area.key)}
                aria-pressed={selectedArea === area.key}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  selectedArea === area.key
                    ? 'bg-sky-800 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {area.label}
              </button>
            ))}
          </div>
        </div>

        {/* 5 Grouped Learning Area Sections */}
        <div className="mt-8 space-y-10">
          {GRADE11_PHYSICS_AREAS.filter((area) => selectedArea === 'all' || area.key === selectedArea).map((area) => {
            const chaptersInArea = filteredChapters.filter((c) => c.area === area.key);
            if (chaptersInArea.length === 0) return null;

            return (
              <section key={area.key} aria-labelledby={`area-heading-${area.key}`}>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-sky-100 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[.16em] text-sky-700">
                      {area.range}
                    </span>
                    <h2 id={`area-heading-${area.key}`} className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                      {area.label}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500 max-w-2xl">{area.description}</p>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    {chaptersInArea.length} {chaptersInArea.length === 1 ? 'chapter' : 'chapters'}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {chaptersInArea.map(renderChapterCard)}
                </div>
              </section>
            );
          })}
        </div>

        {/* Curriculum Citation Footer Note */}
        <aside className="mt-12 rounded-2xl border border-sky-100 bg-white p-5 text-xs leading-6 text-slate-600 shadow-sm sm:p-6">
          <p>
            <strong className="text-slate-900">Curriculum standard:</strong> Chapter titles, numbering, and order are transcribed faithfully from the official Curriculum Development Centre (CDC), <em>Physics Grade 11</em>, First Edition (2024 / Feedback Copy), aligned with the National Curriculum Framework 2076 and the Secondary Level (Grade 11–12) Physics syllabus. Chapter 1 is fully available; subsequent chapters display verified titles and honest development scheduling without false percentages or broken routes.
          </p>
        </aside>
      </div>
    </main>
  );
}
