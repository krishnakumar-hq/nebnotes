'use client';

import React from 'react';
import {
  CalendarLanguage,
  CalendarSystemMode,
  DayCellData,
} from '../../../shared/types/calendar';
import {
  BS_MONTHS_EN,
  BS_MONTHS_NE,
  AD_MONTHS_EN,
  AD_MONTHS_NE,
  WEEKDAYS_SHORT_EN,
  WEEKDAYS_SHORT_NE,
  toNepaliDigits,
  generateBSMonthGrid,
  generateADMonthGrid,
} from '../../../shared/utils/calendarEngine';

interface CalendarYearViewProps {
  year: number;
  language: CalendarLanguage;
  systemMode: CalendarSystemMode;
  onSelectMonth: (month: number) => void;
  onSelectDate: (day: DayCellData) => void;
}

export function CalendarYearView({
  year,
  language,
  systemMode,
  onSelectMonth,
  onSelectDate,
}: CalendarYearViewProps) {
  const isEn = language === 'en';
  const isNe = language === 'ne';

  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight">
          {systemMode === 'BS'
            ? `${isEn ? 'Bikram Sambat' : 'वि.सं.'} ${isEn ? year : toNepaliDigits(year)} ${isEn ? 'Annual Calendar' : 'वार्षिक पात्रो'}`
            : `${isEn ? 'Gregorian' : 'ई.सं.'} ${isEn ? year : toNepaliDigits(year)} ${isEn ? 'Annual Calendar' : 'वार्षिक पात्रो'}`}
        </h3>
        <span className="text-xs text-[#86868B]">
          {isEn ? 'Click any month or date to navigate' : 'महिना वा मिति छानेर हेर्नुहोस्'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {months.map((month) => {
          const grid =
            systemMode === 'BS'
              ? generateBSMonthGrid(year, month)
              : generateADMonthGrid(year, month);

          const monthName =
            systemMode === 'BS'
              ? isEn
                ? BS_MONTHS_EN[month - 1]
                : BS_MONTHS_NE[month - 1]
              : isEn
              ? AD_MONTHS_EN[month - 1]
              : AD_MONTHS_NE[month - 1];

          return (
            <div
              key={month}
              className="bg-white rounded-2xl border border-[#E5E5EA] shadow-apple-sm p-4 space-y-3 hover:border-[#0071E3]/50 transition-all"
            >
              {/* Mini Month Title Bar */}
              <div className="flex items-center justify-between pb-2 border-b border-[#E5E5EA]">
                <button
                  onClick={() => onSelectMonth(month)}
                  className="text-sm font-bold text-[#1D1D1F] hover:text-[#0071E3] transition-colors flex items-center gap-1.5"
                >
                  <span>{monthName}</span>
                  <span className="text-xs text-[#86868B] font-normal">
                    ({isEn ? grid.totalDays : toNepaliDigits(grid.totalDays)} {isEn ? 'days' : 'दिन'})
                  </span>
                </button>

                <button
                  onClick={() => onSelectMonth(month)}
                  className="text-[11px] font-semibold text-[#0071E3] hover:underline"
                >
                  {isEn ? 'View →' : 'हेर्नुहोस् →'}
                </button>
              </div>

              {/* 7-col weekday names */}
              <div className="grid grid-cols-7 text-center text-[10px] font-bold text-[#86868B] pb-1">
                {Array.from({ length: 7 }, (_, i) => (
                  <span key={i} className={i === 6 ? 'text-[#D32F2F]' : ''}>
                    {isEn ? WEEKDAYS_SHORT_EN[i][0] : WEEKDAYS_SHORT_NE[i][0]}
                  </span>
                ))}
              </div>

              {/* Mini grid days */}
              <div className="grid grid-cols-7 text-center gap-y-1 text-xs">
                {grid.days.map((day, dIdx) => {
                  const isSaturday = day.weekday === 6;
                  const isHoliday = day.isPublicHoliday;

                  const numStr =
                    systemMode === 'BS'
                      ? isEn
                        ? day.dayBS
                        : toNepaliDigits(day.dayBS)
                      : isNe
                      ? toNepaliDigits(day.dayAD)
                      : day.dayAD;

                  return (
                    <button
                      key={dIdx}
                      onClick={() => onSelectDate(day)}
                      disabled={!day.isCurrentMonth}
                      className={`h-7 w-7 mx-auto rounded-full flex items-center justify-center text-[11px] transition-all ${
                        !day.isCurrentMonth
                          ? 'opacity-0 cursor-default'
                          : day.isToday
                          ? 'bg-[#2E7D32] text-white font-bold'
                          : isHoliday || isSaturday
                          ? 'text-[#D32F2F] font-bold hover:bg-[#FEF2F2]'
                          : 'text-[#1D1D1F] hover:bg-[#F5F5F7]'
                      }`}
                      title={isEn ? day.formattedAD_EN : day.formattedBS_NE}
                    >
                      {numStr}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
