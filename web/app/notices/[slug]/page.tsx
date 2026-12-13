'use client';

export const runtime = 'edge';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { getNoticeBySlug } from '../../../../shared/data/notices';
import { MathRenderer } from '../../../components/MathRenderer';

import {
  Bell,
  Calendar,
  ExternalLink,
  ArrowLeft,
  Pin,
  Share2,
  CheckCircle2,
} from 'lucide-react';

const NOTICE_AUDIENCE_LABELS = {
  everyone: 'Everyone',
  students: 'Students',
  teachers: 'Teachers',
  parents: 'Parents / guardians',
  'school-staff': 'School staff',
} as const;

export default function NoticeDetailPage() {
  const params = useParams();
  const slug = (params?.slug as string) || '';
  const notice = getNoticeBySlug(slug);

  if (!notice) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-white min-h-screen">
      <div className="flex items-center justify-between">
        <Link
          href="/notices"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Notice Board</span>
        </Link>
      </div>

      <Breadcrumb
        items={[
          { label: 'Notice Board', href: '/notices' },
          { label: notice.title },
        ]}
      />

      <article className="bg-white rounded-2xl p-6 sm:p-10 border border-[#E5E5EA] shadow-apple-sm space-y-6">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {notice.pinned && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20">
              <Pin className="w-3.5 h-3.5" />
              <span>Pinned Announcement</span>
            </span>
          )}
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
            {notice.category}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200">
            For: {NOTICE_AUDIENCE_LABELS[notice.audience || 'everyone']}
          </span>
          {notice.badgeLabel && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/20">
              {notice.badgeLabel}
            </span>
          )}
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight leading-tight">
            {notice.title}
          </h1>
          {notice.nepaliTitle && (
            <p className="text-base sm:text-lg text-[#6E6E73] font-nepali">
              {notice.nepaliTitle}
            </p>
          )}
        </div>

        {/* Date Row */}
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#86868B] py-3 border-y border-[#E5E5EA]">
          <div className="flex items-center space-x-1.5">
            <Calendar className="w-4 h-4 text-[#2E7D32]" />
            <span>Published: <strong>{notice.publishedAtBS} (B.S.)</strong> • {notice.publishedAtAD} (A.D.)</span>
          </div>
          <span className="hidden sm:inline">•</span>
          <div>
            Source: <strong className="text-[#1D1D1F]">{notice.source}</strong>
          </div>
        </div>

        {/* Attached Poster Image */}
        {notice.image && (
          <div className="rounded-xl overflow-hidden border border-[#E5E5EA] bg-[#F5F5F7] p-2 sm:p-4 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={notice.image}
              alt={notice.title}
              className="w-full max-w-xl h-auto object-contain rounded-lg shadow-apple-sm mx-auto"
            />
          </div>
        )}

        {/* Full Details Content */}
        <div className="space-y-4 text-[15px] sm:text-base text-[#1D1D1F] leading-relaxed">
          <p className="font-medium text-lg text-[#1D1D1F]">
            {notice.summary}
          </p>

          {notice.details && (
            <div className="bg-[#FAF8F8] p-6 rounded-2xl border border-[#E5E5EA] text-[#3A3A3C] leading-relaxed text-sm sm:text-[15px] space-y-2">
              <MathRenderer content={notice.details} />
            </div>
          )}

          {notice.attachmentUrl && !(notice.details || '').includes('@[pdf](' + notice.attachmentUrl + '|') && /^\/documents\/editor-content\/[A-Za-z0-9._/-]+\.pdf$/i.test(notice.attachmentUrl) && !notice.attachmentUrl.includes('..') && !notice.attachmentUrl.includes('//') && (
            <section className="space-y-3 rounded-2xl border border-[#E5E5EA] bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-[#1D1D1F]">Attached PDF document</h2>
                  <p className="text-xs text-[#6E6E73]">The attachment is displayed below for reading.</p>
                </div>
                <a href={notice.attachmentUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#0071E3] hover:underline">
                  Open PDF in new tab
                </a>
              </div>
              <iframe
                src={notice.attachmentUrl}
                title={notice.title + ' PDF attachment'}
                className="h-[720px] min-h-[520px] w-full rounded-xl border border-[#E5E5EA] bg-[#F5F5F7]"
                loading="lazy"
              />
            </section>
          )}
        </div>

        {/* Official Source Link & Footer */}
        <div className="pt-6 border-t border-[#E5E5EA] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="text-[#86868B]">
            Verified publication by <span className="font-semibold text-[#1D1D1F]">{notice.source}</span>
          </div>
          {notice.sourceUrl && (
            <a
              href={notice.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 font-semibold text-[#0071E3] hover:underline"
            >
              <span>Visit Official Reference Portal</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </article>
    </div>
  );
}
