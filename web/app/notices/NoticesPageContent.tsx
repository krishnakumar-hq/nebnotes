'use client';


import React, { useState } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import type { ManagedSiteContent } from '../../../shared/data/managedSiteContent';
import { PublishedContentFeed } from '../../components/PublishedContentFeed';
import { NOTICES, NoticeAudience, NoticeCategory } from '../../../shared/data/notices';
import {
  Bell,
  Calendar,
  ExternalLink,
  Pin,
  ChevronRight,
  Filter,
  ArrowLeft,
  X,
  Maximize2,
  Share2,
  Search,
} from 'lucide-react';

const CATEGORIES: ('All' | NoticeCategory)[] = [
  'All',
  'Platform Announcements',
  'NEB Notices',
  'SEE Notices',
  'Examination Updates',
  'Scholarship Notices',
  'Important Educational Announcements',
  'General Student Notices',
];

const AUDIENCES: Array<'all' | NoticeAudience> = ['all', 'everyone', 'students', 'teachers', 'parents', 'school-staff'];
const AUDIENCE_LABELS: Record<NoticeAudience, string> = {
  everyone: 'Everyone',
  students: 'Students',
  teachers: 'Teachers',
  parents: 'Parents / guardians',
  'school-staff': 'School staff',
};

export function NoticesPageContent({ previewItem }: { previewItem?: ManagedSiteContent }) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | NoticeCategory>('All');
  const [selectedAudience, setSelectedAudience] = useState<'all' | NoticeAudience>('all');
  const [noticeQuery, setNoticeQuery] = useState('');
  const [showHistoricalNotices, setShowHistoricalNotices] = useState(false);
  const [previewImage, setPreviewImage] = useState<{ src: string; title: string } | null>(null);

  const filteredNotices = NOTICES.filter((notice) => {
    const categoryMatches = selectedCategory === 'All' || notice.category === selectedCategory;
    const audienceMatches = selectedAudience === 'all' || (notice.audience || 'everyone') === selectedAudience;
    const statusMatches = showHistoricalNotices || notice.status === 'active';
    const query = noticeQuery.trim().toLocaleLowerCase();
    const searchableText = [notice.title, notice.nepaliTitle, notice.summary, notice.details, notice.category, notice.source]
      .filter(Boolean).join(' ').toLocaleLowerCase();
    const queryMatches = !query || searchableText.includes(query);
    return categoryMatches && audienceMatches && statusMatches && queryMatches;
  }).sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.publishedAtISO).getTime() - new Date(a.publishedAtISO).getTime();
  });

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

      <Breadcrumb items={[{ label: 'Notice Board' }]} />

      {/* Hero Banner */}
      <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#E5E5EA] shadow-apple-sm space-y-3">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20 uppercase tracking-wider">
            <Bell className="w-3.5 h-3.5" />
            <span>Official Student Notice Board</span>
          </span>
          <span className="text-xs text-[#86868B] hidden sm:inline">• Timely & Verified Updates</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1D1D1F] tracking-tight leading-tight">
          Notices & Official Announcements
        </h1>
        <p className="text-[17px] sm:text-[18px] text-[#6E6E73] max-w-3xl leading-relaxed">
          Stay informed with verified notifications from the National Examinations Board (NEB), SEE Controller, Ministry of Education, and official platform announcements.
        </p>
        <p className="text-xs text-[#86868B]">Audience filters identify the intended readers. This is a public notice board; notices remain accessible to everyone.</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-[#D2D2D7] bg-white px-3 shadow-sm sm:max-w-md">
          <Search className="h-4 w-4 shrink-0 text-[#86868B]" aria-hidden="true" />
          <input type="search" aria-label="Search notices and examination announcements" value={noticeQuery} onChange={(event) => setNoticeQuery(event.target.value)} placeholder="Search notices, exams or scholarships" className="min-w-0 w-full bg-transparent text-sm text-[#1D1D1F] outline-none placeholder:text-[#86868B]" />
        </label>
        <label className="inline-flex min-h-10 items-center gap-2 text-xs font-medium text-[#53645A]">
          <input type="checkbox" checked={showHistoricalNotices} onChange={(event) => setShowHistoricalNotices(event.target.checked)} className="h-4 w-4 rounded border-[#AAB7AC] accent-[#2E7D32]" />
          Include archived and expired notices
        </label>
      </div>
      <p className="text-xs text-[#6E6E73]" role="status" aria-live="polite">Showing {filteredNotices.length} {showHistoricalNotices ? 'current and historical' : 'current'} notices.</p>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-4 h-4 text-[#86868B] shrink-0 ml-1 hidden sm:block" />
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            aria-pressed={selectedCategory === cat}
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

      {/* Intended audience filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-[#86868B]">Audience</span>
        {AUDIENCES.map((audience) => {
          const label = audience === 'all' ? 'All audiences' : AUDIENCE_LABELS[audience];
          return (
            <button
              key={audience}
              type="button"
              onClick={() => setSelectedAudience(audience)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedAudience === audience
                  ? 'bg-[#0071E3] text-white'
                  : 'bg-[#F5F5F7] text-[#6E6E73] border border-[#E5E5EA] hover:text-[#1D1D1F]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Notices List */}
      <div className="space-y-6">
        {filteredNotices.map((notice) => (
          <article
            key={notice.id}
            className={`notice-card-interactive bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
              notice.pinned
                ? 'border-[#2E7D32]/40 shadow-apple-sm ring-1 ring-[#2E7D32]/20'
                : 'border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7]'
            }`}
          >
            <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-6">
              {/* Optional Poster Thumbnail */}
              {notice.image && (
                <div className="w-full md:w-64 shrink-0 flex flex-col items-center">
                  <div
                    onClick={() => setPreviewImage({ src: notice.image!, title: notice.title })}
                    className="relative cursor-pointer group rounded-xl overflow-hidden border border-[#E5E5EA] bg-[#F5F5F7] shadow-apple-sm w-full max-w-[260px] aspect-[4/5] flex items-center justify-center"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={notice.image}
                      alt={notice.title}
                      className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold gap-1.5 backdrop-blur-[2px]">
                      <Maximize2 className="w-4 h-4" />
                      <span>Click to Enlarge</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewImage({ src: notice.image!, title: notice.title })}
                    className="mt-2 text-xs font-semibold text-[#0071E3] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View Poster</span>
                    <Maximize2 className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* Notice Content */}
              <div className="flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  {/* Meta Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    {notice.pinned && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20">
                        <Pin className="w-3 h-3" />
                        <span>Pinned</span>
                      </span>
                    )}
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                      {notice.category}
                    </span>
                    {notice.status !== 'active' && <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200">{notice.status === 'expired' ? 'Expired' : 'Archived'}</span>}
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200">
                      For: {AUDIENCE_LABELS[notice.audience || 'everyone']}
                    </span>
                    {notice.badgeLabel && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/20">
                        {notice.badgeLabel}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight">
                      {notice.title}
                    </h2>
                    {notice.nepaliTitle && (
                      <p className="text-sm font-medium text-[#6E6E73] font-nepali mt-1">
                        {notice.nepaliTitle}
                      </p>
                    )}
                  </div>

                  {/* Date in B.S. & A.D. */}
                  <div className="flex items-center space-x-2 text-xs text-[#86868B] font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#6E6E73]" />
                    <span>Published: <strong>{notice.publishedAtBS} (B.S.)</strong> • {notice.publishedAtAD} (A.D.)</span>
                  </div>

                  {/* Summary / Details */}
                  <p className="text-[15px] text-[#3A3A3C] leading-relaxed pt-1">
                    {notice.summary}
                  </p>

                </div>

                {/* Footer Action Links */}
                <div className="pt-4 border-t border-[#E5E5EA] flex flex-wrap items-center justify-between gap-3 text-xs">
                  {notice.source && <div className="text-[#86868B]">
                    Source: <span className="font-semibold text-[#1D1D1F]">{notice.source}</span>
                  </div>}

                  <div className="flex items-center space-x-3">
                    {notice.sourceUrl && (
                      <a
                        href={notice.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 font-semibold text-[#0071E3] hover:underline"
                      >
                        <span>Official Source Portal</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <Link
                      href={`/notices/${notice.slug}`}
                      className="inline-flex items-center space-x-1 font-semibold text-[#1D1D1F] hover:text-[#0071E3] transition-colors"
                    >
                      <span>Permalink</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        {filteredNotices.length === 0 && (
          <div className="p-12 text-center rounded-2xl border border-dashed border-[#E5E5EA] space-y-2">
            <Bell className="w-8 h-8 text-[#86868B] mx-auto" />
            <h3 className="text-base font-bold text-[#1D1D1F]">No notices match these filters</h3>
            <p className="text-xs text-[#6E6E73]">Try a different search, category or audience, or include archived and expired notices.</p>
          </div>
        )}
      </div>
      <PublishedContentFeed destinationType="notices" destinationId="notice-board" previewItem={previewItem} />

      {/* Full Resolution Image Lightbox Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setPreviewImage(null)}
          role="dialog"
          aria-label={previewImage.title}
        >
          <div
            className="relative max-w-3xl w-full max-h-[92vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 border-b border-[#E5E5EA] flex items-center justify-between bg-[#F5F5F7]">
              <span className="text-sm font-bold text-[#1D1D1F] truncate pr-4">
                {previewImage.title}
              </span>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                className="w-8 h-8 rounded-full bg-white hover:bg-[#E5E5EA] border border-[#D2D2D7] flex items-center justify-center text-[#1D1D1F] font-bold text-base transition-colors"
                aria-label="Close Preview"
              >
                ✕
              </button>
            </div>

            {/* Poster Preview */}
            <div className="p-4 overflow-auto flex items-center justify-center bg-[#FAFAF9]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewImage.src}
                alt={previewImage.title}
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
