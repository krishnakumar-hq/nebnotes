'use client';

import React from 'react';
import {
  CalendarLanguage,
  CalendarSystemMode,
  DayCellData,
} from '../../../shared/types/calendar';
import {
  WEEKDAYS_EN,
  WEEKDAYS_NE,
  toNepaliDigits,
} from '../../../shared/utils/calendarEngine';
import { Sunrise, Sunset, Sparkles, Clock } from 'lucide-react';

interface CalendarWeekViewProps {
  days: DayCellData[];
  language: CalendarLanguage;
  systemMode: CalendarSystemMode;
  onSelectDate: (day: DayCellData) => void;
}

export function CalendarWeekView({
  days,
  language,
  systemMode,
  onSelectDate,
}: CalendarWeekViewProps) {
  const isEn = language === 'en';
  const isNe = language === 'ne';

  // Take 7 days around the active week
  const weekDays = days.slice(0, 7);

  return (
    <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-apple-sm p-4 sm:p-6 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-[#E5E5EA]">
        <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F] tracking-tight">
          {isEn ? '7-Day Weekly Schedule' : 'साप्ताहिक तालिका (Week View)'}
        </h3>
        <span className="text-xs text-[#86868B]">
          {isEn ? 'Click any day for full details' : 'विस्तृत विवरणका लागि दिनमा क्लिक गर्नुहोस्'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
        {weekDays.map((day, idx) => {
          const isSaturday = day.weekday === 6;
          const isHoliday = day.isPublicHoliday;

          return (
            <button
              key={`${day.isoDate}-${idx}`}
              onClick={() => onSelectDate(day)}
              className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all hover:shadow-apple-md ${
                day.isToday
                  ? 'bg-[#0071E3]/5 border-[#0071E3] ring-1 ring-[#0071E3]'
                  : isHoliday || isSaturday
                  ? 'bg-[#FEF2F2]/60 border-[#FCA5A5]/40 hover:bg-[#FEF2F2]'
                  : 'bg-[#FBFBFD] border-[#E5E5EA] hover:bg-white'
              }`}
            >
              {/* Day Header */}
              <div className="space-y-1 w-full border-b border-[#E5E5EA]/70 pb-2">
                <span
                  className={`text-xs font-bold block ${
                    isSaturday || isHoliday ? 'text-[#D32F2F]' : 'text-[#6E6E73]'
                  }`}
                >
                  {isEn ? WEEKDAYS_EN[day.weekday] : WEEKDAYS_NE[day.weekday]}
                </span>

                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-black text-[#1D1D1F]">
                    {systemMode === 'BS'
                      ? isEn
                        ? day.dayBS
                        : toNepaliDigits(day.dayBS)
                      : isNe
                      ? toNepaliDigits(day.dayAD)
                      : day.dayAD}
                  </span>
                  <span className="text-xs text-[#86868B] font-semibold">
                    {systemMode === 'BS'
                      ? `${day.monthNameEnAD.slice(0, 3)} ${day.dayAD}`
                      : `${day.monthNameNeBS} ${toNepaliDigits(day.dayBS)}`}
                  </span>
                </div>
              </div>

              {/* Tithi & Solar Info */}
              <div className="my-2 space-y-1 w-full text-[11px] text-[#6E6E73]">
                <div className="flex items-center gap-1 font-semibold text-[#1D1D1F]">
                  <Sparkles className="w-3 h-3 text-[#D97706]" />
                  <span className="truncate">{day.tithi.nameNe}</span>
                </div>
                <div className="text-[10px] text-[#86868B] truncate">
                  {day.tithi.pakshaNe}
                </div>
                <div className="text-[10px] text-[#86868B] flex items-center gap-1 pt-1">
                  <Sunrise className="w-3 h-3 text-[#D97706]" />
                  <span>{day.solarTimes.sunriseEn}</span>
                </div>
              </div>

              {/* Day Events */}
              <div className="pt-2 border-t border-[#E5E5EA]/70 w-full min-h-[48px] flex flex-col justify-end">
                {day.events.length > 0 ? (
                  <div className="space-y-1">
                    {day.events.slice(0, 2).map((ev) => (
                      <div
                        key={ev.id}
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded truncate ${
                          ev.isPublicHoliday
                            ? 'bg-[#D32F2F]/10 text-[#D32F2F]'
                            : 'bg-[#0071E3]/10 text-[#0071E3]'
                        }`}
                        title={ev.title}
                      >
                        {ev.nepaliTitle || ev.title}
                      </div>
                    ))}
                    {day.events.length > 2 && (
                      <span className="text-[9px] text-[#86868B] block">
                        +{day.events.length - 2} more
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="text-[10px] text-[#86868B]">Regular day</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
