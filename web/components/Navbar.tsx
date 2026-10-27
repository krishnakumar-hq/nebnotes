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
} from 'lucide-react';
import { SearchModal } from './SearchModal';
import { SocialLinks } from './SocialLinks';
import { useAuth } from '../lib/authContext';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [gradesDropdownOpen, setGradesDropdownOpen] = useState(false);
  const [resourcesDropdownOpen, setResourcesDropdownOpen] = useState(false);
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
    setUserDropdownOpen(false);
  }, [pathname]);

  const isGradesActive = pathname.startsWith('/grades');
  const isSubjectsActive = pathname.startsWith('/subjects');
  const isResourcesActive =
    pathname.startsWith('/solutions') ||
    pathname.startsWith('/assignments') ||
    pathname.startsWith('/important-questions') ||
    pathname.startsWith('/model-papers') ||
    pathname.startsWith('/study-tools');

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[#E5E5EA]/80 transition-all shadow-apple-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center justify-between h-14 sm:h-16">
            {/* Brand Logo - Minimalist & Confident with Official Emblem */}
            <div className="flex min-w-0 items-center space-x-2 sm:space-x-6">
              <Link href="/" className="flex min-w-0 items-center space-x-2.5 group">
                <img
                  src="/logo.png"
                  alt="NEB Notes Nepal Logo"
                  className="w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-full shrink-0 group-hover:scale-105 transition-transform"
                  width={36}
                  height={36}
                />
                <div className="flex min-w-0 items-center space-x-1.5">
                  <span className="whitespace-nowrap text-[17px] font-bold tracking-tight text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                    NEB Notes
                  </span>
                  <span className="hidden sm:inline text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20">
                    Nepal
                  </span>
                </div>
              </Link>

              {/* Desktop Primary Navigation */}
              <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
                {/* 1. Grades Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setGradesDropdownOpen(true)}
                  onMouseLeave={() => setGradesDropdownOpen(false)}
                >
                  <button
                    onClick={() => setGradesDropdownOpen(!gradesDropdownOpen)}
                    aria-expanded={gradesDropdownOpen}
                    className={`flex items-center space-x-1 px-3 py-1.5 text-[14px] font-medium rounded-full transition-colors ${
                      isGradesActive
                        ? 'text-[#0071E3] bg-[#0071E3]/10 font-semibold'
                        : 'text-[#1D1D1F] hover:text-[#0071E3] hover:bg-[#F5F5F7]'
                    }`}
                  >
                    <span>Grades</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#86868B]" />
                  </button>

                  {gradesDropdownOpen && (
                    <div className="absolute left-0 mt-2 w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-apple-elevated border border-[#E5E5EA] p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                      <div className="px-3 py-1.5 text-[11px] font-semibold text-[#86868B] uppercase tracking-wider">
                        Higher Secondary & SEE
                      </div>
                      <Link
                        href="/grades/12"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#0071E3] transition-colors"
                      >
                        <span className="font-medium">Grade 12</span>
                        <span className="text-[12px] text-[#6E6E73]">Science / Mgmt</span>
                      </Link>
                      <Link
                        href="/grades/11"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#0071E3] transition-colors"
                      >
                        <span className="font-medium">Grade 11</span>
                        <span className="text-[12px] text-[#6E6E73]">Science / Mgmt</span>
                      </Link>
                      <Link
                        href="/grades/10"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#0071E3] transition-colors"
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
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#0071E3] transition-colors"
                      >
                        <span>Grade 9</span>
                      </Link>
                      <Link
                        href="/grades/8"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#0071E3] transition-colors"
                      >
                        <span>Grade 8</span>
                        <span className="text-[12px] text-[#6E6E73]">BLE</span>
                      </Link>
                      <Link
                        href="/grades"
                        className="flex items-center justify-between px-3 py-2 text-[14px] rounded-xl font-medium text-[#0071E3] hover:bg-[#0071E3]/10 transition-colors mt-1"
                      >
                        <span>View All Grades (6–12)</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>

                {/* 2. Subjects Direct Link */}
                <Link
                  href="/subjects"
                  className={`px-3 py-1.5 text-[14px] font-medium rounded-full transition-colors ${
                    isSubjectsActive
                      ? 'text-[#0071E3] bg-[#0071E3]/10 font-semibold'
                      : 'text-[#1D1D1F] hover:text-[#0071E3] hover:bg-[#F5F5F7]'
                  }`}
                >
                  Subjects
                </Link>

                {/* 3. Study Resources Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setResourcesDropdownOpen(true)}
                  onMouseLeave={() => setResourcesDropdownOpen(false)}
                >
                  <button
                    onClick={() => setResourcesDropdownOpen(!resourcesDropdownOpen)}
                    aria-expanded={resourcesDropdownOpen}
                    className={`flex items-center space-x-1 px-3 py-1.5 text-[14px] font-medium rounded-full transition-colors ${
                      isResourcesActive
                        ? 'text-[#0071E3] bg-[#0071E3]/10 font-semibold'
                        : 'text-[#1D1D1F] hover:text-[#0071E3] hover:bg-[#F5F5F7]'
                    }`}
                  >
                    <span>Study Resources</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#86868B]" />
                  </button>

                  {resourcesDropdownOpen && (
                    <div className="absolute left-0 mt-2 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-apple-elevated border border-[#E5E5EA] p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150 space-y-1">
                      <Link
                        href="/solutions"
                        className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F5F5F7] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] group-hover:bg-[#0071E3]/10 text-[#1D1D1F] group-hover:text-[#0071E3] flex items-center justify-center shrink-0 transition-colors">
                          <HelpCircle className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                            Q&A Solutions
                          </div>
                          <div className="text-[12px] text-[#6E6E73] line-clamp-1">
                            Step-by-step textbook solutions
                          </div>
                        </div>
                      </Link>

                      <Link
                        href="/assignments"
                        className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F5F5F7] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] group-hover:bg-[#0071E3]/10 text-[#1D1D1F] group-hover:text-[#0071E3] flex items-center justify-center shrink-0 transition-colors">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                            Assignment Solutions
                          </div>
                          <div className="text-[12px] text-[#6E6E73] line-clamp-1">
                            Multi-part problem sets & PDF exports
                          </div>
                        </div>
                      </Link>

                      <Link
                        href="/important-questions"
                        className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F5F5F7] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] group-hover:bg-[#0071E3]/10 text-[#1D1D1F] group-hover:text-[#0071E3] flex items-center justify-center shrink-0 transition-colors">
                          <Flame className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                            High-Yield Questions
                          </div>
                          <div className="text-[12px] text-[#6E6E73] line-clamp-1">
                            Analyzed NEB exam questions
                          </div>
                        </div>
                      </Link>

                      <Link
                        href="/model-papers"
                        className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F5F5F7] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] group-hover:bg-[#0071E3]/10 text-[#1D1D1F] group-hover:text-[#0071E3] flex items-center justify-center shrink-0 transition-colors">
                          <Award className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                            Model Question Papers
                          </div>
                          <div className="text-[12px] text-[#6E6E73] line-clamp-1">
                            Full CDC board specifications
                          </div>
                        </div>
                      </Link>

                      <Link
                        href="/study-tools"
                        className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#F5F5F7] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] group-hover:bg-[#0071E3]/10 text-[#1D1D1F] group-hover:text-[#0071E3] flex items-center justify-center shrink-0 transition-colors">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                            Active Recall Suite
                          </div>
                          <div className="text-[12px] text-[#6E6E73] line-clamp-1">
                            Interactive quizzes & formula sheets
                          </div>
                        </div>
                      </Link>
                    </div>
                  )}
                </div>

                {/* 4. Contact Us */}
                <Link
                  href="/contact"
                  className={`px-3 py-1.5 text-[14px] font-medium rounded-full transition-colors ${
                    pathname === '/contact'
                      ? 'text-[#0071E3] bg-[#0071E3]/10 font-semibold'
                      : 'text-[#1D1D1F] hover:text-[#0071E3] hover:bg-[#F5F5F7]'
                  }`}
                >
                  Contact
                </Link>
              </nav>
            </div>

            {/* Right Side: Search, AI Solver, Bookmarks, Account, Mobile Toggle */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-3">
              {/* Apple-style Spotlight Search Button */}
              <button
                onClick={() => setSearchModalOpen(true)}
                className="flex shrink-0 items-center space-x-2 bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#6E6E73] hover:text-[#1D1D1F] px-2.5 sm:px-3.5 py-1.5 rounded-full border border-[#E5E5EA] text-xs font-medium transition-all"
                title="Search curriculum (Ctrl + K)"
              >
                <Search className="w-3.5 h-3.5 text-[#86868B]" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] bg-white text-[#86868B] rounded border border-[#E5E5EA]">
                  ⌘K
                </kbd>
              </button>

              {/* AI Solver Minimal Pill */}
              <Link
                href="/ai-solver"
                className="hidden lg:inline-flex items-center space-x-1.5 bg-[#0071E3] hover:bg-[#0077ED] text-white px-3.5 py-1.5 rounded-full text-xs font-medium transition-all shadow-sm"
              >
                <Sparkles className="w-3 h-3" />
                <span>AI Solver</span>
              </Link>

              {/* Dashboard / Saved Items */}
              <Link
                href="/dashboard"
                className="hidden sm:inline-flex p-2 text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-full transition-colors"
                title="Saved Notes & Bookmarks"
              >
                <Bookmark className="w-4 h-4" />
              </Link>

              {/* Auth Button or User Menu */}
              {loading ? (
                <div className="w-20 h-7 rounded-full bg-[#F5F5F7] animate-pulse border border-[#E5E5EA]" />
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
                      <img
                        src={user.photoURL}
                        alt={user.displayName || 'Student'}
                        className="w-6 h-6 rounded-full object-cover shrink-0 border border-white"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-[#0071E3] text-white flex items-center justify-center text-[11px] font-bold uppercase shrink-0">
                        {user.displayName ? user.displayName.charAt(0) : (user.email ? user.email.charAt(0) : 'S')}
                      </div>
                    )}
                    <span className="hidden sm:inline-block max-w-[90px] truncate text-[13px]">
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
                            {profile?.phoneNumber && (
                              <p className="text-[10px] text-[#86868B] mt-0.5 font-mono">
                                {profile.phoneNumber}
                              </p>
                            )}
                          </div>
                          <Link
                            href="/profile"
                            className="flex items-center space-x-2 px-3 py-2 text-xs font-medium rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#0071E3] transition-colors"
                          >
                            <UserIcon className="w-3.5 h-3.5 text-[#6E6E73]" />
                            <span>Student Profile</span>
                          </Link>
                          <Link
                            href="/dashboard"
                            className="flex items-center space-x-2 px-3 py-2 text-xs font-medium rounded-xl text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#0071E3] transition-colors"
                          >
                            <Bookmark className="w-3.5 h-3.5 text-[#6E6E73]" />
                            <span>Saved Notes</span>
                          </Link>
                          <div className="border-t border-[#E5E5EA] my-1"></div>
                          <button
                            onClick={async () => {
                              await signOutUser();
                              setUserDropdownOpen(false);
                            }}
                            className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-medium rounded-xl text-[#FF3B30] hover:bg-[#FF3B30]/10 transition-colors"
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
                        className="whitespace-nowrap px-2 sm:px-3 py-1.5 text-xs font-semibold rounded-full text-[#1D1D1F] hover:text-[#0071E3] hover:bg-[#F5F5F7] transition-colors"
                      >
                        Sign In
                      </Link>
                      <Link
                        href="/auth/register"
                        className="hidden sm:inline-flex px-3.5 py-1.5 text-xs font-semibold rounded-full bg-[#1D1D1F] hover:bg-black text-white transition-colors"
                      >
                        Sign Up
                      </Link>
                    </div>
                  )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden shrink-0 p-1.5 sm:p-2 rounded-full text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E5E5EA] px-5 py-5 space-y-4 animate-in slide-in-from-top-1 duration-200">
            <div>
              <div className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider mb-2">
                Grades
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {['12', '11', '10', '9', '8', '7', '6'].map((g) => (
                  <Link
                    key={g}
                    href={`/grades/${g}`}
                    className="text-center py-2 text-[13px] font-medium rounded-xl bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#0071E3] hover:text-white transition-colors"
                  >
                    Grade {g}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-[#E5E5EA] pt-3 space-y-1">
              <Link
                href="/subjects"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                Curriculum Subjects
              </Link>
              <Link
                href="/solutions"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                Q&A Solutions Directory
              </Link>
              <Link
                href="/assignments"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                Assignment Solutions
              </Link>
              <Link
                href="/important-questions"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                High-Yield Questions
              </Link>
              <Link
                href="/model-papers"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                Model Question Papers
              </Link>
              <Link
                href="/study-tools"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                Active Recall Suite
              </Link>
              <Link
                href="/ai-solver"
                className="block px-3 py-2 text-[15px] font-medium text-[#0071E3] hover:bg-[#0071E3]/10 rounded-xl"
              >
                AI Question Solver
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-2 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-xl"
              >
                Contact & Feedback
              </Link>
            </div>

            {/* Mobile Account Section */}
            <div className="border-t border-[#E5E5EA] pt-3">
              {loading ? (
                <div className="h-12 rounded-xl bg-[#F5F5F7] animate-pulse border border-[#E5E5EA]" />
              ) : user ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 px-3 py-2 rounded-xl bg-[#F5F5F7]">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName || 'Student'}
                        className="w-8 h-8 rounded-full object-cover shrink-0 border border-white"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-[#0071E3] text-white flex items-center justify-center text-xs font-bold uppercase shrink-0">
                        {user.displayName ? user.displayName.charAt(0) : (user.email ? user.email.charAt(0) : 'S')}
                      </div>
                    )}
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
                      href="/profile"
                      className="text-center py-2 text-xs font-semibold rounded-xl border border-[#E5E5EA] hover:bg-[#F5F5F7] text-[#1D1D1F] transition-colors"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => signOutUser()}
                      className="text-center py-2 text-xs font-semibold rounded-xl text-[#FF3B30] hover:bg-[#FF3B30]/10 border border-[#FF3B30]/20 transition-colors"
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
                    className="text-center py-2 text-xs font-semibold rounded-xl bg-[#0071E3] text-white hover:bg-[#0077ED] transition-colors"
                  >
                    Sign Up Free
                  </Link>
                </div>
              )}
            </div>

            {/* Official Social Channels in Mobile Drawer */}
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
