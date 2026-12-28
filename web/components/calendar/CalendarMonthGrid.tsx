'use client';

import React from 'react';
import {
  CalendarLanguage,
  CalendarSystemMode,
  DayCellData,
  MonthGridData,
} from '../../../shared/types/calendar';
import {
  WEEKDAYS_SHORT_EN,
  WEEKDAYS_SHORT_NE,
  toNepaliDigits,
} from '../../../shared/utils/calendarEngine';

interface CalendarMonthGridProps {
  gridData: MonthGridData;
  language: CalendarLanguage;
  systemMode: CalendarSystemMode;
  selectedDate: DayCellData | null;
  onSelectDate: (day: DayCellData) => void;
}

export function CalendarMonthGrid({
  gridData,
  language,
  systemMode,
  selectedDate,
  onSelectDate,
}: CalendarMonthGridProps) {
  const isEn = language === 'en';
  const isNe = language === 'ne';
  const isBoth = language === 'both';

  return (
    <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-apple-sm overflow-hidden">
      {/* 7-Column Weekday Header */}
      <div className="grid grid-cols-7 border-b border-[#E5E5EA] bg-[#FBFBFD] text-center">
        {Array.from({ length: 7 }, (_, i) => {
          const isSaturday = i === 6; // Saturday is official weekend holiday in Nepal
          return (
            <div
              key={i}
              className={`py-3 px-1 text-xs font-bold uppercase tracking-wider ${
                isSaturday ? 'text-[#D32F2F]' : 'text-[#6E6E73]'
              }`}
            >
              {isEn && WEEKDAYS_SHORT_EN[i]}
              {isNe && WEEKDAYS_SHORT_NE[i]}
              {isBoth && (
                <div className="flex flex-col items-center leading-tight">
                  <span>{WEEKDAYS_SHORT_NE[i]}</span>
                  <span className="text-[10px] text-[#86868B] font-normal">
                    {WEEKDAYS_SHORT_EN[i]}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 divide-x divide-y divide-[#E5E5EA] bg-white">
        {gridData.days.map((day, idx) => {
          const isSelected =
            selectedDate &&
            selectedDate.yearBS === day.yearBS &&
            selectedDate.monthBS === day.monthBS &&
            selectedDate.dayBS === day.dayBS;

          const isSaturday = day.weekday === 6;
          const isHoliday = day.isPublicHoliday;
          const hasEvents = day.events.length > 0;
          const hasExam = day.events.some(
            (e) => e.category === 'Board Examinations' || e.category === 'Academic Deadlines'
          );

          // Primary and secondary date display depending on systemMode & language
          const primaryNumber =
            systemMode === 'BS'
              ? isEn
                ? day.dayBS
                : toNepaliDigits(day.dayBS)
              : isNe
              ? toNepaliDigits(day.dayAD)
              : day.dayAD;

          const secondaryLabel =
            systemMode === 'BS'
              ? `${day.monthNameEnAD.slice(0, 3)} ${day.dayAD}`
              : isEn
              ? `${day.monthNameEnBS.slice(0, 3)} ${day.dayBS}`
              : `${day.monthNameNeBS} ${toNepaliDigits(day.dayBS)}`;

          // Prominent festival label if any
          const mainEvent = day.events[0];
          const eventLabel = mainEvent
            ? isEn
              ? mainEvent.title
              : mainEvent.nepaliTitle || mainEvent.title
            : null;

          return (
            <button
              key={`${day.isoDate}-${idx}`}
              type="button"
              aria-pressed={Boolean(isSelected)}
              aria-label={`${primaryNumber}, ${day.isoDate}${isSelected ? ', selected date' : ''}${hasEvents ? ', has events' : ''}`}
              onClick={() => onSelectDate(day)}
              className={`relative min-h-[95px] sm:min-h-[110px] p-1.5 sm:p-2 text-left flex flex-col justify-between transition-all group focus:outline-none focus:ring-2 focus:ring-[#0071E3] ${
                !day.isCurrentMonth
                  ? 'bg-[#FAFAFC] text-[#86868B]/60'
                  : 'bg-white hover:bg-[#F5F5F7]/80'
              } ${isSelected ? 'ring-2 ring-[#0071E3] z-10 bg-[#0071E3]/5' : ''}`}
            >
              {/* Top Row: Date & Secondary Date */}
              <div className="flex items-start justify-between w-full">
                <span
                  className={`inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full text-sm sm:text-base font-bold transition-all ${
                    day.isToday
                      ? 'bg-[#2E7D32] text-white shadow-apple-sm'
                      : isHoliday || isSaturday
                      ? 'text-[#D32F2F]'
                      : 'text-[#1D1D1F]'
                  }`}
                >
                  {primaryNumber}
                </span>

                <span
                  className={`text-[10px] font-medium leading-none ${
                    !day.isCurrentMonth
                      ? 'text-[#86868B]/50'
                      : 'text-[#86868B] group-hover:text-[#1D1D1F]'
                  }`}
                >
                  {secondaryLabel}
                </span>
              </div>

              {/* Middle: Event or Tithi Label */}
              <div className="space-y-0.5 my-1 w-full min-w-0">
                {eventLabel ? (
                  <div
                    className={`text-[10px] sm:text-[11px] font-bold px-1.5 py-0.5 rounded truncate ${
                      isHoliday
                        ? 'bg-[#D32F2F]/10 text-[#D32F2F]'
                        : hasExam
                        ? 'bg-[#0071E3]/10 text-[#0071E3]'
                        : 'bg-[#D97706]/10 text-[#D97706]'
                    }`}
                    title={eventLabel}
                  >
                    {eventLabel}
                  </div>
                ) : (
                  day.tithi && (
                    <div className="text-[10px] text-[#86868B] truncate px-1">
                      {isEn ? day.tithi.nameEn : day.tithi.nameNe}
                    </div>
                  )
                )}
              </div>

              {/* Bottom: Tithi & Indicators */}
              <div className="flex items-center justify-between w-full text-[9px] sm:text-[10px] text-[#86868B] pt-0.5">
                <span className="truncate pr-1">
                  {eventLabel && day.tithi ? (
                    <span className="text-[#86868B] truncate">
                      {isEn ? day.tithi.nameEn : day.tithi.nameNe}
                    </span>
                  ) : null}
                </span>

                {/* Event Dots */}
                {hasEvents && (
                  <div className="flex items-center gap-1 shrink-0 ml-auto">
                    {isHoliday && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#D32F2F]"
                        title="Public Holiday"
                      />
                    )}
                    {hasExam && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#0071E3]"
                        title="Board Exam / Deadline"
                      />
                    )}
                    {!isHoliday && !hasExam && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#D97706]"
                        title="Festival / Event"
                      />
                    )}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
