'use client';

import React, { useState, useMemo } from 'react';
import {
  CalendarCategory,
  CalendarEvent,
  EventStatus,
} from '../../../shared/data/academicCalendar';
import {
  CalendarEventItem,
  CalendarLanguage,
  DayCellData,
} from '../../../shared/types/calendar';
import { Filter, Calendar, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { toNepaliDigits } from '../../../shared/utils/calendarEngine';

interface CalendarAgendaViewProps {
  events: CalendarEventItem[];
  language: CalendarLanguage;
  onSelectEventDate: (yearBS: number, monthBS: number, dayBS: number) => void;
}

const CATEGORIES = [
  'All',
  'Public Holidays',
  'Religious Festivals',
  'Board Examinations',
  'Academic Deadlines',
  'National Observances',
  'Cultural Events',
  'Results',
] as const;

const GRADES = ['All', 'Grade 10 / SEE', 'Grade 11', 'Grade 12'] as const;

export function CalendarAgendaView({
  events,
  language,
  onSelectEventDate,
}: CalendarAgendaViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedGrade, setSelectedGrade] = useState<string>('All');

  const isEn = language === 'en';
  const isNe = language === 'ne';

  const filtered = useMemo(() => {
    return events.filter((e) => {
      if (selectedCategory !== 'All' && e.category !== selectedCategory) return false;
      if (
        selectedGrade !== 'All' &&
        e.applicableGrade &&
        e.applicableGrade !== 'All' &&
        e.applicableGrade !== selectedGrade
      ) {
        return false;
      }
      return true;
    });
  }, [events, selectedCategory, selectedGrade]);

  return (
    <div className="space-y-6">
      {/* Filters Bar */}
      <div className="bg-[#FAF8F8] p-4 sm:p-5 rounded-2xl border border-[#E5E5EA] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D1D1F]">
            <Filter className="w-4 h-4 text-[#0071E3]" />
            <span>{isEn ? 'Filter Schedule' : 'कार्यक्रम छान्नुहोस्'}</span>
          </div>

          {/* Grade filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-[#86868B] font-medium hidden sm:inline">Grade:</span>
            {GRADES.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGrade(g)}
                className={`px-3 py-1 rounded-full font-semibold transition-all ${
                  selectedGrade === g
                    ? 'bg-[#0071E3] text-white shadow-apple-sm'
                    : 'bg-white text-[#6E6E73] hover:text-[#1D1D1F] border border-[#E5E5EA]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                  : 'bg-white text-[#6E6E73] hover:text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-lg font-bold text-[#1D1D1F] tracking-tight">
            {isEn ? 'All Scheduled Events' : 'सम्पूर्ण कार्यक्रम तथा बिदा तालिका'} ({filtered.length})
          </h3>
          <span className="text-xs text-[#86868B]">
            {isEn ? 'Chronological Order' : 'कालक्रम अनुसार'}
          </span>
        </div>

        {filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map((item) => {
              const isExam =
                item.category === 'Board Examinations' || item.category === 'Academic Deadlines' || item.category === 'Results';
              const isHoliday = item.isPublicHoliday;

              return (
                <div
                  key={item.id}
                  onClick={() => onSelectEventDate(item.yearBS, item.monthBS, item.dayBS)}
                  className={`bg-white rounded-2xl border p-5 sm:p-6 shadow-apple-sm transition-all duration-200 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-5 hover:shadow-apple-md ${
                    isHoliday
                      ? 'border-[#D32F2F]/30 hover:border-[#D32F2F]'
                      : isExam
                      ? 'border-[#0071E3]/30 hover:border-[#0071E3]'
                      : 'border-[#D97706]/30 hover:border-[#D97706]'
                  }`}
                >
                  <div className="space-y-2.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                          isHoliday
                            ? 'bg-[#D32F2F]/10 text-[#D32F2F] border border-[#D32F2F]/20'
                            : isExam
                            ? 'bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20'
                            : 'bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/20'
                        }`}
                      >
                        {item.holidayClassification || item.category}
                      </span>

                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                        {item.scope}
                      </span>

                      {item.applicableGrade && item.applicableGrade !== 'All' && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                          {item.applicableGrade}
                        </span>
                      )}

                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                          item.verificationStatus === 'official'
                            ? 'bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/20'
                            : item.verificationStatus === 'cross_checked'
                            ? 'bg-[#0071E3]/10 text-[#0071E3] border-[#0071E3]/20'
                            : item.verificationStatus === 'provisional'
                            ? 'bg-[#D97706]/10 text-[#B45309] border-[#D97706]/20'
                            : 'bg-[#F5F5F7] text-[#6E6E73] border-[#E5E5EA]'
                        }`}
                      >
                        {item.verificationStatus === 'official'
                          ? 'Official'
                          : item.verificationStatus === 'cross_checked'
                          ? 'Cross-checked'
                          : item.verificationStatus === 'provisional'
                          ? 'Provisional'
                          : 'Unverified'}
                      </span>
                      {item.status && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                          {item.status}
                        </span>
                      )}
                    </div>

                    <div>
                      <h4 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight">
                        {item.nepaliTitle && item.nepaliTitle !== item.title ? (
                          <>
                            <span>{item.nepaliTitle}</span>
                            <span className="text-sm font-normal text-[#6E6E73] block mt-0.5">
                              {item.title}
                            </span>
                          </>
                        ) : (
                          item.title
                        )}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-sm text-[#3A3A3C] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#86868B]">
                      <span>
                        Source: <span className="font-semibold text-[#1D1D1F]">{item.officialSource}</span> (Last checked {item.lastVerifiedDate})
                      </span>
                      {item.sourceUrl && (
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          className="inline-flex items-center gap-1 font-semibold text-[#0071E3] hover:underline"
                        >
                          View source <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Date Badge Box */}
                  <div className="shrink-0 bg-[#F5F5F7] p-4 sm:p-5 rounded-2xl border border-[#E5E5EA] text-center md:min-w-[220px] flex flex-col justify-center space-y-1">
                    <span className="text-[11px] font-bold text-[#86868B] uppercase tracking-wider">
                      Bikram Sambat
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#1D1D1F]">
                      {item.dateBS}
                    </span>
                    <span className="text-xs text-[#6E6E73] pt-1 border-t border-[#E5E5EA]">
                      A.D.: {item.dateAD}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl border border-dashed border-[#E5E5EA] text-xs text-[#86868B]">
            No scheduled events match the current category and grade filters.
          </div>
        )}
      </div>
    </div>
  );
}
