'use client';

export const runtime = 'edge';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import {
  ACADEMIC_CALENDAR_EVENTS,
  CalendarCategory,
  CalendarEvent,
  EventStatus,
} from '../../../shared/data/academicCalendar';
import {
  getBikramSambatDate,
  getCurrentNepalDate,
  BS_MONTH_NAMES_NE,
  BS_MONTH_NAMES_EN,
  WEEKDAYS_NE,
  WEEKDAYS_EN,
  toNepaliNumber,
  BS_MONTH_DAYS,
} from '../../../shared/utils/bikramSambat';
import {
  Calendar as CalendarIcon,
  Clock,
  ExternalLink,
  Filter,
  CheckCircle2,
  AlertCircle,
  Flag,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ListFilter,
  Layers,
  Sparkles,
  Info,
} from 'lucide-react';

const CATEGORIES: ('All' | CalendarCategory)[] = [
  'All',
  'Board Examinations',
  'Public Holidays',
  'Academic Deadlines',
];

const GRADES = ['All', 'Grade 10 / SEE', 'Grade 11', 'Grade 12'] as const;

export default function CalendarPage() {
  const currentNepalDate = useMemo(() => getCurrentNepalDate(), []);
  const [viewMode, setViewMode] = useState<'agenda' | 'month'>('agenda');
  const [selectedMonth, setSelectedMonth] = useState<number>(currentNepalDate.month); // 1 to 12
  const [selectedCategory, setSelectedCategory] = useState<'All' | CalendarCategory>('All');
  const [selectedGrade, setSelectedGrade] = useState<(typeof GRADES)[number]>('All');

  // Filter events
  const filteredEvents = useMemo(() => {
    return ACADEMIC_CALENDAR_EVENTS.filter((e) => {
      if (selectedCategory !== 'All' && e.category !== selectedCategory) return false;
      if (selectedGrade !== 'All' && e.applicableGrade !== 'All' && e.applicableGrade !== selectedGrade) {
        return false;
      }
      return true;
    }).sort((a, b) => new Date(a.isoDate).getTime() - new Date(b.isoDate).getTime());
  }, [selectedCategory, selectedGrade]);

  const monthEvents = useMemo(() => {
    return filteredEvents.filter((e) => e.monthBS === selectedMonth);
  }, [filteredEvents, selectedMonth]);

  const daysInMonth = BS_MONTH_DAYS[2083]?.[selectedMonth - 1] || 30;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-white min-h-screen">
      {/* Back to Home Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <Breadcrumb items={[{ label: 'Academic Calendar' }]} />

      {/* Hero Header Card */}
      <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#E5E5EA] shadow-apple-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/20 uppercase tracking-wider">
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Nepal Academic Calendar 2083 B.S.</span>
            </span>
            <span className="text-xs text-[#86868B] hidden sm:inline">• Asia/Kathmandu Timezone</span>
          </div>

          {/* Live Nepal Date Indicator */}
          <div className="bg-[#FAF8F8] px-4 py-2 rounded-xl border border-[#E5E5EA] text-xs space-y-0.5">
            <div className="text-[#86868B] text-[11px] font-medium">आजको मिति (Today in Nepal):</div>
            <div className="font-bold text-[#1D1D1F]">
              <span className="text-[#2E7D32]">{currentNepalDate.formattedBS}</span>
              <span className="text-[#86868B] font-normal"> ({currentNepalDate.formattedAD})</span>
            </div>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1D1D1F] tracking-tight leading-tight">
          Bikram Sambat Academic & Examination Schedule
        </h1>
        <p className="text-[17px] sm:text-[18px] text-[#6E6E73] max-w-3xl leading-relaxed">
          Comprehensive schedule of official NEB & SEE examination deadlines, board routines, and Ministry of Home Affairs (MOHA) verified public holidays.
        </p>

        {/* View Switcher & Filters */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5EA]">
          {/* Mode Switcher */}
          <div className="bg-[#F5F5F7] p-1 rounded-full border border-[#E5E5EA] flex items-center space-x-1 text-xs">
            <button
              onClick={() => setViewMode('agenda')}
              className={`px-4 py-1.5 rounded-full font-semibold transition-all ${
                viewMode === 'agenda'
                  ? 'bg-white text-[#1D1D1F] shadow-apple-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Agenda / List View
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-4 py-1.5 rounded-full font-semibold transition-all ${
                viewMode === 'month'
                  ? 'bg-white text-[#1D1D1F] shadow-apple-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Monthly Planner
            </button>
          </div>

          {/* Grade Selector */}
          <div className="flex items-center space-x-1.5 text-xs">
            <span className="text-[#86868B] font-medium hidden sm:inline">Grade Filter:</span>
            {GRADES.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGrade(g)}
                className={`px-3 py-1 rounded-full font-semibold transition-all ${
                  selectedGrade === g
                    ? 'bg-[#0071E3] text-white shadow-apple-sm'
                    : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-4 h-4 text-[#86868B] shrink-0 ml-1 hidden sm:block" />
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
              selectedCategory === cat
                ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] border border-[#E5E5EA]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 1. AGENDA / TIMELINE VIEW */}
      {viewMode === 'agenda' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-lg font-bold text-[#1D1D1F] tracking-tight">
              All Scheduled Events ({filteredEvents.length})
            </h2>
            <span className="text-xs text-[#86868B]">Chronological Order</span>
          </div>

          <div className="space-y-4">
            {filteredEvents.map((event) => {
              const isExam = event.category === 'Board Examinations';
              const isHoliday = event.category === 'Public Holidays';
              const isDeadline = event.category === 'Academic Deadlines';

              return (
                <div
                  key={event.id}
                  className={`bg-white rounded-2xl border p-5 sm:p-7 shadow-apple-sm transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-5 ${
                    isExam
                      ? 'border-[#0071E3]/30 hover:border-[#0071E3]'
                      : isHoliday
                      ? 'border-[#2E7D32]/30 hover:border-[#2E7D32]'
                      : 'border-[#D97706]/30 hover:border-[#D97706]'
                  }`}
                >
                  <div className="space-y-2.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                          isExam
                            ? 'bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20'
                            : isHoliday
                            ? 'bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20'
                            : 'bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/20'
                        }`}
                      >
                        {event.category}
                      </span>

                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                        {event.scope}
                      </span>

                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                          event.status === 'Confirmed'
                            ? 'bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/20'
                            : 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/20'
                        }`}
                      >
                        {event.status}
                      </span>

                      {event.applicableGrade !== 'All' && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                          {event.applicableGrade}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight">
                        {event.title}
                      </h3>
                      {event.nepaliTitle && (
                        <p className="text-sm font-medium text-[#6E6E73] font-nepali mt-0.5">
                          {event.nepaliTitle}
                        </p>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-[#3A3A3C] leading-relaxed">
                      {event.description}
                    </p>

                    <div className="text-[11px] text-[#86868B]">
                      Official Source: <span className="font-semibold text-[#1D1D1F]">{event.officialSource}</span> (Verified {event.lastVerifiedDate})
                    </div>
                  </div>

                  {/* Date Badge Box */}
                  <div className="shrink-0 bg-[#F5F5F7] p-4 sm:p-5 rounded-2xl border border-[#E5E5EA] text-center md:min-w-[220px] flex flex-col justify-center space-y-1">
                    <span className="text-[11px] font-bold text-[#86868B] uppercase tracking-wider">
                      Bikram Sambat
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#1D1D1F]">
                      {event.dateBS}
                    </span>
                    <span className="text-xs text-[#6E6E73] pt-1 border-t border-[#E5E5EA]">
                      Gregorian: {event.dateAD}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. MONTHLY PLANNER VIEW */}
      {viewMode === 'month' && (
        <div className="space-y-6">
          {/* Month Selector Bar */}
          <div className="bg-[#FAF8F8] p-3 rounded-2xl border border-[#E5E5EA] flex items-center justify-between">
            <button
              onClick={() => setSelectedMonth((m) => (m > 1 ? m - 1 : 12))}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] text-xs font-semibold flex items-center gap-1 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Month</span>
            </button>

            <div className="text-center">
              <span className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                {BS_MONTH_NAMES_NE[selectedMonth - 1]} २०८३
              </span>
              <span className="text-xs text-[#86868B] block font-medium">
                ({BS_MONTH_NAMES_EN[selectedMonth - 1]} 2083 B.S. • {daysInMonth} Days)
              </span>
            </div>

            <button
              onClick={() => setSelectedMonth((m) => (m < 12 ? m + 1 : 1))}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] text-xs font-semibold flex items-center gap-1 transition-all"
            >
              <span>Next Month</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Month Events for Selected Month */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-[#1D1D1F] tracking-tight">
              Events in {BS_MONTH_NAMES_NE[selectedMonth - 1]} ({monthEvents.length})
            </h3>

            {monthEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {monthEvents.map((event) => (
                  <div
                    key={event.id}
                    className="p-5 rounded-2xl bg-white border border-[#E5E5EA] shadow-apple-sm space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0071E3] bg-[#0071E3]/10 px-2.5 py-0.5 rounded-full">
                        {event.category}
                      </span>
                      <span className="text-xs font-bold text-[#1D1D1F]">
                        {event.dateBS}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-[#1D1D1F]">
                      {event.title}
                    </h4>
                    <p className="text-xs text-[#6E6E73] leading-relaxed">
                      {event.description}
                    </p>
                    <div className="text-[11px] text-[#86868B] pt-2 border-t border-[#E5E5EA]">
                      A.D. Equivalent: {event.dateAD}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center rounded-2xl border border-dashed border-[#E5E5EA] text-xs text-[#86868B]">
                No major examinations or public holidays scheduled in {BS_MONTH_NAMES_EN[selectedMonth - 1]} under current filters.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
