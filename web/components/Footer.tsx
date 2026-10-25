import React from 'react';
import Link from 'next/link';
import { SocialLinks } from './SocialLinks';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F5F5F7] border-t border-[#E5E5EA] text-[#6E6E73] text-[13px] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Curriculum Levels */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-semibold text-[#1D1D1F] uppercase tracking-wider">
              Curriculum Levels
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/grades/12" className="hover:text-[#1D1D1F] transition-colors">
                  Grade 12 (NEB Final)
                </Link>
              </li>
              <li>
                <Link href="/grades/11" className="hover:text-[#1D1D1F] transition-colors">
                  Grade 11 (Foundational)
                </Link>
              </li>
              <li>
                <Link href="/grades/10" className="hover:text-[#1D1D1F] transition-colors">
                  Grade 10 (SEE Board)
                </Link>
              </li>
              <li>
                <Link href="/grades/9" className="hover:text-[#1D1D1F] transition-colors">
                  Grade 9 (Secondary)
                </Link>
              </li>
              <li>
                <Link href="/grades/8" className="hover:text-[#1D1D1F] transition-colors">
                  Grade 8 (BLE)
                </Link>
              </li>
              <li>
                <Link href="/grades" className="hover:text-[#1D1D1F] transition-colors">
                  All Grades (6 to 12)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Streams */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-semibold text-[#1D1D1F] uppercase tracking-wider">
              Streams (11–12)
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/grades/12?stream=science" className="hover:text-[#1D1D1F] transition-colors">
                  Science Stream (Grade 12)
                </Link>
              </li>
              <li>
                <Link href="/grades/11?stream=science" className="hover:text-[#1D1D1F] transition-colors">
                  Science Stream (Grade 11)
                </Link>
              </li>
              <li>
                <Link href="/grades/12?stream=management" className="hover:text-[#1D1D1F] transition-colors">
                  Management Stream (Grade 12)
                </Link>
              </li>
              <li>
                <Link href="/grades/11?stream=management" className="hover:text-[#1D1D1F] transition-colors">
                  Management Stream (Grade 11)
                </Link>
              </li>
              <li>
                <Link href="/subjects" className="hover:text-[#1D1D1F] transition-colors">
                  All Compulsory Subjects
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Study Resources */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-semibold text-[#1D1D1F] uppercase tracking-wider">
              Study Resources
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/solutions" className="hover:text-[#1D1D1F] transition-colors">
                  Q&A Solutions Directory
                </Link>
              </li>
              <li>
                <Link href="/assignments" className="hover:text-[#1D1D1F] transition-colors">
                  Assignment Solutions & PDF
                </Link>
              </li>
              <li>
                <Link href="/important-questions" className="hover:text-[#1D1D1F] transition-colors">
                  High-Yield Exam Questions
                </Link>
              </li>
              <li>
                <Link href="/model-papers" className="hover:text-[#1D1D1F] transition-colors">
                  Model Question Papers
                </Link>
              </li>
              <li>
                <Link href="/study-tools" className="hover:text-[#1D1D1F] transition-colors">
                  Active Recall Suite
                </Link>
              </li>
              <li>
                <Link href="/ai-solver" className="hover:text-[#1D1D1F] transition-colors">
                  AI Question Solver
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Platform & Brand */}
          <div className="space-y-3.5">
            <div className="flex items-center space-x-2.5">
              <img
                src="/logo.png"
                alt="NEB Notes Nepal Official Logo"
                className="w-10 h-10 object-contain rounded-full shadow-sm"
                width={40}
                height={40}
              />
              <div>
                <h4 className="text-[14px] font-bold text-[#1D1D1F] leading-tight">
                  NEB Notes Nepal
                </h4>
                <p className="text-[11px] text-[#86868B]">Official Study Platform</p>
              </div>
            </div>
            <p className="text-[13px] leading-relaxed text-[#6E6E73]">
              A modern educational platform aligned with Nepal Curriculum Development Centre (CDC) and National Examinations Board (NEB) standards.
            </p>
            <div className="flex flex-col space-y-1.5 pt-1">
              <Link
                href="/about"
                className="text-[13px] font-medium text-[#0071E3] hover:underline"
              >
                About NEB Notes Nepal →
              </Link>
              <Link
                href="/contact"
                className="text-[13px] font-medium text-[#0071E3] hover:underline"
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
          <div className="flex items-center space-x-6">
            <Link href="/about" className="hover:text-[#1D1D1F] transition-colors">
              Editorial Policy
            </Link>
            <Link href="/contact" className="hover:text-[#1D1D1F] transition-colors">
              Contact Us
            </Link>
            <Link href="/dashboard" className="hover:text-[#1D1D1F] transition-colors">
              Saved Notes
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
