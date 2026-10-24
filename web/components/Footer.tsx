import React from 'react';
import Link from 'next/link';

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

          {/* Column 4: Platform */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-semibold text-[#1D1D1F] uppercase tracking-wider">
              NEB Notes Nepal
            </h4>
            <p className="text-[13px] leading-relaxed text-[#6E6E73]">
              A modern, minimal educational reading platform aligned with Nepal Curriculum Development Centre (CDC) and National Examinations Board (NEB) standards.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="text-[13px] font-medium text-[#0071E3] hover:underline"
              >
                About NEB Notes Nepal →
              </Link>
            </div>
          </div>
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
            <Link href="/dashboard" className="hover:text-[#1D1D1F] transition-colors">
              Saved Notes
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
