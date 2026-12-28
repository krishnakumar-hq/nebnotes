'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bookmark, ChevronDown, GraduationCap, Menu, Search, User as UserIcon, LogIn, X, Moon, Sun } from 'lucide-react';
import { useAuth } from '../lib/authContext';

const SearchModal = dynamic(
  () => import('./SearchModal').then((module) => module.SearchModal),
  { ssr: false },
);

const grades = ['12', '11', '10', '9', '8', '7', '6'];
const linkStyle = 'block rounded-xl px-3 py-2.5 text-sm font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] hover:text-[#2E7D32] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const navLinkState = (href: string) => ({
    'data-nav-active': pathname === href || pathname.startsWith(`${href}/`),
    'aria-current': (pathname === href ? 'page' : undefined) as 'page' | undefined,
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [gradesOpen, setGradesOpen] = useState(false);
  const [examPrepOpen, setExamPrepOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [themePreferenceNotice, setThemePreferenceNotice] = useState('');
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setDrawerOpen(false);
    setGradesOpen(false);
    setExamPrepOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem('nebnotes-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
      }
    } catch {
      setThemePreferenceNotice('Theme preference is available for this visit only because browser storage is unavailable.');
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        setGradesOpen(false);
        setExamPrepOpen(false);
        setAccountOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const hamburgerButton = hamburgerRef.current;
    const firstLink = drawerRef.current?.querySelector<HTMLElement>('a, button');
    firstLink?.focus();
    const keepFocusInDrawer = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !drawerRef.current) return;
      const controls = Array.from(drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])'));
      if (!controls.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', keepFocusInDrawer);
    return () => {
      document.removeEventListener('keydown', keepFocusInDrawer);
      hamburgerButton?.focus();
    };
  }, [drawerOpen]);

  const closeDrawer = () => setDrawerOpen(false);
  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const root = document.documentElement;
    const buttonRect = event.currentTarget.getBoundingClientRect();
    root.style.setProperty('--theme-ink-x', `${buttonRect.left + buttonRect.width / 2}px`);
    root.style.setProperty('--theme-ink-y', `${buttonRect.top + buttonRect.height / 2}px`);

    const applyTheme = () => {
      root.dataset.theme = nextTheme;
      setTheme(nextTheme);
    };
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const transitionDocument = document as Document & {
      startViewTransition?: (update: () => void) => { finished?: Promise<void> };
    };

    if (!prefersReducedMotion && typeof transitionDocument.startViewTransition === 'function') {
      try {
        transitionDocument.startViewTransition(applyTheme);
      } catch {
        applyTheme();
      }
    } else {
      applyTheme();
    }

    try {
      window.localStorage.setItem('nebnotes-theme', nextTheme);
      setThemePreferenceNotice('');
    } catch {
      setThemePreferenceNotice('Theme preference is available for this visit only because browser storage is unavailable.');
    }
  };

  return (
    <>
      <header className="site-header sticky top-0 z-50 border-b border-[#E5E5EA] bg-white/95 shadow-apple-sm backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-3 sm:gap-4 sm:px-6 lg:px-8">
          <Link prefetch={false} href="/" className="inline-flex h-10 min-w-0 shrink-0 items-center gap-2.5 rounded-full pr-1" aria-label="NEB Notes Nepal home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/neb-notes-logo-optimized.webp" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full object-contain" />
            <span className="hidden min-[360px]:inline whitespace-nowrap text-sm font-bold leading-none tracking-tight text-[#1D1D1F] sm:text-base">
              NEB Notes <span className="hidden sm:inline">Nepal</span>
            </span>
          </Link>

          <nav className="ml-2 hidden min-w-0 items-center gap-1 xl:flex" aria-label="Primary navigation">
            <div className="relative flex items-center">
              <button
                type="button"
                data-nav-active={pathname.startsWith('/grades') || pathname.startsWith('/subjects') || pathname.startsWith('/bachelors')}
                aria-expanded={gradesOpen}
                aria-controls="grades-menu"
                onClick={() => { setGradesOpen((open) => !open); setExamPrepOpen(false); }}
                className="inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]"
              >
                <span>Grades</span>
                <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform ${gradesOpen ? 'rotate-180' : ''}`} />
              </button>
              {gradesOpen && (
                <div id="grades-menu" className="site-nav-menu absolute left-0 top-full z-[60] mt-2 w-72 rounded-2xl border border-[#E5E5EA] bg-white p-2 shadow-2xl" role="menu" aria-label="Grades">
                  {grades.map((grade) => <Link prefetch={false} role="menuitem" key={grade} href={`/grades/${grade}`} {...navLinkState(`/grades/${grade}`)} onClick={() => setGradesOpen(false)} className={linkStyle}>Grade {grade}</Link>)}
                  <Link prefetch={false} role="menuitem" href="/grades" {...navLinkState('/grades')} onClick={() => setGradesOpen(false)} className={`${linkStyle} mt-1 border-t border-[#E5E5EA] pt-3 text-[#2E7D32]`}>All Grades</Link>
                  <Link prefetch={false} role="menuitem" href="/bachelors" {...navLinkState('/bachelors')} onClick={() => setGradesOpen(false)} className="mt-2 flex items-center gap-2 rounded-xl border-t border-[#E5E5EA] px-3 py-3 text-sm font-semibold text-[#21652A] hover:bg-green-50"><GraduationCap aria-hidden="true" className="h-4 w-4" /> Bachelor&apos;s — TU B.Sc. CSIT</Link>
                  <Link prefetch={false} role="menuitem" href="/subjects" {...navLinkState('/subjects')} onClick={() => setGradesOpen(false)} className={linkStyle}>Browse all subjects</Link>
                </div>
              )}
            </div>

            <div className="relative flex items-center">
              <button type="button" data-nav-active={pathname.startsWith('/solutions') || pathname.startsWith('/important-questions') || pathname.startsWith('/model-papers')} aria-expanded={examPrepOpen} aria-controls="exam-prep-menu" onClick={() => { setExamPrepOpen((open) => !open); setGradesOpen(false); }} className="inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]">
                Exam Preparation
                <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform ${examPrepOpen ? 'rotate-180' : ''}`} />
              </button>
              {examPrepOpen && <div id="exam-prep-menu" className="site-nav-menu absolute left-0 top-full z-[60] mt-2 w-72 rounded-2xl border border-[#E5E5EA] bg-white p-2 shadow-2xl" role="menu" aria-label="Exam Preparation">
                <Link prefetch={false} role="menuitem" href="/solutions" {...navLinkState('/solutions')} onClick={() => setExamPrepOpen(false)} className={linkStyle}>Question Bank &amp; Solutions</Link>
                <Link prefetch={false} role="menuitem" href="/important-questions" {...navLinkState('/important-questions')} onClick={() => setExamPrepOpen(false)} className={linkStyle}>Important Questions</Link>
                <Link prefetch={false} role="menuitem" href="/model-papers" {...navLinkState('/model-papers')} onClick={() => setExamPrepOpen(false)} className={linkStyle}>Model Question Papers</Link>
              </div>}
            </div>
            <Link prefetch={false} href="/notices" data-nav-active={pathname.startsWith('/notices')} aria-current={pathname.startsWith('/notices') ? 'page' : undefined} className="inline-flex h-10 items-center whitespace-nowrap rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7]">
              Notices &amp; Announcements
            </Link>
            <Link prefetch={false} href="/calendar" data-nav-active={pathname.startsWith('/calendar')} aria-current={pathname.startsWith('/calendar') ? 'page' : undefined} className="inline-flex h-10 items-center whitespace-nowrap rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7]">
              Calendar
            </Link>
            <Link prefetch={false} href={user ? '/dashboard' : '/auth/login?returnUrl=%2Fdashboard'} data-nav-active={pathname.startsWith('/dashboard')} aria-current={pathname.startsWith('/dashboard') ? 'page' : undefined} className="inline-flex h-10 items-center whitespace-nowrap rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]">
              Student Dashboard
            </Link>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search learning resources" title="Search learning resources" className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-3 text-sm leading-none text-[#555] hover:bg-[#EAEAEF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]"><Search aria-hidden="true" className="h-4 w-4 shrink-0" /><span className="hidden sm:inline">Search</span></button>
            <button type="button" onClick={toggleTheme} aria-pressed={theme === 'dark'} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5EA] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]">
              {theme === 'light' ? <Moon aria-hidden="true" className="h-4 w-4" /> : <Sun aria-hidden="true" className="h-4 w-4" />}
            </button>

            {loading ? <span role="status" aria-live="polite" className="h-10 w-10 animate-pulse rounded-full bg-[#F5F5F7]"><span className="sr-only">Loading account</span></span> : user ? <div className="relative flex items-center">
              <button type="button" aria-expanded={accountOpen} aria-controls="account-menu" onClick={() => setAccountOpen((open) => !open)} className="inline-flex h-10 max-w-36 items-center gap-1.5 rounded-full border border-[#E5E5EA] bg-white px-2.5 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]">
                {user.photoURL ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className="h-7 w-7 shrink-0 rounded-full object-cover" /> : <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs text-green-900">{(user.displayName || user.email || 'S').charAt(0).toUpperCase()}</span>}
                <span className="hidden truncate sm:inline">{user.displayName?.split(' ')[0] || 'Account'}</span><ChevronDown aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              </button>
              {accountOpen && <div id="account-menu" className="site-nav-menu absolute right-0 top-full z-[60] mt-2 w-56 rounded-2xl border border-[#E5E5EA] bg-white p-2 shadow-2xl" role="menu" aria-label="Student account">
                <Link prefetch={false} role="menuitem" href="/dashboard" {...navLinkState('/dashboard')} onClick={() => setAccountOpen(false)} className={linkStyle}><span className="flex items-center gap-2"><Bookmark aria-hidden="true" className="h-4 w-4" /> Student Dashboard</span></Link>
                <Link prefetch={false} role="menuitem" href="/profile" {...navLinkState('/profile')} onClick={() => setAccountOpen(false)} className={linkStyle}><span className="flex items-center gap-2"><UserIcon aria-hidden="true" className="h-4 w-4" /> Student Profile</span></Link>
              </div>}
            </div> : <Link prefetch={false} href="/auth/login" aria-label="Sign in to NEB Notes Nepal" className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]"><LogIn aria-hidden="true" className="h-4 w-4 shrink-0" /><span className="hidden sm:inline">Sign In</span></Link>}

            <button ref={hamburgerRef} type="button" aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={drawerOpen} aria-controls="site-navigation-drawer" onClick={() => setDrawerOpen((open) => !open)} className="inline-flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] rounded-full hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32] xl:hidden">
              <span className="h-0.5 w-5 rounded bg-[#1D1D1F]" /><span className="h-0.5 w-5 rounded bg-[#1D1D1F]" /><span className="h-0.5 w-5 rounded bg-[#1D1D1F]" />
            </button>
          </div>
        </div>
        <nav className="mx-auto hidden max-w-7xl items-center gap-2 overflow-x-auto px-4 pb-2.5 md:flex xl:hidden" aria-label="Tablet primary navigation">
          <Link prefetch={false} href="/grades" {...navLinkState('/grades')} className="inline-flex h-10 shrink-0 items-center rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7]">Grades</Link>
          <Link prefetch={false} href="/model-papers" {...navLinkState('/model-papers')} className="inline-flex h-10 shrink-0 items-center rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7]">Exam Preparation</Link>
          <Link prefetch={false} href="/notices" {...navLinkState('/notices')} className="inline-flex h-10 shrink-0 items-center rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7]">Notices &amp; Announcements</Link>
          <Link prefetch={false} href="/calendar" {...navLinkState('/calendar')} className="inline-flex h-10 shrink-0 items-center rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7]">Calendar</Link>
          <Link prefetch={false} href={user ? '/dashboard' : '/auth/login?returnUrl=%2Fdashboard'} {...navLinkState(user ? '/dashboard' : '/auth/login')} className="inline-flex h-10 shrink-0 items-center rounded-full px-3 text-sm font-semibold leading-none text-[#1D1D1F] hover:bg-[#F5F5F7]">Student Dashboard</Link>
        </nav>
      </header>
      {themePreferenceNotice && <span role="status" className="sr-only">{themePreferenceNotice}</span>}

      {drawerOpen && <div className="site-navigation-overlay fixed inset-0 z-[70]" aria-label="Site navigation">
        <button type="button" aria-label="Close navigation menu" onClick={closeDrawer} className="site-navigation-backdrop absolute inset-0 h-full w-full bg-black/35" />
        <aside ref={drawerRef} id="site-navigation-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" className="site-navigation-drawer absolute right-0 top-0 flex h-full w-[min(90vw,420px)] flex-col overflow-y-auto border-l border-[#E5E5EA] bg-white p-5 shadow-2xl sm:p-6">
          <div className="mb-5 flex items-center justify-between border-b border-[#E5E5EA] pb-4"><h2 id="drawer-title" className="text-lg font-bold text-[#1D1D1F]">Explore NEB Notes Nepal</h2><button type="button" aria-label="Close navigation menu" onClick={closeDrawer} className="rounded-full p-2 hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]"><X aria-hidden="true" className="h-5 w-5" /></button></div>
          <nav className="space-y-5" aria-label="Secondary navigation">
            <section><h3 className="px-3 text-xs font-bold uppercase tracking-wider text-[#6E6E73]">Student Resources</h3><div className="mt-1"><Link prefetch={false} href="/study-tools" {...navLinkState('/study-tools')} onClick={closeDrawer} className={linkStyle}>Study Tools &amp; Resources</Link><Link prefetch={false} href="/solutions" {...navLinkState('/solutions')} onClick={closeDrawer} className={linkStyle}>Question Bank &amp; Solutions</Link><Link prefetch={false} href="/important-questions" {...navLinkState('/important-questions')} onClick={closeDrawer} className={linkStyle}>Important Questions</Link><Link prefetch={false} href="/model-papers" {...navLinkState('/model-papers')} onClick={closeDrawer} className={linkStyle}>Model Question Papers</Link><Link prefetch={false} href="/bachelors/csit" {...navLinkState('/bachelors/csit')} onClick={closeDrawer} className={linkStyle}>TU B.Sc. CSIT</Link><Link prefetch={false} href="/guides" {...navLinkState('/guides')} onClick={closeDrawer} className={linkStyle}>Student Guides &amp; Help</Link><Link prefetch={false} href="/glossary" {...navLinkState('/glossary')} onClick={closeDrawer} className={linkStyle}>Glossary &amp; Abbreviations</Link></div></section>
            <section><h3 className="px-3 text-xs font-bold uppercase tracking-wider text-[#6E6E73]">Updates &amp; Community</h3><div className="mt-1"><Link prefetch={false} href="/results" {...navLinkState('/results')} onClick={closeDrawer} className={linkStyle}>Results</Link><Link prefetch={false} href="/calendar" {...navLinkState('/calendar')} onClick={closeDrawer} className={linkStyle}>Academic Calendar</Link><Link prefetch={false} href="/notices" {...navLinkState('/notices')} onClick={closeDrawer} className={linkStyle}>Notices &amp; Announcements</Link><Link prefetch={false} href="/community" {...navLinkState('/community')} onClick={closeDrawer} className={linkStyle}>Community / Q&amp;A</Link><Link prefetch={false} href="/about" {...navLinkState('/about')} onClick={closeDrawer} className={linkStyle}>About</Link><Link prefetch={false} href="/contact#contact-neb-notes" {...navLinkState('/contact')} onClick={closeDrawer} className={linkStyle}>Contact</Link></div></section>
            <section><h3 className="px-3 text-xs font-bold uppercase tracking-wider text-[#6E6E73]">Grades</h3><div className="mt-1"><Link prefetch={false} href="/grades" {...navLinkState('/grades')} onClick={closeDrawer} className={linkStyle}>All Grades</Link>{grades.map((grade) => <Link prefetch={false} key={grade} href={`/grades/${grade}`} {...navLinkState(`/grades/${grade}`)} onClick={closeDrawer} className={linkStyle}>Grade {grade}</Link>)}</div></section>
            <section><h3 className="px-3 text-xs font-bold uppercase tracking-wider text-[#6E6E73]">Account</h3><div className="mt-1"><Link prefetch={false} href={user ? '/dashboard' : '/auth/login?returnUrl=%2Fdashboard'} {...navLinkState(user ? '/dashboard' : '/auth/login')} onClick={closeDrawer} className={linkStyle}>Student Dashboard</Link>{user ? <><Link prefetch={false} href="/profile" {...navLinkState('/profile')} onClick={closeDrawer} className={linkStyle}>Student Profile</Link></> : <><Link prefetch={false} href="/auth/login" {...navLinkState('/auth/login')} onClick={closeDrawer} className={linkStyle}>Sign In</Link><Link prefetch={false} href="/auth/register" {...navLinkState('/auth/register')} onClick={closeDrawer} className={linkStyle}>Create Student Account</Link></>}</div></section>
          </nav>
        </aside>
      </div>}
      {searchOpen && <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />}
    </>
  );
};
