import React from 'react';
import Link from 'next/link';
import { CookiePreferencesButton } from './CookieConsent';
import { SocialLinks } from './SocialLinks';

const FOOTER_RESOURCE_LINKS = [
  { href: '/grades', label: 'Grades 6–12' },
  { href: '/subjects', label: 'Subject Explorer' },
  { href: '/solutions', label: 'Question Bank' },
  { href: '/model-papers', label: 'Model Papers' },
  { href: '/bachelors/csit', label: 'TU B.Sc. CSIT' },
] as const;

const FOOTER_PLATFORM_LINKS = [
  { href: '/notices', label: 'Notices & Announcements' },
  { href: '/calendar', label: 'Academic Calendar' },
  { href: '/about', label: 'About NEB Notes Nepal' },
  { href: '/contact', label: 'Contact Us' },
] as const;

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-[#E5E5EA] bg-[#FAF8F8] text-[#51645A]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-[1.15fr_0.8fr_0.9fr_1.2fr]">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/neb-notes-logo.png"
                alt="NEB Notes Nepal Official Logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border border-[#E5E5EA] bg-white object-contain"
              />
              <span className="text-base font-bold tracking-tight text-[#1D1D1F]">
                NEB Notes Nepal
              </span>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#6E6E73]">
              An independent learning platform for Grades 6–12 and TU B.Sc. CSIT students in Nepal.
              Find curriculum-linked notes, worked examples, solved numericals, exercises, practice
              questions, and course materials.
            </p>
            <p className="text-xs font-medium text-[#1D1D1F]">
              Learn Clearly. Practice Smartly. Achieve More.
            </p>
          </div>

          <nav aria-label="Study resources" className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
              Study Resources
            </h2>
            <ul className="space-y-2.5 text-xs">
              {FOOTER_RESOURCE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-[#2E7D32]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Platform and support" className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
              Platform & Support
            </h2>
            <ul className="space-y-2.5 text-xs">
              {FOOTER_PLATFORM_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-[#2E7D32]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="mailto:nebnotes1@gmail.com"
              className="inline-block pt-1 text-xs font-medium text-[#0071E3] transition-colors hover:underline"
            >
              nebnotes1@gmail.com
            </a>
          </nav>

          <section aria-labelledby="footer-social-heading" className="space-y-3">
            <div>
              <h2 id="footer-social-heading" className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                Stay Connected
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">
                Follow NEB Notes Nepal for study tips, platform updates, exam reminders, and new learning resources.
              </p>
            </div>
            <SocialLinks variant="footer" showLabels />
          </section>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#E5E5EA] pt-6 text-[12px] sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl leading-relaxed text-[#6E6E73]">
            Copyright © {new Date().getFullYear()} NEB Notes Nepal. NEB Notes Nepal is an independent educational
            platform and is not affiliated with or endorsed by the Curriculum Development Centre (CDC), National
            Examinations Board (NEB), Tribhuvan University (TU), or CDCSIT. Original code, notes, and design belong to
            NEB Notes Nepal; official curricula, syllabi, and third-party materials remain with their respective
            issuing authorities.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-[#1D1D1F]">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-[#1D1D1F]">Terms</Link>
            <Link href="/cookies" className="transition-colors hover:text-[#1D1D1F]">Cookies</Link>
            <CookiePreferencesButton />
          </div>
        </div>
      </div>
    </footer>
  );
};
