'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  GraduationCap,
  Search,
  BookOpen,
  Bookmark,
  ArrowLeft,
} from 'lucide-react';
import { BachelorSearchModal } from './BachelorSearchModal';
import { useAuth } from '../../lib/authContext';
import { useServerAdminCheck } from '../../lib/useServerAdminCheck';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BachelorSubnavProps {
  breadcrumbs: BreadcrumbItem[];
  currentSemester?: number;
  savedCount?: number;
}

export const BachelorSubnav: React.FC<BachelorSubnavProps> = ({
  breadcrumbs,
  currentSemester,
  savedCount = 0,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const { user, profile } = useAuth();
  const isServerAdmin = useServerAdminCheck(user);

  return (
    <>
      <div className="bg-[#FAF8F8] border-b border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#6E6E73]">
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#1D1D1F] transition-colors font-medium"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>School (6–12)</span>
            </Link>
            <span className="text-[#D2D2D7]">|</span>
            <Link
              href="/bachelors"
              className="inline-flex items-center gap-1 text-[#2E7D32] font-semibold hover:underline"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Bachelor&apos;s</span>
            </Link>
            {breadcrumbs.map((item, idx) => (
              <React.Fragment key={`${item.label}-${idx}`}>
                <ChevronRight className="w-3.5 h-3.5 text-[#86868B] shrink-0" />
                {item.href ? (
                  <Link href={item.href} className="hover:text-[#1D1D1F] font-medium transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#1D1D1F] font-semibold truncate max-w-[220px] sm:max-w-xs">
                    {item.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Right Quick Utilities */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-[#2E7D32]" />
              <span>Search CSIT Courses</span>
            </button>

            <Link
              href="/dashboard?tab=bachelors"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#F5F5F7] border border-[#E5E5EA] text-xs font-medium text-[#1D1D1F] transition-colors"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#2E7D32]" />
              <span>
                {user
                  ? `${profile?.displayName?.split(' ')[0] || 'Student'}${currentSemester ? ` • Sem ${currentSemester}` : ''}`
                  : `Saved (${savedCount})`}
              </span>
            </Link>

            {isServerAdmin && (
              <Link
                href="/admin?tab=bachelors"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#1D1D1F] text-white text-[11px] font-semibold hover:bg-black transition-colors"
              >
                <BookOpen className="w-3 h-3" />
                <span>Admin</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      <BachelorSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
};
