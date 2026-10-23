'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Search,
  Sparkles,
  Menu,
  X,
  GraduationCap,
  Bookmark,
  CheckCircle2,
  Layers,
  ChevronDown,
  Atom,
  TrendingUp,
} from 'lucide-react';
import { SearchModal } from './SearchModal';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [gradesDropdownOpen, setGradesDropdownOpen] = useState(false);
  const pathname = usePathname();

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

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setGradesDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Grades', href: '/grades', hasDropdown: true },
    { name: 'Notes', href: '/subjects' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Assignments', href: '/assignments' },
    { name: 'Important Qs', href: '/important-questions' },
    { name: 'Model Sets', href: '/model-papers' },
    { name: 'Study Tools', href: '/study-tools' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream-50/95 backdrop-blur-md border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <div className="flex items-center space-x-3">
              <Link href="/" className="flex items-center space-x-2.5 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-nepal-teal-dark to-nepal-teal flex items-center justify-center text-white shadow-card group-hover:scale-105 transition-transform duration-200">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-bold text-lg tracking-tight text-nepal-navy">
                      NEB Notes
                    </span>
                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-nepal-teal-soft text-nepal-teal border border-nepal-teal/20">
                      Nepal
                    </span>
                  </div>
                  <p className="text-[10px] text-nepal-slate hidden sm:block tracking-normal -mt-0.5 font-medium">
                    Learn Clearly. Practice Smartly.
                  </p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              {/* Grades Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setGradesDropdownOpen(!gradesDropdownOpen)}
                  className={`flex items-center space-x-1 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                    pathname.startsWith('/grades')
                      ? 'text-nepal-teal bg-nepal-teal-soft font-semibold'
                      : 'text-nepal-slate hover:text-nepal-navy hover:bg-cream-100'
                  }`}
                >
                  <span>Grades</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {gradesDropdownOpen && (
                  <div
                    onMouseLeave={() => setGradesDropdownOpen(false)}
                    className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-elevated border border-cream-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  >
                    <div className="px-3 py-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      Secondary & Higher Sec
                    </div>
                    <Link
                      href="/grades/12"
                      className="flex items-center justify-between px-3.5 py-2 text-sm text-nepal-navy hover:bg-nepal-teal-soft hover:text-nepal-teal"
                    >
                      <span className="font-semibold">Grade 12 (NEB Final)</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">Sci / Mgmt</span>
                    </Link>
                    <Link
                      href="/grades/11"
                      className="flex items-center justify-between px-3.5 py-2 text-sm text-nepal-navy hover:bg-nepal-teal-soft hover:text-nepal-teal"
                    >
                      <span className="font-semibold">Grade 11 (NEB)</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">Sci / Mgmt</span>
                    </Link>
                    <Link
                      href="/grades/10"
                      className="flex items-center justify-between px-3.5 py-2 text-sm text-nepal-navy hover:bg-nepal-teal-soft hover:text-nepal-teal"
                    >
                      <span className="font-semibold">Grade 10 (SEE Board)</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-medium">SEE 2081</span>
                    </Link>
                    <Link
                      href="/grades/9"
                      className="flex items-center justify-between px-3.5 py-2 text-sm text-nepal-navy hover:bg-nepal-teal-soft hover:text-nepal-teal"
                    >
                      <span>Grade 9 (Secondary)</span>
                    </Link>
                    <div className="border-t border-cream-200 my-1"></div>
                    <div className="px-3 py-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      Basic Level (Grades 6–8)
                    </div>
                    <Link
                      href="/grades/8"
                      className="flex items-center justify-between px-3.5 py-2 text-sm text-nepal-navy hover:bg-nepal-teal-soft hover:text-nepal-teal"
                    >
                      <span>Grade 8 (BLE)</span>
                    </Link>
                    <Link
                      href="/grades/7"
                      className="flex items-center px-3.5 py-1.5 text-sm text-nepal-slate hover:bg-nepal-teal-soft hover:text-nepal-teal"
                    >
                      <span>Grade 7</span>
                    </Link>
                    <Link
                      href="/grades/6"
                      className="flex items-center px-3.5 py-1.5 text-sm text-nepal-slate hover:bg-nepal-teal-soft hover:text-nepal-teal"
                    >
                      <span>Grade 6</span>
                    </Link>
                  </div>
                )}
              </div>

              {navLinks.slice(1).map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? 'text-nepal-teal bg-nepal-teal-soft font-semibold'
                        : 'text-nepal-slate hover:text-nepal-navy hover:bg-cream-100'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Quick Actions & AI Solver Trigger */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Search Bar Button */}
              <button
                onClick={() => setSearchModalOpen(true)}
                className="flex items-center space-x-2 bg-white hover:bg-cream-100 text-nepal-slate hover:text-nepal-navy px-3 py-1.5 rounded-xl border border-cream-200 text-xs shadow-soft transition-all"
                title="Search (Ctrl + K)"
              >
                <Search className="w-3.5 h-3.5 text-nepal-teal" />
                <span className="hidden sm:inline">Search curriculum...</span>
                <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-cream-100 text-gray-500 rounded border border-gray-200">
                  Ctrl K
                </kbd>
              </button>

              {/* AI Solver Pill */}
              <Link
                href="/ai-solver"
                className="flex items-center space-x-1.5 bg-gradient-to-r from-nepal-teal to-emerald-600 hover:from-nepal-teal-dark hover:to-emerald-700 text-white px-3 py-1.5 rounded-xl text-xs font-semibold shadow-card transition-all transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>AI Solver</span>
              </Link>

              {/* Student Dashboard link */}
              <Link
                href="/dashboard"
                className="p-2 text-nepal-slate hover:text-nepal-teal hover:bg-cream-100 rounded-xl transition-colors"
                title="My Study Dashboard & Bookmarks"
              >
                <Bookmark className="w-4 h-4" />
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-nepal-slate hover:text-nepal-navy hover:bg-cream-100"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-cream-50 border-b border-cream-200 px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">
              Select Grade
            </div>
            <div className="grid grid-cols-4 gap-1.5 px-2">
              {['12', '11', '10', '9', '8', '7', '6'].map((g) => (
                <Link
                  key={g}
                  href={`/grades/${g}`}
                  className="text-center py-2 text-xs font-semibold rounded-lg bg-white border border-cream-200 text-nepal-navy hover:bg-nepal-teal hover:text-white transition-colors"
                >
                  Grade {g}
                </Link>
              ))}
            </div>

            <div className="border-t border-cream-200 pt-2 space-y-1">
              <Link
                href="/grades"
                className="block px-3 py-2 text-sm font-medium text-nepal-slate hover:bg-white rounded-lg"
              >
                All Grades (6–12)
              </Link>
              <Link
                href="/subjects"
                className="block px-3 py-2 text-sm font-medium text-nepal-slate hover:bg-white rounded-lg"
              >
                Chapter Notes
              </Link>
              <Link
                href="/solutions"
                className="block px-3 py-2 text-sm font-medium text-nepal-slate hover:bg-white rounded-lg"
              >
                Q&A Solutions
              </Link>
              <Link
                href="/assignments"
                className="block px-3 py-2 text-sm font-medium text-nepal-slate hover:bg-white rounded-lg"
              >
                Assignment Solutions
              </Link>
              <Link
                href="/important-questions"
                className="block px-3 py-2 text-sm font-medium text-nepal-slate hover:bg-white rounded-lg"
              >
                Important Exam Questions
              </Link>
              <Link
                href="/model-papers"
                className="block px-3 py-2 text-sm font-medium text-nepal-slate hover:bg-white rounded-lg"
              >
                Model Question Papers
              </Link>
              <Link
                href="/study-tools"
                className="block px-3 py-2 text-sm font-medium text-nepal-slate hover:bg-white rounded-lg"
              >
                Study Tools & Flashcards
              </Link>
              <Link
                href="/admin"
                className="block px-3 py-2 text-sm font-medium text-nepal-teal hover:bg-nepal-teal-soft rounded-lg"
              >
                Admin & Coverage Dashboard
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Dialog Modal */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </>
  );
};
