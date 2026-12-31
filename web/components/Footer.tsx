import React from 'react';
import Link from 'next/link';
import { CookiePreferencesButton } from './CookieConsent';
import { SocialLinks } from './SocialLinks';

const curriculumLinks = [
  { href: '/grades/12', label: 'Grade 12 — NEB Final Board' },
  { href: '/grades/11', label: 'Grade 11 — Higher Secondary' },
  { href: '/grades/10', label: 'Grade 10 — SEE Board' },
  { href: '/grades/9', label: 'Grade 9 — Secondary' },
  { href: '/grades', label: 'All Grades 6–12' },
  { href: '/bachelors/csit', label: 'TU B.Sc. CSIT — 8 Semesters' },
] as const;

const streamLinks = [
  { href: '/grades/12?stream=science', label: 'Science — Physics, Chemistry, Biology, Mathematics' },
  { href: '/grades/12?stream=management', label: 'Management — Accountancy, Economics, Business' },
  { href: '/grades/11?stream=humanities', label: 'Humanities' },
  { href: '/grades/11?stream=education', label: 'Education' },
  { href: '/grades/11?stream=law', label: 'Law' },
  { href: '/subjects', label: 'Explore All Subjects' },
] as const;

const resourceLinks = [
  { href: '/solutions', label: 'Question Bank & Textbook Solutions' },
  { href: '/important-questions', label: 'Important Exam Questions' },
  { href: '/model-papers', label: 'Model Question Papers' },
  { href: '/notices', label: 'Notices & Announcements' },
  { href: '/guides', label: 'Student Guides & Help' },
] as const;

const footerLinkClass = 'transition-colors hover:text-[#2E7D32]';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-[#E5E5EA] bg-[#FAF8F8] text-[#6E6E73]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-9 sm:grid-cols-2 xl:grid-cols-4">
          <nav aria-label="Curriculum levels" className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
              Curriculum Levels
            </h2>
            <ul className="space-y-2.5 text-xs leading-relaxed">
              {curriculumLinks.map((item) => (
                <li key={item.href}>
                  <Link prefetch={false} href={item.href} className={footerLinkClass}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link prefetch={false} href="/bachelors" className="font-semibold text-[#1D1D1F] transition-colors hover:text-[#2E7D32]">
                  Bachelor&apos;s Portal
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Streams and subject groups" className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
              Streams & Subject Groups
            </h2>
            <ul className="space-y-2.5 text-xs leading-relaxed">
              {streamLinks.map((item) => (
                <li key={item.href}>
                  <Link prefetch={false} href={item.href} className={footerLinkClass}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Study and examination resources" className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
              Study & Exam Resources
            </h2>
            <ul className="space-y-2.5 text-xs leading-relaxed">
              {resourceLinks.map((item) => (
                <li key={item.href}>
                  <Link prefetch={false} href={item.href} className={footerLinkClass}>{item.label}</Link>
                </li>
              ))}
            </ul>
            <div className="pt-1">
              <Link
                prefetch={false}
                href="/contribute-notes"
                className="inline-flex min-h-10 w-full items-center justify-between gap-3 rounded-xl border border-[#CDE2CE] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#2E7D32] transition-colors hover:bg-[#F3F8F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
              >
                <span>Contribute Notes</span>
                <span aria-hidden="true">→</span>
              </Link>
              <p className="mt-1.5 text-[10px] leading-relaxed text-[#86868B]">Reviewed before publication</p>
            </div>
          </nav>

          <section aria-labelledby="footer-brand-heading" className="space-y-3.5">
            <Link prefetch={false} href="/" className="group flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/neb-notes-logo-optimized.webp"
                alt="NEB Notes Nepal Official Logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border border-[#E5E5EA] bg-white object-contain transition-transform group-hover:scale-105"
              />
              <span>
                <span id="footer-brand-heading" className="block text-sm font-bold leading-tight text-[#1D1D1F] transition-colors group-hover:text-[#2E7D32]">
                  NEB Notes Nepal
                </span>
                <span className="text-[11px] text-[#86868B]">Study Platform for Nepal</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed">
              Curriculum-linked notes, chapter explanations, worked examples, solved numericals,
              exercises, practice questions and exam resources for Grades 6–12, alongside TU
              B.Sc. CSIT course materials.
            </p>
            <Link prefetch={false}
              href="/contact#contact-neb-notes"
              className="inline-flex items-center text-xs font-semibold text-[#2E7D32] transition-colors hover:underline"
            >
              Contact & Feedback Form <span aria-hidden="true" className="ml-1">→</span>
            </Link>
            <a
              href="mailto:nebnotes1@gmail.com"
              className="footer-email-link block text-xs font-medium transition-colors hover:underline"
            >
              nebnotes1@gmail.com
            </a>
          </section>
        </div>

        <section aria-labelledby="footer-social-heading" className="border-t border-[#E5E5EA] pb-5 pt-7">
          <div className="mb-4">
            <h2 id="footer-social-heading" className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Official Social Media & Direct Support
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#86868B]">
              Follow NEB Notes Nepal for study tips, exam reminders, platform announcements and new learning resources.
            </p>
          </div>
          <SocialLinks variant="footer" showLabels />
        </section>

        <div className="flex flex-col gap-4 border-t border-[#E5E5EA] pt-6 text-[12px] sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl leading-relaxed">
            Copyright © {new Date().getFullYear()} NEB Notes Nepal. NEB Notes Nepal is an independent educational
            platform and is not affiliated with or endorsed by the Curriculum Development Centre (CDC), National
            Examinations Board (NEB), Tribhuvan University (TU), or CDCSIT. The platform does not claim ownership of
            every educational resource published here. Textbooks, examination papers, school and university materials,
            official documents and third-party works remain subject to their respective rights holders. NEB Notes Nepal
            claims rights only in original contributions for which it holds the applicable rights; editing or adding
            explanations does not transfer rights in underlying material.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2">
            <Link prefetch={false} href="/privacy" className={footerLinkClass}>Privacy Policy</Link>
            <Link prefetch={false} href="/terms" className={footerLinkClass}>Terms</Link>
            <Link prefetch={false} href="/cookies" className={footerLinkClass}>Cookie Policy</Link>
            <CookiePreferencesButton />
            <Link prefetch={false} href="/contact#contact-neb-notes" className={footerLinkClass}>Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
