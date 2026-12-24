'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  FileText,
  HelpCircle,
  Clock,
  Compass,
  CheckCircle2,
  LockKeyhole,
} from 'lucide-react';
import { Breadcrumb } from './Breadcrumb';
import { useNavigationMemoryState } from '../lib/useNavigationMemoryState';
import { dataStore } from '../lib/dataStore';
import { GRADE11_NEPALI_CHAPTERS } from '../../shared/data/grade11NepaliCurriculum';

export function NepaliSubjectIndex() {
  const subject = dataStore.getSubjectById('g11-nep');
  const [activeFilter, setActiveFilter] = useNavigationMemoryState<'all' | 'published' | 'literature' | 'practical'>(
    'g11-nep', 'active-filter', 'all'
  );

  const publishedChapters = useMemo(() => {
    return GRADE11_NEPALI_CHAPTERS.filter((c) => (c.lessonNumber || c.number) <= 9);
  }, []);

  const visibleChapters = useMemo(() => {
    if (activeFilter === 'published') return publishedChapters;
    if (activeFilter === 'literature') {
      return GRADE11_NEPALI_CHAPTERS.filter((c) =>
        ['कविता', 'कथा', 'निबन्ध', 'जीवनी', 'लघुनाटक', 'रिपोर्ताजमूलक रचना'].includes(c.unitTitle || '')
      );
    }
    if (activeFilter === 'practical') {
      return GRADE11_NEPALI_CHAPTERS.filter((c) =>
        ['व्यावहारिक लेखन / चिठी', 'व्याकरण तथा रचना'].includes(c.unitTitle || '')
      );
    }
    return GRADE11_NEPALI_CHAPTERS;
  }, [activeFilter, publishedChapters]);

  if (!subject) return null;

  return (
    <div className="min-h-screen bg-[#FFFCF8] text-[#29252A] pb-24 font-nepali">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white/90 backdrop-blur-md border-b border-[#E9DDDF] sticky top-14 sm:top-16 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-x-auto min-w-0">
            <Link
              href="/grades/11"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#B42332] hover:text-[#891C2B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>कक्षा ११ का विषयहरू</span>
            </Link>

            <span className="text-[#E9DDDF] shrink-0">•</span>

            <Breadcrumb
              items={[
                { label: 'Grade 11 Subjects', href: '/grades/11' },
                { label: 'अनिवार्य नेपाली (Nep. 001)' },
              ]}
            />
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Subject Hero Card */}
        <header className="rounded-3xl border border-[#E9DDDF] bg-linear-to-br from-[#FFFDFC] via-white to-[#FFF6EA] p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="relative z-10 max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3.5 py-1 text-xs font-extrabold text-[#B42332] border border-[#F3EAEA]">
                <span>NEB Subject Code: 0011</span>
                <span>•</span>
                <span>CDC Code: Nep. 001</span>
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white text-[#625A5D] border border-[#E9DDDF]">
                कक्षा ११ अनिवार्य विषय (All Streams)
              </span>
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-white text-[#D69A35] border border-[#F3EAEA]">
                क्रेडिट आवर: ३ (वार्षिक ७५ घण्टा)
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#29252A] tracking-tight leading-tight">
                कक्षा ११ अनिवार्य नेपाली
              </h1>
              <p className="mt-1.5 text-lg font-semibold text-[#891C2B]">
                पाठ्यक्रम विकास केन्द्र (CDC) नयाँ पाठ्यक्रम २०७८–२०८२ पूर्ण अध्ययन केन्द्र
              </p>
            </div>

            <p className="text-base sm:text-[17px] text-[#625A5D] leading-relaxed max-w-3xl">
              कक्षा ११ नेपालीका सम्पूर्ण विधागत पाठहरू (कविता, कथा, निबन्ध, जीवनी, पत्र, लघुनाटक, रिपोर्ताज), मानक शब्दार्थ, बोध र अभिव्यक्ति, व्याकरण, सिर्जनात्मक लेखन, बोर्ड परीक्षाका महत्वपूर्ण प्रश्नोत्तर तथा अन्तरक्रियात्मक एनिमेसनहरू ।
            </p>

            {/* Quick Stats Strip */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#625A5D]">
              <span className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 border border-[#E9DDDF] shadow-2xs text-[#B42332]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                पाठ १–९ पूर्ण रूपमा उपलब्ध (९ पाठ)
              </span>
              <span className="rounded-full bg-white px-3.5 py-1.5 border border-[#E9DDDF] shadow-2xs">
                कुल पाठ्यभार: १२ पाठ
              </span>
              <span className="rounded-full bg-white px-3.5 py-1.5 border border-[#E9DDDF] shadow-2xs">
                चार सिकाइ क्षेत्र प्रणाली
              </span>
              <span className="rounded-full bg-white px-3.5 py-1.5 border border-[#E9DDDF] shadow-2xs text-[#D69A35]">
                एनिमेसन तथा दृश्य मोडलसहित
              </span>
            </div>
          </div>
        </header>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E9DDDF] pb-4">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeFilter === 'all'
                ? 'bg-[#B42332] text-white shadow-2xs'
                : 'bg-white text-[#625A5D] border border-[#E9DDDF] hover:border-[#D69A35]'
            }`}
          >
            सबै पाठहरू ({GRADE11_NEPALI_CHAPTERS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('published')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeFilter === 'published'
                ? 'bg-[#B42332] text-white shadow-2xs'
                : 'bg-white text-[#625A5D] border border-[#E9DDDF] hover:border-[#D69A35]'
            }`}
          >
            अहिले उपलब्ध पाठ १–९ ({publishedChapters.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('literature')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeFilter === 'literature'
                ? 'bg-[#B42332] text-white shadow-2xs'
                : 'bg-white text-[#625A5D] border border-[#E9DDDF] hover:border-[#D69A35]'
            }`}
          >
            साहित्यिक पाठहरू
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('practical')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeFilter === 'practical'
                ? 'bg-[#B42332] text-white shadow-2xs'
                : 'bg-white text-[#625A5D] border border-[#E9DDDF] hover:border-[#D69A35]'
            }`}
          >
            व्यावहारिक लेखन र व्याकरण
          </button>
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleChapters.map((ch) => {
            const num = ch.lessonNumber || ch.number;
            const isAvailable = num <= 9;
            return (
              <div
                key={ch.id}
                className={`rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                  isAvailable
                    ? 'border-[#E9DDDF] bg-white p-6 shadow-2xs hover:shadow-md hover:border-[#B42332] -translate-y-0.5'
                    : 'border-[#E9DDDF] bg-[#FFFDFC]/60 p-6 opacity-75'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#FFF0F1] text-sm font-extrabold text-[#B42332] border border-[#F3EAEA]">
                      {String(num).padStart(2, '0')}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold border ${
                        isAvailable
                          ? 'bg-[#FFF6EA] text-[#D69A35] border-[#F3EAEA]'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      {!isAvailable && <LockKeyhole className="w-3 h-3" />}
                      {isAvailable ? ch.unitTitle || 'उपलब्ध' : 'चाँडै आउँदैछ'}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-[#81777A] block">
                      पाठ {num}
                    </span>
                    <h3 className="text-lg font-bold text-[#29252A] leading-snug mt-0.5">
                      {ch.lessonTitle || ch.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#625A5D] leading-relaxed line-clamp-3">
                    {ch.description}
                  </p>
                </div>

                <div className="pt-5 mt-4 border-t border-[#E9DDDF]">
                  {isAvailable ? (
                    <Link prefetch={false}
                      href={`/subjects/g11-nep/chapters/${ch.id}`}
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#FFF0F1] text-[#891C2B] font-bold text-xs sm:text-sm hover:bg-[#B42332] hover:text-white transition-all shadow-2xs group"
                    >
                      <span>पाठ अध्ययन गर्नुहोस्</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  ) : (
                    <div className="flex items-center justify-between text-xs font-semibold text-[#81777A] py-1.5">
                      <span>पाठ्यक्रम तालिकामा समावेश</span>
                      <span>पाठ {num}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
