import React from 'react';
import Link from 'next/link';
import { GraduationCap, ShieldCheck, Heart, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-cream-100/80 border-t border-cream-200 text-nepal-slate mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand info */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-nepal-teal text-white flex items-center justify-center font-bold">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-bold text-base text-nepal-navy">NEB Notes Nepal</span>
            </div>
            <p className="text-xs text-nepal-slate leading-relaxed">
              Your complete study companion for Nepal&apos;s school curriculum. Learn Clearly. Practice Smartly. Achieve More.
            </p>
            <div className="flex items-center space-x-1.5 text-xs text-emerald-800 font-medium bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/60 inline-flex">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>CDC & NEB Curriculum Aligned</span>
            </div>
          </div>

          {/* Quick Study Navigation */}
          <div>
            <h4 className="text-xs font-bold text-nepal-navy uppercase tracking-wider mb-3">
              Curriculum Levels
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/grades/12" className="hover:text-nepal-teal transition-colors">
                  Grade 12 (Science & Management)
                </Link>
              </li>
              <li>
                <Link href="/grades/11" className="hover:text-nepal-teal transition-colors">
                  Grade 11 (Science & Management)
                </Link>
              </li>
              <li>
                <Link href="/grades/10" className="hover:text-nepal-teal transition-colors">
                  Grade 10 (SEE Preparation)
                </Link>
              </li>
              <li>
                <Link href="/grades/9" className="hover:text-nepal-teal transition-colors">
                  Grade 9 (Secondary)
                </Link>
              </li>
              <li>
                <Link href="/grades/8" className="hover:text-nepal-teal transition-colors">
                  Grade 8 (BLE Foundation)
                </Link>
              </li>
              <li>
                <Link href="/grades" className="hover:text-nepal-teal transition-colors">
                  Grades 6 & 7 (Basic Level)
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-bold text-nepal-navy uppercase tracking-wider mb-3">
              Study Resources
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/subjects" className="hover:text-nepal-teal transition-colors">
                  Chapter Notes & Explanations
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-nepal-teal transition-colors">
                  Q&A Solutions (VSA, SA, LA)
                </Link>
              </li>
              <li>
                <Link href="/assignments" className="hover:text-nepal-teal transition-colors">
                  Assignment Solutions & PDF
                </Link>
              </li>
              <li>
                <Link href="/important-questions" className="hover:text-nepal-teal transition-colors">
                  High-Priority Important Qs
                </Link>
              </li>
              <li>
                <Link href="/model-papers" className="hover:text-nepal-teal transition-colors">
                  Model Papers & Specification Grids
                </Link>
              </li>
              <li>
                <Link href="/ai-solver" className="hover:text-nepal-teal transition-colors">
                  AI Question Solver
                </Link>
              </li>
              <li>
                <Link href="/study-tools" className="hover:text-nepal-teal transition-colors">
                  Flashcards & Formula Sheets
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Verification & Legal */}
          <div>
            <h4 className="text-xs font-bold text-nepal-navy uppercase tracking-wider mb-3">
              Official Reference Links
            </h4>
            <ul className="space-y-1.5 text-xs text-gray-600">
              <li>
                <a
                  href="https://moecdc.gov.np/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-nepal-teal flex items-center gap-1"
                >
                  <span>Curriculum Development Centre (CDC)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://neb.gov.np/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-nepal-teal flex items-center gap-1"
                >
                  <span>National Examinations Board (NEB)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <Link href="/about" className="hover:text-nepal-teal transition-colors">
                  Source Provenance & Copyright Policy
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-nepal-teal transition-colors text-nepal-teal font-medium">
                  Content Coverage Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="border-t border-cream-200/80 pt-6 text-[11px] text-gray-500 space-y-2">
          <p className="leading-relaxed">
            <strong>Disclaimer:</strong> NEB Notes Nepal is an independent educational initiative dedicated to providing original pedagogical notes, verified step-by-step solutions, and study tools for students in Nepal. All syllabus frameworks, subject titles, and learning competencies are aligned with the official National Curriculum Framework published by the Curriculum Development Centre (CDC), Sanothimi, Bhaktapur. We do not copy protected commercial guidebooks.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-2 gap-2 text-xs">
            <p>© {new Date().getFullYear()} NEB Notes Nepal. Built for students across Nepal.</p>
            <div className="flex space-x-4">
              <Link href="/about" className="hover:underline">About</Link>
              <Link href="/about#privacy" className="hover:underline">Privacy</Link>
              <Link href="/about#terms" className="hover:underline">Terms</Link>
              <Link href="/about#sources" className="hover:underline">Source Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
