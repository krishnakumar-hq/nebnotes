import React from 'react';
import Link from 'next/link';
import { CookiePreferencesButton } from './CookieConsent';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF8F8] border-t border-[#E5E5EA] text-[#51645A] text-[13px] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="max-w-md space-y-2.5">
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/neb-notes-logo.png"
                alt="NEB Notes Nepal Official Logo"
                width={32}
                height={32}
                className="w-8 h-8 rounded-full object-contain border border-[#E5E5EA] bg-white"
              />
              <span className="font-bold text-[#1D1D1F] text-base tracking-tight">
                NEB Notes Nepal
              </span>
            </div>
            <p className="text-xs leading-relaxed">
              An independent educational platform for Grades 6–12 and TU B.Sc. CSIT students in Nepal.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium">
            <Link href="/grades" className="hover:text-[#2E7D32] transition-colors">Grades 6–12</Link>
            <Link href="/bachelors/csit" className="hover:text-[#2E7D32] transition-colors">TU B.Sc. CSIT</Link>
            <Link href="/solutions" className="hover:text-[#2E7D32] transition-colors">Question Bank</Link>
            <Link href="/model-papers" className="hover:text-[#2E7D32] transition-colors">Model Papers</Link>
            <Link href="/notices" className="hover:text-[#2E7D32] transition-colors">Notices</Link>
            <Link href="/about" className="hover:text-[#2E7D32] transition-colors">About</Link>
            <Link href="/contact" className="hover:text-[#2E7D32] transition-colors">Contact</Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-[#E5E5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px]">
          <p className="max-w-3xl leading-relaxed">
            Copyright © {new Date().getFullYear()} NEB Notes Nepal. NEB Notes Nepal is an independent educational
            platform and is not affiliated with or endorsed by the Curriculum Development Centre (CDC), National
            Examinations Board (NEB), Tribhuvan University (TU), or CDCSIT. Original code, notes, and design belong to
            NEB Notes Nepal; official curricula, syllabi, and third-party materials remain with their respective
            issuing authorities.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 shrink-0">
            <Link href="/privacy" className="hover:text-[#1D1D1F] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[#1D1D1F] transition-colors">Terms</Link>
            <Link href="/cookies" className="hover:text-[#1D1D1F] transition-colors">Cookies</Link>
            <CookiePreferencesButton />
          </div>
        </div>
      </div>
    </footer>
  );
};
