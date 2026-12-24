'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getCurrentNepalDate, toNepaliDigits } from '../../../shared/utils/bikramSambat';
import { BS_MONTHS_NE, WEEKDAYS_EN, generateBSMonthGrid } from '../../../shared/utils/calendarEngine';

export function MiniNepalCalendar() {
  const today = useMemo(() => getCurrentNepalDate(), []);
  const [year, setYear] = useState(today.year);
  const [month, setMonth] = useState(today.month);
  const grid = useMemo(() => generateBSMonthGrid(year, month), [year, month]);

  const moveMonth = (amount: number) => {
    const date = new Date(year, month - 1 + amount, 1);
    setYear(date.getFullYear());
    setMonth(date.getMonth() + 1);
  };

  return (
    <section aria-label="Nepal Bikram Sambat calendar" className="mini-nepal-calendar rounded-2xl border border-[#E5E5EA] bg-[#FCFCFE] p-3.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#1D1D1F]">{grid.monthNameEn} {toNepaliDigits(year)}</h3>
          <p className="text-[10px] text-[#6E6E73]">वि.सं. • {BS_MONTHS_NE[month - 1]} {toNepaliDigits(year)}</p>
        </div>
        <div className="flex gap-1">
          <button type="button" aria-label="Previous month" onClick={() => moveMonth(-1)} className="rounded-lg p-1.5 text-[#2E7D32] hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]"><ChevronLeft className="h-4 w-4" /></button>
          <button type="button" aria-label="Next month" onClick={() => moveMonth(1)} className="rounded-lg p-1.5 text-[#2E7D32] hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS_EN.map((day) => <span key={day} className="py-1 text-[9px] font-semibold text-[#86868B]">{day.slice(0, 2)}</span>)}
        {grid.days.map((day, index) => (
          <span key={`${day.dayBS}-${index}`} aria-current={day.isToday ? 'date' : undefined} className={`grid aspect-square place-items-center rounded-lg text-[11px] ${day.isToday ? 'bg-[#2E7D32] font-bold text-white' : day.isCurrentMonth ? 'text-[#1D1D1F]' : 'text-[#C7C7CC]'}`}>
            {toNepaliDigits(day.dayBS)}
          </span>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-[#E5E5EA] pt-2 text-[10px]">
        <span className="font-semibold text-[#2E7D32]">आज {today.formattedBS}</span>
        <Link href="/calendar" className="font-semibold text-[#2E7D32] hover:underline">Full calendar →</Link>
      </div>
    </section>
  );
}
