'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  Clock,
  Sunrise,
  Sunset,
  Sparkles,
  X,
} from 'lucide-react';
import { CalendarLanguage, DayDetailInfo } from '../../../shared/types/calendar';

interface CalendarDayModalProps {
  dayInfo: DayDetailInfo | null;
  language: CalendarLanguage;
  isOpen: boolean;
  onClose: () => void;
}

export function CalendarDayModal({
  dayInfo,
  language,
  isOpen,
  onClose,
}: CalendarDayModalProps) {
  // Lock background body scroll and listen for Escape key when modal is open
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !dayInfo) return null;

  const isEn = language === 'en';
  const isNe = language === 'ne';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="calendar-day-modal fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="calendar-day-modal-panel bg-white rounded-2xl sm:rounded-3xl w-full max-w-lg sm:max-w-xl max-h-[85dvh] sm:max-h-[88dvh] flex flex-col min-h-0 border border-[#E5E5EA] shadow-apple-2xl overflow-hidden transition-all transform scale-100 select-text"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar - Fixed, Non-scrolling */}
        <div className="shrink-0 px-4 sm:px-6 py-3.5 sm:py-4 bg-[#FBFBFD] border-b border-[#E5E5EA] flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20 shrink-0">
                <CalendarIcon className="w-3 h-3" />
                <span>{isEn ? 'Daily Details' : isNe ? 'दैनिक विवरण' : 'Daily Details / विवरण'}</span>
              </span>

              {dayInfo.isToday && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20 shrink-0">
                  {isEn ? 'Today' : 'आज'}
                </span>
              )}

              {dayInfo.isPublicHoliday && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#D32F2F]/10 text-[#D32F2F] border border-[#D32F2F]/20 shrink-0">
                  {isEn ? 'Public Holiday' : 'सार्वजनिक बिदा'}
                </span>
              )}

              {dayInfo.isWeeklyHoliday && !dayInfo.isPublicHoliday && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#D32F2F]/10 text-[#D32F2F] border border-[#D32F2F]/20 shrink-0">
                  {isEn ? 'Weekly Holiday (Saturday)' : 'साप्ताहिक बिदा (शनिबार)'}
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-[#1D1D1F] tracking-tight leading-snug truncate">
              {isEn ? dayInfo.formattedBS_EN : isNe ? dayInfo.formattedBS_NE : `${dayInfo.formattedBS_NE}`}
            </h3>
            <p className="text-xs font-medium text-[#6E6E73] truncate">
              {isNe ? dayInfo.formattedAD_NE : dayInfo.formattedAD_EN}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-[#E5E5EA]/60 transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Scrollable with Controlled Height */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-3.5 sm:space-y-4 overscroll-contain">
          {/* Dual Calendar Conversion Card */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {/* Bikram Sambat Box */}
            <div className="bg-[#FAF8F8] p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-[#E5E5EA] space-y-0.5">
              <span className="text-[10px] font-bold text-[#D97706] uppercase tracking-wider block">
                Bikram Sambat (वि.सं.)
              </span>
              <div className="text-sm sm:text-base font-bold text-[#1D1D1F] truncate">
                {dayInfo.formattedBS_NE}
              </div>
              <div className="text-[11px] text-[#6E6E73] truncate">
                {dayInfo.formattedBS_EN}
              </div>
            </div>

            {/* Gregorian Box */}
            <div className="bg-[#FAF8F8] p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-[#E5E5EA] space-y-0.5">
              <span className="text-[10px] font-bold text-[#0071E3] uppercase tracking-wider block">
                Gregorian (A.D. / ई.सं.)
              </span>
              <div className="text-sm sm:text-base font-bold text-[#1D1D1F] truncate">
                {dayInfo.formattedAD_EN}
              </div>
              <div className="text-[11px] text-[#6E6E73] truncate">
                {dayInfo.formattedAD_NE}
              </div>
            </div>
          </div>

          {/* Tithi & Astrology Card */}
          <div className="bg-gradient-to-br from-[#F5F5F7] to-[#FAF8F8] p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-[#E5E5EA] space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                  {isEn ? 'Tithi & Panchanga' : 'तिथि तथा पञ्चाङ्ग'}
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-medium text-[#2E7D32] bg-[#2E7D32]/10 px-2 py-0.5 rounded-full border border-[#2E7D32]/20">
                {dayInfo.tithi.status === 'official' ? 'Official Panchanga' : 'Provisional'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-0.5">
              <div>
                <span className="text-[10px] text-[#86868B] block font-medium">
                  {isEn ? 'Tithi' : 'तिथि'}:
                </span>
                <span className="text-base sm:text-lg font-bold text-[#1D1D1F] block leading-tight">
                  {dayInfo.tithi.nameNe}
                </span>
                <span className="text-[11px] text-[#6E6E73] block truncate">
                  {dayInfo.tithi.nameEn}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-[#86868B] block font-medium">
                  {isEn ? 'Paksha' : 'पक्ष'}:
                </span>
                <span className="text-sm sm:text-base font-bold text-[#1D1D1F] block leading-tight">
                  {dayInfo.tithi.pakshaNe}
                </span>
                <span className="text-[11px] text-[#6E6E73] block truncate">
                  {dayInfo.tithi.pakshaEn} (Day {dayInfo.tithi.lunarDay})
                </span>
              </div>
            </div>

            {dayInfo.nepalSambat && (
              <div className="text-xs text-[#1D1D1F] pt-2 border-t border-[#E5E5EA]/70 flex items-center justify-between">
                <span className="text-[#86868B]">Nepal Sambat:</span>
                <span className="font-semibold">{dayInfo.nepalSambat.label}</span>
              </div>
            )}
          </div>

          {/* Kathmandu Solar Times */}
          <div className="bg-[#FAF8F8] p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-[#E5E5EA] space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-[#1D1D1F]">
                <Clock className="w-3.5 h-3.5 text-[#0071E3]" />
                <span>{isEn ? 'Kathmandu Solar Times' : 'काठमाडौं सूर्योदय र सूर्यास्त'}</span>
              </div>
              <span className="text-[10px] text-[#86868B]">Asia/Kathmandu (UTC+05:45)</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="flex items-center space-x-2.5 bg-white p-2.5 rounded-xl border border-[#E5E5EA]">
                <Sunrise className="w-4 h-4 text-[#D97706] shrink-0" />
                <div>
                  <span className="text-[9px] text-[#86868B] block uppercase tracking-wider font-semibold leading-none mb-0.5">
                    {isEn ? 'Sunrise' : 'सूर्योदय'}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#1D1D1F]">
                    {isEn ? dayInfo.solarTimes.sunriseEn : dayInfo.solarTimes.sunriseNe}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2.5 bg-white p-2.5 rounded-xl border border-[#E5E5EA]">
                <Sunset className="w-4 h-4 text-[#D32F2F] shrink-0" />
                <div>
                  <span className="text-[9px] text-[#86868B] block uppercase tracking-wider font-semibold leading-none mb-0.5">
                    {isEn ? 'Sunset' : 'सूर्यास्त'}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#1D1D1F]">
                    {isEn ? dayInfo.solarTimes.sunsetEn : dayInfo.solarTimes.sunsetNe}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Events and Holidays Section */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider">
                {isEn ? 'Events & Observances' : 'चाडपर्व तथा विशेष कार्यक्रमहरू'} ({dayInfo.events.length})
              </h4>
            </div>

            {dayInfo.events.length > 0 ? (
              <div className="space-y-2">
                {dayInfo.events.map((event) => {
                  const isHoliday = event.isPublicHoliday;
                  const isExam = event.category === 'Board Examinations' || event.category === 'Academic Deadlines' || event.category === 'Results';

                  return (
                    <div
                      key={event.id}
                      className={`p-3 rounded-xl sm:rounded-2xl border transition-all space-y-1 ${
                        isHoliday
                          ? 'bg-[#FEF2F2] border-[#FCA5A5]/50'
                          : isExam
                          ? 'bg-[#EFF6FF] border-[#BFDBFE]'
                          : 'bg-[#F9FAFB] border-[#E5E5EA]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-1 mb-1">
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${
                            isHoliday
                              ? 'bg-[#D32F2F] text-white border-[#D32F2F]'
                              : isExam
                              ? 'bg-[#0071E3] text-white border-[#0071E3]'
                              : 'bg-white text-[#1D1D1F] border-[#E5E5EA]'
                          }`}
                        >
                          {event.holidayClassification}
                        </span>

                        <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-white/80 text-[#6E6E73] border border-[#E5E5EA]">
                          {event.scope}
                        </span>

                        {event.applicableGrade && (
                          <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-white text-[#0071E3] border border-[#0071E3]/20">
                            {event.applicableGrade}
                          </span>
                        )}
                        <span
                          className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full border ${
                            event.verificationStatus === 'official'
                              ? 'bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/20'
                              : event.verificationStatus === 'cross_checked'
                              ? 'bg-[#0071E3]/10 text-[#0071E3] border-[#0071E3]/20'
                              : event.verificationStatus === 'provisional'
                              ? 'bg-[#D97706]/10 text-[#B45309] border-[#D97706]/20'
                              : 'bg-white text-[#6E6E73] border-[#E5E5EA]'
                          }`}
                        >
                          {event.verificationStatus === 'official'
                            ? 'Official'
                            : event.verificationStatus === 'cross_checked'
                            ? 'Cross-checked'
                            : event.verificationStatus === 'provisional'
                            ? 'Provisional'
                            : 'Unverified'}
                        </span>
                        {event.status && (
                          <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-white text-[#1D1D1F] border border-[#E5E5EA]">
                            {event.status}
                          </span>
                        )}
                      </div>

                      <div className="font-bold text-[#1D1D1F] text-sm leading-snug">
                        {event.nepaliTitle && event.nepaliTitle !== event.title ? (
                          <>
                            <span>{event.nepaliTitle}</span>
                            <span className="text-[11px] font-normal text-[#6E6E73] block mt-0.5">
                              {event.title}
                            </span>
                          </>
                        ) : (
                          <span>{event.title}</span>
                        )}
                      </div>

                      {event.description && (
                        <p className="text-xs text-[#3A3A3C] leading-relaxed">
                          {event.description}
                        </p>
                      )}

                      <div className="text-[10px] text-[#86868B] pt-1.5 border-t border-black/5 flex flex-wrap items-center justify-between gap-2">
                        <span className="truncate pr-2">Source: {event.officialSource}</span>
                        <div className="flex items-center gap-3 shrink-0">
                          {event.sourceUrl && (event.sourceUrl.startsWith('/') || event.sourceUrl.startsWith('https://')) ? (
                            <a
                              href={event.sourceUrl}
                              target={event.sourceUrl.startsWith('https://') ? '_blank' : undefined}
                              rel={event.sourceUrl.startsWith('https://') ? 'noopener noreferrer' : undefined}
                              className="font-semibold text-[#0071E3] hover:underline"
                            >
                              {isEn ? 'View Notice / Source →' : 'सूचना हेर्नुहोस् →'}
                            </a>
                          ) : (isExam || String(event.category) === 'Results' || event.category === 'Academic Deadlines') ? (
                            <Link href="/notices" className="font-semibold text-[#0071E3] hover:underline">
                              {isEn ? 'Open Notice Board →' : 'सूचना पाटी →'}
                            </Link>
                          ) : null}
                          <span>Last checked: {event.lastVerifiedDate}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 text-center rounded-xl border border-dashed border-[#E5E5EA] text-xs text-[#86868B]">
                {isEn
                  ? 'No special public holiday or scheduled exam on this day.'
                  : 'यस दिन कुनै सार्वजनिक बिदा वा परीक्षा तालिका निर्धारित छैन।'}
              </div>
            )}
          </div>
        </div>

        {/* Footer Bar - Fixed, Always Accessible */}
        <div className="shrink-0 px-4 sm:px-6 py-2.5 sm:py-3 bg-[#FBFBFD] border-t border-[#E5E5EA] flex items-center justify-between gap-3">
          <div className="text-[10px] sm:text-[11px] text-[#86868B] truncate">
            NEB Notes Nepal Bilingual Calendar • NST UTC+05:45
          </div>
          <button
            onClick={onClose}
            className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-xl bg-[#1D1D1F] text-white hover:bg-black text-xs font-semibold shadow-apple-sm transition-all focus:outline-none focus:ring-2 focus:ring-black shrink-0"
          >
            {isEn ? 'Close' : 'बन्द गर्नुहोस्'}
          </button>
        </div>
      </div>
    </div>
  );
}
