import React from 'react';
import Link from 'next/link';
import { SocialLinks } from './SocialLinks';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF8F8] border-t border-[#E5E5EA] text-[#6E6E73] text-[13px] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Curriculum Levels */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-bold text-[#1D1D1F] uppercase tracking-wider">
              Curriculum Levels
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/grades/12" className="hover:text-[#2E7D32] transition-colors">
                  Grade 12 (NEB Final Board)
                </Link>
              </li>
              <li>
                <Link href="/grades/11" className="hover:text-[#2E7D32] transition-colors">
                  Grade 11 (Foundational)
                </Link>
              </li>
              <li>
                <Link href="/grades/10" className="hover:text-[#2E7D32] transition-colors">
                  Grade 10 (SEE Board)
                </Link>
              </li>
              <li>
                <Link href="/grades/9" className="hover:text-[#2E7D32] transition-colors">
                  Grade 9 (Secondary)
                </Link>
              </li>
              <li>
                <Link href="/grades/8" className="hover:text-[#2E7D32] transition-colors">
                  Grade 8 (BLE Level)
                </Link>
              </li>
              <li>
                <Link href="/grades" className="hover:text-[#2E7D32] transition-colors font-medium text-[#2E7D32]">
                  All Grades (6–12) Directory →
                </Link>
              </li>
              <li>
                <Link href="/bachelors" className="hover:text-[#2E7D32] transition-colors font-semibold text-[#1D1D1F]">
                  Bachelor&apos;s Portal (B.Sc. CSIT)
                </Link>
              </li>
              <li>
                <Link href="/bachelors/csit" className="hover:text-[#2E7D32] transition-colors">
                  CSIT 8-Semester Syllabus
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Streams & Subject Groups */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-bold text-[#1D1D1F] uppercase tracking-wider">
              Streams & Groups (11–12)
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/grades/12?stream=science" className="hover:text-[#2E7D32] transition-colors">
                  Science Stream (Physics, Chem, Bio, Math)
                </Link>
              </li>
              <li>
                <Link href="/grades/12?stream=management" className="hover:text-[#2E7D32] transition-colors">
                  Management (Account, Econ, Business)
                </Link>
              </li>
              <li>
                <Link href="/grades/11?stream=humanities" className="hover:text-[#2E7D32] transition-colors">
                  Humanities (Sociology, Journalism, Politics)
                </Link>
              </li>
              <li>
                <Link href="/grades/11?stream=education" className="hover:text-[#2E7D32] transition-colors">
                  Education (Pedagogy, Child Development)
                </Link>
              </li>
              <li>
                <Link href="/grades/11?stream=law" className="hover:text-[#2E7D32] transition-colors">
                  Law (Jurisprudence, Constitutional Law)
                </Link>
              </li>
              <li>
                <Link href="/subjects" className="hover:text-[#2E7D32] transition-colors">
                  All Compulsory & Elective Subjects
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Platform Sections & Resources */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-bold text-[#1D1D1F] uppercase tracking-wider">
              Study & Exam Boards
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/notices" className="hover:text-[#2E7D32] transition-colors font-semibold text-[#1D1D1F]">
                  Official Notice Board
                </Link>
              </li>
              <li>
                <Link href="/results" className="hover:text-[#2E7D32] transition-colors font-semibold text-[#1D1D1F]">
                  Board Results Directory (SEE / NEB)
                </Link>
              </li>
              <li>
                <Link href="/calendar" className="hover:text-[#2E7D32] transition-colors font-semibold text-[#1D1D1F]">
                  Nepal Academic Calendar (B.S. & A.D.)
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-[#2E7D32] transition-colors">
                  Community Q&A & Doubt Clearing
                </Link>
              </li>
              <li>
                <Link href="/model-papers" className="hover:text-[#2E7D32] transition-colors">
                  Model Question Papers
                </Link>
              </li>
              <li>
                <Link href="/important-questions" className="hover:text-[#2E7D32] transition-colors">
                  High-Yield Exam Questions
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#2E7D32] transition-colors">
                  Textbook Solutions & Numericals
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Platform & Brand */}
          <div className="space-y-3.5">
            <Link href="/" className="flex items-center space-x-2.5 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/neb-notes-logo.png"
                alt="NEB Notes Nepal Official Logo"
                className="w-10 h-10 object-contain rounded-full shadow-sm group-hover:scale-105 transition-transform"
                width={40}
                height={40}
              />
              <div>
                <h4 className="text-[14px] font-bold text-[#1D1D1F] leading-tight group-hover:text-[#2E7D32] transition-colors">
                  NEB Notes Nepal
                </h4>
                <p className="text-[11px] text-[#86868B]">Official Study Platform</p>
              </div>
            </Link>
            <p className="text-[13px] leading-relaxed text-[#6E6E73]">
              A modern educational platform aligned with Nepal Curriculum Development Centre (CDC) and National Examinations Board (NEB) standards.
            </p>
            <div className="flex flex-col space-y-1.5 pt-1">
              <Link
                href="/about"
                className="text-[13px] font-medium text-[#2E7D32] hover:underline"
              >
                About NEB Notes Nepal →
              </Link>
              <Link
                href="/contact"
                className="text-[13px] font-medium text-[#2E7D32] hover:underline"
              >
                Contact & Feedback Form →
              </Link>
            </div>
          </div>
        </div>

        {/* Official Social Media Channels Band */}
        <div className="border-t border-[#E5E5EA] pt-8 pb-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h5 className="text-xs font-semibold text-[#1D1D1F] uppercase tracking-wider">
                Official Social Media & Direct Support
              </h5>
              <p className="text-[12px] text-[#86868B] mt-0.5">
                Connect with our editorial team, report curriculum corrections, or follow for exam updates.
              </p>
            </div>
          </div>
          <SocialLinks variant="footer" />
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#E5E5EA] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#86868B]">
          <div>
            Copyright © {new Date().getFullYear()} NEB Notes Nepal. All curriculum references belong to their respective statutory authorities (CDC / NEB Nepal).
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/about" className="hover:text-[#1D1D1F] transition-colors">
              Editorial Policy
            </Link>
            <Link href="/privacy" className="hover:text-[#1D1D1F] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-[#1D1D1F] transition-colors">
              Contact Us
            </Link>
            <Link href="/dashboard" className="hover:text-[#1D1D1F] transition-colors">
              Student Dashboard
            </Link>
            <Link href="/admin/login" className="hover:text-[#1D1D1F] transition-colors">
              Administrator Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
