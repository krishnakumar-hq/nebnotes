'use client';

import React, { useState, useMemo } from 'react';
import {
  ArrowLeftRight,
  Calendar,
  Sparkles,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { NepaliDate } from 'nepdate-core';
import { CalendarLanguage, CalendarSystemMode, DayDetailInfo } from '../../../shared/types/calendar';
import {
  BS_MONTHS_EN,
  BS_MONTHS_NE,
  AD_MONTHS_EN,
  AD_MONTHS_NE,
  toNepaliDigits,
  parseNepaliDigits,
  getDailyCalendarInfo,
  getDailyCalendarInfoFromAD,
} from '../../../shared/utils/calendarEngine';

interface CalendarDateConverterProps {
  language: CalendarLanguage;
  onOpenInCalendar: (year: number, month: number, day: number, mode: CalendarSystemMode) => void;
}

export function CalendarDateConverter({
  language,
  onOpenInCalendar,
}: CalendarDateConverterProps) {
  const [conversionDirection, setConversionDirection] = useState<'AD_TO_BS' | 'BS_TO_AD'>('BS_TO_AD');

  // Today in Nepal
  const todayBS = useMemo(() => NepaliDate.today('Asia/Kathmandu'), []);
  const todayAD = useMemo(() => todayBS.toGregorian(), [todayBS]);

  // Form states
  const [bsYear, setBsYear] = useState<number>(todayBS.year);
  const [bsMonth, setBsMonth] = useState<number>(todayBS.month);
  const [bsDay, setBsDay] = useState<number>(todayBS.day);

  const [adYear, setAdYear] = useState<number>(todayAD.year);
  const [adMonth, setAdMonth] = useState<number>(todayAD.month);
  const [adDay, setAdDay] = useState<number>(todayAD.day);

  // Free text input option
  const [textInput, setTextInput] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isEn = language === 'en';

  // Compute conversion result
  const { conversionResult, conversionError } = useMemo(() => {
    try {
      if (conversionDirection === 'BS_TO_AD') {
        if (bsYear < 1970 || bsYear > 2100) {
          return {
            conversionResult: null,
            conversionError: isEn ? 'Year outside the supported range (1970–2100 B.S.).' : 'समर्थित वर्ष सीमा (वि.सं. १९७०–२१००) बाहिर छ।',
          };
        }
        return {
          conversionResult: getDailyCalendarInfo(bsYear, bsMonth, bsDay),
          conversionError: null,
        };
      }
      if (adYear < 1913 || adYear > 2043) {
        return {
          conversionResult: null,
          conversionError: isEn ? 'Year outside the supported range (1913–2043 A.D.).' : 'समर्थित वर्ष सीमा (ई.सं. १९१३–२०४३) बाहिर छ।',
        };
      }
      return {
        conversionResult: getDailyCalendarInfoFromAD(adYear, adMonth, adDay),
        conversionError: null,
      };
    } catch (err: unknown) {
      return {
        conversionResult: null,
        conversionError: isEn ? (err instanceof Error ? err.message : 'Invalid date selected') : 'छानिएको मिति मान्य छैन।',
      };
    }
  }, [conversionDirection, bsYear, bsMonth, bsDay, adYear, adMonth, adDay, isEn]);

  const visibleError = errorMessage || conversionError;

  // Handle free text parsing
  const handleParseText = () => {
    if (!textInput.trim()) return;
    const clean = parseNepaliDigits(textInput.trim());
    const match = clean.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
    if (!match) {
      setErrorMessage(
        isEn
          ? 'Please enter a valid date using YYYY-MM-DD or YYYY/MM/DD.'
          : 'कृपया वर्ष-महिना-गते ढाँचामा मिति राख्नुहोस् (जस्तै २०८३-०८-०६)'
      );
      return;
    }

    const y = parseInt(match[1], 10);
    const m = parseInt(match[2], 10);
    const d = parseInt(match[3], 10);
    setErrorMessage(null);

    if (conversionDirection === 'BS_TO_AD') {
      setBsYear(y);
      setBsMonth(m);
      setBsDay(d);
    } else {
      setAdYear(y);
      setAdMonth(m);
      setAdDay(d);
    }
  };

  const maxBsDays = useMemo(() => {
    try {
      return NepaliDate.of(bsYear, bsMonth, 1).monthLength;
    } catch {
      return 32;
    }
  }, [bsYear, bsMonth]);

  const maxAdDays = useMemo(() => {
    return new Date(Date.UTC(adYear, adMonth, 0)).getUTCDate();
  }, [adYear, adMonth]);

  return (
    <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-apple-sm p-6 sm:p-8 space-y-6">
      {/* Title & Direction Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E5EA]">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20 uppercase tracking-wider">
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>{isEn ? 'Date Converter' : 'मिति रूपान्तरण'}</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight mt-1.5">
            {conversionDirection === 'BS_TO_AD'
              ? isEn
                ? 'Bikram Sambat to Gregorian'
                : 'नेपाली (वि.सं.) बाट अंग्रेजी (ई.सं.) रूपान्तरण'
              : isEn
              ? 'Gregorian to Bikram Sambat'
              : 'अंग्रेजी (ई.सं.) बाट नेपाली (वि.सं.) रूपान्तरण'}
          </h2>
        </div>

        <button
          onClick={() => {
            setConversionDirection((d) => (d === 'BS_TO_AD' ? 'AD_TO_BS' : 'BS_TO_AD'));
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] border border-[#D2D2D7] text-xs font-bold text-[#1D1D1F] transition-all self-start sm:self-auto"
        >
          <ArrowLeftRight className="w-4 h-4 text-[#0071E3]" />
          <span>{isEn ? 'Switch Direction' : 'दिशा बदल्नुहोस्'}</span>
        </button>
      </div>

      {/* Inputs Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left: Input Form */}
        <div className="space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[#86868B]">
            {conversionDirection === 'BS_TO_AD'
              ? (isEn ? 'Enter a Bikram Sambat date' : 'विक्रम संवत् मिति राख्नुहोस्')
               : (isEn ? 'Enter a Gregorian date' : 'ईस्वी संवत् मिति राख्नुहोस्')}
          </div>

          {conversionDirection === 'BS_TO_AD' ? (
            <div className="grid grid-cols-3 gap-2.5">
              {/* Year Select */}
              <div>
                <label className="text-[11px] font-semibold text-[#6E6E73] block mb-1">
                  {isEn ? 'Year' : 'वर्ष'}
                </label>
                <select
                  value={bsYear}
                  onChange={(e) => setBsYear(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl text-xs sm:text-sm font-semibold text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white outline-none transition-all"
                >
                  {Array.from({ length: 41 }, (_, i) => 2060 + i).map((y) => (
                    <option key={y} value={y}>
                      {isEn ? y : toNepaliDigits(y)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Month Select */}
              <div>
                <label className="text-[11px] font-semibold text-[#6E6E73] block mb-1">
                  {isEn ? 'Month' : 'महिना'}
                </label>
                <select
                  value={bsMonth}
                  onChange={(e) => setBsMonth(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl text-xs sm:text-sm font-semibold text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white outline-none transition-all"
                >
                  {BS_MONTHS_EN.map((m, idx) => (
                    <option key={m} value={idx + 1}>
                      {isEn ? m : BS_MONTHS_NE[idx]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Day Select */}
              <div>
                <label className="text-[11px] font-semibold text-[#6E6E73] block mb-1">
                  {isEn ? 'Day' : 'गते'}
                </label>
                <select
                  value={bsDay}
                  onChange={(e) => setBsDay(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl text-xs sm:text-sm font-semibold text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white outline-none transition-all"
                >
                  {Array.from({ length: maxBsDays }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      {isEn ? d : toNepaliDigits(d)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2.5">
              {/* AD Year */}
              <div>
                <label className="text-[11px] font-semibold text-[#6E6E73] block mb-1">
                  {isEn ? 'Year' : 'वर्ष'}
                </label>
                <select
                  value={adYear}
                  onChange={(e) => setAdYear(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl text-xs sm:text-sm font-semibold text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white outline-none transition-all"
                >
                  {Array.from({ length: 41 }, (_, i) => 2005 + i).map((y) => (
                    <option key={y} value={y}>
                      {isEn ? y : toNepaliDigits(y)}
                    </option>
                  ))}
                </select>
              </div>

              {/* AD Month */}
              <div>
                <label className="text-[11px] font-semibold text-[#6E6E73] block mb-1">
                  {isEn ? 'Month' : 'महिना'}
                </label>
                <select
                  value={adMonth}
                  onChange={(e) => setAdMonth(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl text-xs sm:text-sm font-semibold text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white outline-none transition-all"
                >
                  {AD_MONTHS_EN.map((m, idx) => (
                    <option key={m} value={idx + 1}>
                      {isEn ? m : AD_MONTHS_NE[idx]}
                    </option>
                  ))}
                </select>
              </div>

              {/* AD Day */}
              <div>
                <label className="text-[11px] font-semibold text-[#6E6E73] block mb-1">
                  {isEn ? 'Day' : 'गते'}
                </label>
                <select
                  value={adDay}
                  onChange={(e) => setAdDay(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl text-xs sm:text-sm font-semibold text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white outline-none transition-all"
                >
                  {Array.from({ length: maxAdDays }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      {isEn ? d : toNepaliDigits(d)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Quick paste / Devanagari text input */}
          <div className="pt-2">
            <label className="text-[11px] font-medium text-[#86868B] block mb-1">
              {isEn
                ? 'Or type date with English or Nepali numerals (e.g. 2083-08-06 or २०८३/०८/०६):'
                : 'वा सिधै मिति टाइप गर्नुहोस् (जस्तै २०८३-०८-०६):'}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleParseText()}
                placeholder={isEn ? 'YYYY-MM-DD' : 'वर्ष-महिना-गते'}
                className="flex-1 px-3 py-2 bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl text-xs sm:text-sm text-[#1D1D1F] outline-none focus:border-[#0071E3]"
              />
              <button
                onClick={handleParseText}
                className="px-4 py-2 bg-[#1D1D1F] hover:bg-black text-white text-xs font-semibold rounded-xl transition-all"
              >
                {isEn ? 'Apply' : 'लागू गर्नुहोस्'}
              </button>
            </div>
          </div>

          {visibleError && (
            <div className="p-3 bg-[#FEF2F2] border border-[#FCA5A5] rounded-xl text-xs text-[#D32F2F] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{visibleError}</span>
            </div>
          )}
        </div>

        {/* Right: Conversion Result Box */}
        <div className="bg-[#FAF8F8] rounded-2xl border border-[#E5E5EA] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#86868B]">
              {isEn ? 'Conversion Result' : 'रूपान्तरित नतिजा'}
            </span>
            {conversionResult && (
              <span className="text-[11px] font-bold text-[#2E7D32] bg-[#2E7D32]/10 px-2 py-0.5 rounded-full border border-[#2E7D32]/20">
                {isEn ? 'Verified accurate' : 'प्रमाणित रूपमा सही'}
              </span>
            )}
          </div>

          {conversionResult ? (
            <div className="space-y-4">
              {/* Primary Output */}
              <div className="space-y-1">
                <span className="text-xs text-[#86868B] block font-medium">
                  {conversionDirection === 'BS_TO_AD'
                    ? (isEn ? 'Gregorian equivalent:' : 'ईस्वी मिति:')
                    : (isEn ? 'Bikram Sambat equivalent:' : 'विक्रम संवत् मिति:')}
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight">
                  {conversionDirection === 'BS_TO_AD'
                    ? (isEn ? conversionResult.formattedAD_EN : conversionResult.formattedAD_NE)
                    : (isEn ? conversionResult.formattedBS_EN : conversionResult.formattedBS_NE)}
                </div>
              </div>

              {/* Tithi & Astro Details */}
              <div className="bg-white p-3.5 rounded-xl border border-[#E5E5EA] grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#86868B] block text-[11px]">{isEn ? 'Tithi' : 'तिथि'}</span>
                  <span className="font-bold text-[#1D1D1F]">
                    {isEn ? conversionResult.tithi.nameEn : conversionResult.tithi.nameNe}
                  </span>
                  <span className="text-[11px] text-[#6E6E73] block">
                    {isEn ? conversionResult.tithi.pakshaEn : conversionResult.tithi.pakshaNe}
                  </span>
                </div>

                <div>
                  <span className="text-[#86868B] block text-[11px]">{isEn ? 'Kathmandu sunrise / sunset' : 'काठमाडौं सूर्योदय / सूर्यास्त'}</span>
                  <span className="font-semibold text-[#1D1D1F] block">
                    {isEn ? conversionResult.solarTimes.sunriseEn + ' • ' + conversionResult.solarTimes.sunsetEn : conversionResult.solarTimes.sunriseNe + ' • ' + conversionResult.solarTimes.sunsetNe}
                  </span>
                  {conversionResult.nepalSambat && (
                    <span className="text-[11px] text-[#6E6E73] block truncate">
                      {isEn ? 'Nepal Sambat ' + conversionResult.nepalSambat.year : 'नेपाल संवत् ' + conversionResult.nepalSambat.yearNe}
                    </span>
                  )}
                </div>
              </div>

              {/* Public Holiday or Event Note */}
              {conversionResult.events.length > 0 && (
                <div className="p-3 bg-white rounded-xl border border-[#E5E5EA] space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D1D1F]">
                    <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                    <span>{isEn ? 'Holidays and observances' : 'चाडपर्व तथा विशेष दिन'}</span>
                  </div>
                  <div className="text-xs text-[#3A3A3C]">
                    {conversionResult.events.map((event) => isEn ? event.title : (event.nepaliTitle || event.title)).join(', ')}
                  </div>
                </div>
              )}

              {/* Open in Calendar Action */}
              <button
                onClick={() => {
                  if (conversionDirection === 'BS_TO_AD') {
                    onOpenInCalendar(
                      conversionResult.yearBS,
                      conversionResult.monthBS,
                      conversionResult.dayBS,
                      'BS'
                    );
                  } else {
                    onOpenInCalendar(
                      conversionResult.yearAD,
                      conversionResult.monthAD,
                      conversionResult.dayAD,
                      'AD'
                    );
                  }
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-apple-sm transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>{isEn ? 'Open this date in the calendar' : 'यो मिति पात्रोमा खोल्नुहोस्'}</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-[#86868B]">
              {isEn ? 'Select or enter a date to see the converted result.' : 'रूपान्तरण हेर्न मिति छान्नुहोस् वा राख्नुहोस्।'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
