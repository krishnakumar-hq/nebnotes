'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Bookmark,
  Sparkles,
  ArrowRight,
  BookOpen,
  HelpCircle,
  FileText,
  Flame,
  Award,
  User as UserIcon,
  LogOut,
  Bell,
  Calendar,
  Layers,
  MessageSquare,
  GraduationCap,
} from 'lucide-react';
import { SearchModal } from './SearchModal';
import { SocialLinks } from './SocialLinks';
import { useAuth } from '../lib/authContext';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [gradesDropdownOpen, setGradesDropdownOpen] = useState(false);
  const [resourcesDropdownOpen, setResourcesDropdownOpen] = useState(false);
  const [examDropdownOpen, setExamDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const pathname = usePathname();
  const { user, profile, loading, signOutUser } = useAuth();

  // Keyboard shortcut Ctrl+K or Cmd+K to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setGradesDropdownOpen(false);
    setResourcesDropdownOpen(false);
    setExamDropdownOpen(false);
    setUserDropdownOpen(false);
  }, [pathname]);

  const isGradesActive = pathname.startsWith('/grades');
  const isBachelorsActive = pathname.startsWith('/bachelors');
  const isResourcesActive =
    pathname.startsWith('/solutions') ||
    pathname.startsWith('/assignments') ||
    pathname.startsWith('/study-tools');
  const isExamActive =
    pathname.startsWith('/model-papers') ||
    pathname.startsWith('/important-questions');
  const isNoticesActive = pathname.startsWith('/notices');
  const isResultsActive = pathname.startsWith('/results');
  const isCalendarActive = pathname.startsWith('/calendar');
  const isAboutActive = pathname.startsWith('/about');

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-[#E5E5EA] transition-all shadow-apple-sm">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-3 2xl:gap-6">
            {/* Brand Logo - Official Authoritative Emblem */}
            <div className="flex shrink-0 items-center space-x-2 sm:space-x-3 2xl:space-x-6">
              <Link href="/" className="flex shrink-0 items-center space-x-2 sm:space-x-2.5 group" title="Return to Homepage">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/neb-notes-logo.png"
                  alt="NEB Notes Nepal Official Logo"
                  className="w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-full shrink-0 group-hover:scale-105 transition-transform"
                  width={36}
                  height={36}
                />
                <div className="flex shrink-0 items-center space-x-1.5">
                  <span className="whitespace-nowrap text-[16px] 2xl:text-[17px] font-bold tracking-tight text-[#1D1D1F] group-hover:text-[#2E7D32] transition-colors">
                    NEB Notes
                  </span>
                  <span className="hidden sm:inline-block xl:hidden 2xl:inline-block shrink-0 whitespace-nowrap text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20">
                    Nepal
                  </span>
                </div>
              </Link>

              {/* Desktop Primary Navigation */}
              <nav className="hidden xl:flex items-center space-x-0.5 2xl:space-x-1 shrink-0">
                {/* 1. Grades Dropdown */}
                <div
                  className="relative shrink-0"
                  onMouseEnter={() => setGradesDropdownOpen(true)}
                  onMouseLeave={() => setGradesDropdownOpen(false)}
                >
                  <button
                    onClick={() => setGradesDropdownOpen(!gradesDropdownOpen)}
                    aria-expanded={gradesDropdownOpen}
                    className={`flex shrink-0 whitespace-nowrap items-center space-x-1 px-2 2xl:px-3 py-1.5 text-[12.5px] 2xl:text-[14px] font-medium rounded-full transition-colors ${
                      isGradesActive
                        ? 'text-[#2E7D32] bg-[#2E7D32]/10 font-semibold'
                        : 'text-[#1D1D1F] hover:text-[#2E7D32] hover:bg-[#F5F5F7]'
                    }`}
                  >
                    <span>Grades 6–12</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#86868B]" />
                  </button>

                  {gradesDropdownOpen && (
                    <div className="absolute left-0 mt-1 w-64 bg-white rounded-2xl shadow-apple-elevated border border-[#E5E5EA] p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                      <div className="px-3 py-1.5 text-[11px] font-semibold text-[#86868B] uppercase tracking-wider">
                        Higher Secondary & Board
                      </div>
                      <Link
                        href="/grades/12"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#2E7D32] transition-colors"
                      >
                        <span className="font-medium">Grade 12</span>
                        <span className="text-[12px] text-[#6E6E73]">NEB Board</span>
                      </Link>
                      <Link
                        href="/grades/11"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#2E7D32] transition-colors"
                      >
                        <span className="font-medium">Grade 11</span>
                        <span className="text-[12px] text-[#6E6E73]">NEB Foundational</span>
                      </Link>
                      <Link
                        href="/grades/10"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#2E7D32] transition-colors"
                      >
                        <span className="font-medium">Grade 10</span>
                        <span className="text-[12px] text-[#6E6E73]">SEE Board</span>
                      </Link>

                      <div className="border-t border-[#E5E5EA] my-1"></div>
                      <div className="px-3 py-1.5 text-[11px] font-semibold text-[#86868B] uppercase tracking-wider">
                        Secondary & Basic
                      </div>
                      <Link
                        href="/grades/9"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#2E7D32] transition-colors"
                      >
                        <span>Grade 9</span>
                      </Link>
                      <Link
                        href="/grades/8"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#2E7D32] transition-colors"
                      >
                        <span>Grade 8</span>
                        <span className="text-[12px] text-[#6E6E73]">BLE</span>
                      </Link>
                      <Link
                        href="/grades"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl font-medium text-[#2E7D32] hover:bg-[#2E7D32]/10 transition-colors mt-1"
                      >
                        <span>All Grades (6–12) Directory</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>

                {/* 1b. Bachelor's Top-Level Link */}
                <Link
                  href="/bachelors"
                  className={`flex shrink-0 whitespace-nowrap items-center space-x-1 px-2.5 2xl:px-3.5 py-1.5 text-[12.5px] 2xl:text-[14px] font-semibold rounded-full border transition-colors ${
                    isBachelorsActive
                      ? 'bg-[#2E7D32] text-white border-[#2E7D32] shadow-apple-sm'
                      : 'bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/25 hover:bg-[#2E7D32] hover:text-white'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Bachelor&apos;s</span>
                </Link>

                {/* 2. Study Resources Dropdown */}
                <div
                  className="relative shrink-0"
                  onMouseEnter={() => setResourcesDropdownOpen(true)}
                  onMouseLeave={() => setResourcesDropdownOpen(false)}
                >
                  <button
                    onClick={() => setResourcesDropdownOpen(!resourcesDropdownOpen)}
                    aria-expanded={resourcesDropdownOpen}
                    className={`flex shrink-0 whitespace-nowrap items-center space-x-1 px-2 2xl:px-3 py-1.5 text-[12.5px] 2xl:text-[14px] font-medium rounded-full transition-colors ${
                      isResourcesActive
                        ? 'text-[#2E7D32] bg-[#2E7D32]/10 font-semibold'
                        : 'text-[#1D1D1F] hover:text-[#2E7D32] hover:bg-[#F5F5F7]'
                    }`}
                  >
                    <span>Study Resources</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#86868B]" />
                  </button>

                  {resourcesDropdownOpen && (
                    <div className="absolute left-0 mt-1 w-72 bg-white rounded-2xl shadow-apple-elevated border border-[#E5E5EA] p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150 space-y-1">
                      <Link
                        href="/subjects"
                        className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F5F5F7] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] group-hover:bg-[#2E7D32]/10 text-[#1D1D1F] group-hover:text-[#2E7D32] flex items-center justify-center shrink-0 transition-colors">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#2E7D32]">
                            Chapter-wise Notes
                          </div>
                          <div className="text-[12px] text-[#6E6E73] line-clamp-1">
                            CDC curriculum chapters & summaries
                          </div>
                        </div>
                      </Link>

                      <Link
                        href="/solutions"
                        className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F5F5F7] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] group-hover:bg-[#2E7D32]/10 text-[#1D1D1F] group-hover:text-[#2E7D32] flex items-center justify-center shrink-0 transition-colors">
                          <HelpCircle className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#2E7D32]">
                            Textbook Solutions
                          </div>
                          <div className="text-[12px] text-[#6E6E73] line-clamp-1">
                            Step-by-step textbook solutions & numericals
                          </div>
                        </div>
                      </Link>

                      <Link
                        href="/assignments"
                        className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F5F5F7] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] group-hover:bg-[#2E7D32]/10 text-[#1D1D1F] group-hover:text-[#2E7D32] flex items-center justify-center shrink-0 transition-colors">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#2E7D32]">
                            Assignment Practice Sets
                          </div>
                          <div className="text-[12px] text-[#6E6E73] line-clamp-1">
                            Structured homework problems & answers
                          </div>
                        </div>
                      </Link>

                      <Link
                        href="/study-tools"
                        className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F5F5F7] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] group-hover:bg-[#2E7D32]/10 text-[#1D1D1F] group-hover:text-[#2E7D32] flex items-center justify-center shrink-0 transition-colors">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#2E7D32]">
                            Active Recall & Tools
                          </div>
                          <div className="text-[12px] text-[#6E6E73] line-clamp-1">
                            Interactive quizzes & formula sheets
                          </div>
                        </div>
                      </Link>
                    </div>
                  )}
                </div>

                {/* 3. Exam Preparation Dropdown */}
                <div
                  className="relative shrink-0"
                  onMouseEnter={() => setExamDropdownOpen(true)}
                  onMouseLeave={() => setExamDropdownOpen(false)}
                >
                  <button
                    onClick={() => setExamDropdownOpen(!examDropdownOpen)}
                    aria-expanded={examDropdownOpen}
                    className={`flex shrink-0 whitespace-nowrap items-center space-x-1 px-2 2xl:px-3 py-1.5 text-[12.5px] 2xl:text-[14px] font-medium rounded-full transition-colors ${
                      isExamActive
                        ? 'text-[#2E7D32] bg-[#2E7D32]/10 font-semibold'
                        : 'text-[#1D1D1F] hover:text-[#2E7D32] hover:bg-[#F5F5F7]'
                    }`}
                  >
                    <span>Exam Prep</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#86868B]" />
                  </button>

                  {examDropdownOpen && (
                    <div className="absolute left-0 mt-1 w-64 bg-white rounded-2xl shadow-apple-elevated border border-[#E5E5EA] p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150 space-y-1">
                      <Link
                        href="/model-papers"
                        className="flex items-center space-x-2.5 p-2 rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#2E7D32] transition-colors"
                      >
                        <Award className="w-4 h-4 text-[#D97706]" />
                        <span className="text-[14px] font-medium">Model Question Papers</span>
                      </Link>
                      <Link
                        href="/important-questions"
                        className="flex items-center space-x-2.5 p-2 rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#2E7D32] transition-colors"
                      >
                        <Flame className="w-4 h-4 text-[#DC2626]" />
                        <span className="text-[14px] font-medium">High-Yield Questions</span>
                      </Link>
                    </div>
                  )}
                </div>

                {/* 4. Notices (Dedicated Section) */}
                <Link
                  href="/notices"
                  className={`flex shrink-0 whitespace-nowrap items-center space-x-1 px-2 2xl:px-3 py-1.5 text-[12.5px] 2xl:text-[14px] font-medium rounded-full transition-colors ${
                    isNoticesActive
                      ? 'text-[#2E7D32] bg-[#2E7D32]/10 font-semibold'
                      : 'text-[#1D1D1F] hover:text-[#2E7D32] hover:bg-[#F5F5F7]'
                  }`}
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>Notices</span>
                </Link>

                {/* 5. Results (Dedicated Section) */}
                <Link
                  href="/results"
                  className={`flex shrink-0 whitespace-nowrap items-center space-x-1 px-2 2xl:px-3 py-1.5 text-[12.5px] 2xl:text-[14px] font-medium rounded-full transition-colors ${
                    isResultsActive
                      ? 'text-[#2E7D32] bg-[#2E7D32]/10 font-semibold'
                      : 'text-[#1D1D1F] hover:text-[#2E7D32] hover:bg-[#F5F5F7]'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Results</span>
                </Link>

                {/* 6. Academic Calendar (Dedicated Section) */}
                <Link
                  href="/calendar"
                  className={`flex shrink-0 whitespace-nowrap items-center space-x-1 px-2 2xl:px-3 py-1.5 text-[12.5px] 2xl:text-[14px] font-medium rounded-full transition-colors ${
                    isCalendarActive
                      ? 'text-[#2E7D32] bg-[#2E7D32]/10 font-semibold'
                      : 'text-[#1D1D1F] hover:text-[#2E7D32] hover:bg-[#F5F5F7]'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Calendar</span>
                </Link>

                {/* 7. About */}
                <Link
                  href="/about"
                  className={`shrink-0 whitespace-nowrap px-2 2xl:px-3 py-1.5 text-[12.5px] 2xl:text-[14px] font-medium rounded-full transition-colors ${
                    isAboutActive
                      ? 'text-[#2E7D32] bg-[#2E7D32]/10 font-semibold'
                      : 'text-[#1D1D1F] hover:text-[#2E7D32] hover:bg-[#F5F5F7]'
                  }`}
                >
                  About
                </Link>
              </nav>
            </div>

            {/* Right Side: Bachelor's quick pill (tablet/mobile), Search, Community, Bookmarks, Account, Mobile Toggle */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <Link
                href="/bachelors"
                className={`xl:hidden hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  isBachelorsActive
                    ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                    : 'bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/25 hover:bg-[#2E7D32] hover:text-white'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Bachelor&apos;s</span>
              </Link>

              {/* Spotlight Search Button */}
              <button
                onClick={() => setSearchModalOpen(true)}
                className="flex shrink-0 whitespace-nowrap items-center space-x-2 bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#6E6E73] hover:text-[#1D1D1F] px-2.5 sm:px-3.5 py-1.5 rounded-full border border-[#E5E5EA] text-xs font-medium transition-all"
                title="Search curriculum (Ctrl + K)"
              >
                <Search className="w-3.5 h-3.5 text-[#86868B]" />
                <span className="hidden 2xl:inline">Search</span>
                <kbd className="hidden 2xl:inline-block px-1.5 py-0.5 text-[10px] bg-white text-[#86868B] rounded border border-[#E5E5EA]">
                  ⌘K
                </kbd>
              </button>

              {/* Community Q&A Pill */}
              <Link
                href="/community"
                className="hidden 2xl:inline-flex shrink-0 whitespace-nowrap items-center space-x-1 bg-[#FAF8F8] hover:bg-[#F5F5F7] text-[#1D1D1F] px-2.5 py-1.5 rounded-full text-xs font-semibold border border-[#E5E5EA] transition-all"
                title="Student Doubt Clearing Q&A"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#2E7D32]" />
                <span>Q&amp;A</span>
              </Link>

              {/* Student workspace */}
              <Link
                href="/dashboard"
                className="hidden 2xl:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#DCE8DD] bg-green-50 px-3 py-1.5 text-xs font-semibold text-[#21652A] transition-colors hover:bg-green-100"
                title="Student Dashboard"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Student Dashboard</span>
              </Link>

              {/* User Account / Sign In */}
              {loading ? (
                <div className="w-16 h-7 rounded-full bg-[#F5F5F7] animate-pulse border border-[#E5E5EA]" />
              ) : user ? (
                <div
                  className="relative"
                  onMouseEnter={() => setUserDropdownOpen(true)}
                  onMouseLeave={() => setUserDropdownOpen(false)}
                >
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    aria-expanded={userDropdownOpen}
                    className="flex items-center space-x-2 pl-1.5 pr-2.5 py-1 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] border border-[#E5E5EA] text-xs font-medium text-[#1D1D1F] transition-all"
                  >
                    {user.photoURL ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.photoURL}
                        alt={user.displayName || 'Student'}
                        className="w-6 h-6 rounded-full object-cover shrink-0 border border-white"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-[#2E7D32] text-white flex items-center justify-center text-[11px] font-bold uppercase shrink-0">
                        {user.displayName ? user.displayName.charAt(0) : user.email ? user.email.charAt(0) : 'S'}
                      </div>
                    )}
                    <span className="hidden sm:inline-block max-w-[85px] truncate text-[13px]">
                      {user.displayName?.split(' ')[0] || 'Student'}
                    </span>
                    <ChevronDown className="w-3 h-3 text-[#86868B]" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-1 w-56 bg-white rounded-2xl shadow-apple-elevated border border-[#E5E5EA] p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                      <div className="px-3 py-2 border-b border-[#E5E5EA] mb-1">
                        <p className="text-xs font-semibold text-[#1D1D1F] truncate">
                          {user.displayName || 'NEB Student'}
                        </p>
                        <p className="text-[11px] text-[#6E6E73] truncate">
                          {user.email}
                        </p>
                      </div>
                      <Link
                        href="/profile"
                        className="flex items-center space-x-2 px-3 py-2 text-xs font-medium rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#2E7D32] transition-colors"
                      >
                        <UserIcon className="w-3.5 h-3.5 text-[#6E6E73]" />
                        <span>Student Profile</span>
                      </Link>
                      <Link
                        href="/dashboard"
                        className="flex items-center space-x-2 px-3 py-2 text-xs font-medium rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#2E7D32] transition-colors"
                      >
                        <Bookmark className="w-3.5 h-3.5 text-[#6E6E73]" />
                        <span>Student Dashboard</span>
                      </Link>
                      <div className="border-t border-[#E5E5EA] my-1"></div>
                      <button
                        onClick={async () => {
                          await signOutUser();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-medium rounded-xl text-[#DC2626] hover:bg-[#DC2626]/10 transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-1.5">
                  <Link
                    href="/auth/login"
                    className="whitespace-nowrap px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-full text-[#1D1D1F] hover:text-[#2E7D32] hover:bg-[#F5F5F7] transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/auth/register"
                    className="hidden 2xl:inline-flex px-3.5 py-1.5 text-xs font-semibold rounded-full bg-[#1D1D1F] hover:bg-black text-white transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden shrink-0 p-1.5 sm:p-2 rounded-full text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-b border-[#E5E5EA] px-5 py-5 space-y-4 animate-in slide-in-from-top-1 duration-200">
            {/* Bachelor's Portal Entry */}
            <div className="p-3 rounded-2xl bg-[#2E7D32]/5 border border-[#2E7D32]/25 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#2E7D32] uppercase tracking-wider flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Undergraduate Portal</span>
                </span>
                <Link
                  href="/bachelors"
                  className="text-xs font-bold text-[#2E7D32] hover:underline"
                >
                  Open Bachelor&apos;s →
                </Link>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Link
                  href="/bachelors/csit"
                  className="px-2.5 py-1 rounded-lg bg-[#2E7D32] text-white text-xs font-semibold"
                >
                  B.Sc. CSIT (All 8 Semesters)
                </Link>
                <Link
                  href="/bachelors/csit/semester-1"
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#E5E5EA] text-[#1D1D1F] text-xs font-medium"
                >
                  Sem 1
                </Link>
              </div>
            </div>

            {/* Quick Grades Selector */}
            <div>
              <div className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider mb-2">
                Quick Class Navigator
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {['12', '11', '10', '9', '8', '7', '6'].map((g) => (
                  <Link
                    key={g}
                    href={`/grades/${g}`}
                    className="text-center py-2 text-[13px] font-medium rounded-xl bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#2E7D32] hover:text-white transition-colors"
                  >
                    Grade {g}
                  </Link>
                ))}
                <Link
                  href="/grades"
                  className="text-center py-2 text-[13px] font-medium rounded-xl bg-[#2E7D32]/10 text-[#2E7D32] font-semibold hover:bg-[#2E7D32] hover:text-white transition-colors"
                >
                  All
                </Link>
              </div>
            </div>

            {/* Main Links */}
            <div className="border-t border-[#E5E5EA] pt-3 space-y-1">
              <Link
                href="/"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                Home
              </Link>
              <Link
                href="/notices"
                className="flex items-center justify-between px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                <span className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#2E7D32]" />
                  <span>Notices & Announcements</span>
                </span>
                <span className="text-[10px] uppercase font-bold bg-[#2E7D32]/10 text-[#2E7D32] px-2 py-0.5 rounded-full">New</span>
              </Link>
              <Link
                href="/results"
                className="flex items-center gap-2 px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                <Award className="w-4 h-4 text-[#0071E3]" />
                <span>Results Board</span>
              </Link>
              <Link
                href="/calendar"
                className="flex items-center gap-2 px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                <Calendar className="w-4 h-4 text-[#D97706]" />
                <span>Academic Calendar (B.S. & A.D.)</span>
              </Link>
              <Link
                href="/subjects"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                All Curriculum Subjects
              </Link>
              <Link
                href="/solutions"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                Q&A Textbook Solutions
              </Link>
              <Link
                href="/model-papers"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                Model Question Papers
              </Link>
              <Link
                href="/important-questions"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                High-Yield Questions
              </Link>
              <Link
                href="/community"
                className="flex items-center gap-2 px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                <MessageSquare className="w-4 h-4 text-[#2E7D32]" />
                <span>Community & Q&A Doubts</span>
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                About NEB Notes Nepal
              </Link>
            </div>

            {/* Mobile Account */}
            <div className="border-t border-[#E5E5EA] pt-3">
              {loading ? (
                <div className="h-10 rounded-xl bg-[#F5F5F7] animate-pulse border border-[#E5E5EA]" />
              ) : user ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 px-3 py-2 rounded-xl bg-[#F5F5F7]">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#1D1D1F] truncate">
                        {user.displayName || 'NEB Student'}
                      </p>
                      <p className="text-[11px] text-[#6E6E73] truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/dashboard"
                      className="col-span-2 text-center py-2 text-xs font-semibold rounded-xl border border-[#2E7D32]/30 bg-green-50 text-[#21652A] transition-colors hover:bg-green-100"
                    >
                      Student Dashboard
                    </Link>
                    <Link
                      href="/profile"
                      className="text-center py-2 text-xs font-semibold rounded-xl border border-[#E5E5EA] hover:bg-[#F5F5F7] text-[#1D1D1F] transition-colors"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => signOutUser()}
                      className="text-center py-2 text-xs font-semibold rounded-xl text-[#DC2626] hover:bg-[#DC2626]/10 border border-[#DC2626]/20 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/auth/login"
                    className="text-center py-2 text-xs font-semibold rounded-xl border border-[#E5E5EA] bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA] transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/auth/register"
                    className="text-center py-2 text-xs font-semibold rounded-xl bg-[#1D1D1F] text-white hover:bg-black transition-colors"
                  >
                    Sign Up Free
                  </Link>
                </div>
              )}
            </div>

            {/* Social channels in mobile drawer */}
            <div className="border-t border-[#E5E5EA] pt-3 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider">
                Official Channels
              </span>
              <SocialLinks variant="compact" />
            </div>
          </div>
        )}
      </header>

      {/* Global Search Dialog Modal */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </>
  );
};
