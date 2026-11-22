'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Search as SearchIcon,
  X,
  Calendar,
  Sparkles,
  Flag,
  ArrowRight,
  Filter,
} from 'lucide-react';
import {
  CalendarLanguage,
  SearchFilterOptions,
  SearchResultItem,
} from '../../../shared/types/calendar';
import { searchCalendarData } from '../../../shared/utils/calendarEngine';

interface CalendarSearchProps {
  language: CalendarLanguage;
  onSelectResult: (result: SearchResultItem) => void;
}

export function CalendarSearch({ language, onSelectResult }: CalendarSearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'holiday' | 'festival' | 'tithi' | 'exam'>('all');
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const isEn = language === 'en';
  const isNe = language === 'ne';

  // Compute filter options
  const filterOptions: SearchFilterOptions = useMemo(() => {
    if (activeFilter === 'holiday') return { holidayOnly: true };
    if (activeFilter === 'tithi') return { tithiType: 'all' };
    if (activeFilter === 'festival') return { category: 'Religious Festivals' };
    if (activeFilter === 'exam') return { category: 'Board Examinations' };
    return {};
  }, [activeFilter]);

  // Execute search
  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchCalendarData(query, filterOptions);
  }, [query, filterOptions]);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (result: SearchResultItem) => {
    onSelectResult(result);
    setIsOpen(false);
  };

  return (
    <div ref={searchContainerRef} className="relative w-full">
      {/* Search Input Bar */}
      <div className="relative flex items-center">
        <SearchIcon className="w-4 h-4 text-[#86868B] absolute left-3.5 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={
            isEn
              ? 'Search dates, festivals, tithis, or holidays (e.g., Dashain, 2083-08-06, Purnima)...'
              : isNe
              ? 'मिति, चाडपर्व, तिथि वा बिदा खोज्नुहोस् (जस्तै: दसैँ, २०८३-०८-०६, एकादशी)...'
              : 'Search dates, festivals, tithis / मिति वा चाडपर्व खोज्नुहोस्...'
          }
          className="w-full pl-10 pr-24 py-2.5 bg-[#F5F5F7] hover:bg-[#EFEFF2] focus:bg-white text-xs sm:text-sm text-[#1D1D1F] rounded-2xl border border-[#E5E5EA] focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/20 transition-all placeholder:text-[#86868B] outline-none"
        />

        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 p-1 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-[#E5E5EA] transition-colors"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Dropdown Results Box */}
      {isOpen && query.trim() && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-[#E5E5EA] shadow-apple-lg z-40 overflow-hidden max-h-96 flex flex-col">
          {/* Filter Pills in Dropdown Header */}
          <div className="px-3 py-2 bg-[#FBFBFD] border-b border-[#E5E5EA] flex items-center gap-1.5 overflow-x-auto scrollbar-none text-[11px]">
            <span className="text-[#86868B] font-medium shrink-0 ml-1">Filter:</span>
            {(
              [
                { id: 'all', label: isEn ? 'All' : 'सबै' },
                { id: 'holiday', label: isEn ? 'Holidays' : 'बिदा' },
                { id: 'festival', label: isEn ? 'Festivals' : 'चाडपर्व' },
                { id: 'tithi', label: isEn ? 'Tithis' : 'तिथि' },
                { id: 'exam', label: isEn ? 'Board Exams' : 'परीक्षा' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-2.5 py-0.5 rounded-full font-semibold transition-all shrink-0 ${
                  activeFilter === f.id
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Results List */}
          <div className="overflow-y-auto divide-y divide-[#E5E5EA]">
            {results.length > 0 ? (
              results.map((item, idx) => (
                <button
                  key={`${item.isoDate}-${item.title}-${idx}`}
                  onClick={() => handleSelect(item)}
                  className="w-full text-left p-3.5 hover:bg-[#F5F5F7] transition-colors flex items-center justify-between gap-3 group"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.type === 'holiday' && (
                        <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-[#D32F2F]/10 text-[#D32F2F] border border-[#D32F2F]/20">
                          {item.holidayClassification || 'Public Holiday'}
                        </span>
                      )}
                      {item.type === 'tithi' && (
                        <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/20">
                          Tithi
                        </span>
                      )}
                      {item.type === 'event' && (
                        <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20">
                          {item.category || 'Event'}
                        </span>
                      )}

                      <span className="text-[11px] font-semibold text-[#86868B]">
                        {item.dateBS}
                      </span>
                    </div>

                    <div className="font-bold text-[#1D1D1F] text-sm truncate">
                      {item.nepaliTitle && item.nepaliTitle !== item.title ? (
                        <>
                          <span>{item.nepaliTitle}</span>
                          <span className="text-xs font-normal text-[#6E6E73] ml-2">
                            ({item.title})
                          </span>
                        </>
                      ) : (
                        item.title
                      )}
                    </div>

                    <div className="text-[11px] text-[#86868B] flex items-center gap-2">
                      <span>A.D.: {item.dateAD}</span>
                      {item.tithiNameNe && (
                        <span>• Tithi: {item.tithiNameNe}</span>
                      )}
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-[#86868B] group-hover:text-[#0071E3] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))
            ) : (
              <div className="p-8 text-center text-xs text-[#86868B] space-y-1">
                <p className="font-semibold text-[#1D1D1F]">
                  {isEn ? 'No matches found' : 'कुनै नतिजा फेला परेन'}
                </p>
                <p>
                  {isEn
                    ? 'Try searching by date (e.g. 2083-08-06), festival name (Dashain, Tihar, Holi), or tithi.'
                    : 'मिति (जस्तै २०८३-०८-०६), चाडपर्व (दसैँ, तिहार, होली) वा तिथि खोज्नुहोस्।'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
