import React from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { ShieldCheck, Lock, Trash2, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | NEB Notes Nepal',
  description: 'Official student privacy policy for NEB Notes Nepal account registration, authentication, data storage, and account deletion.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 bg-white min-h-screen">
      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />

      <div className="border-b border-[#E5E5EA] pb-6 space-y-2">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Student Data Protection</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-[17px] text-[#6E6E73] leading-relaxed">
          How NEB Notes Nepal collects, protects, and respects student personal data under our $0 free-tier architecture.
        </p>
      </div>

      <div className="prose prose-slate max-w-none text-[#1D1D1F] space-y-8 leading-relaxed">
        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#1D1D1F] border-b border-[#E5E5EA] pb-2">
            1. Open Access & Guest Browsing (No Account Required)
          </h2>
          <p className="text-[16px] text-[#1D1D1F] leading-[1.8]">
            All public curriculum notes, textbook solutions, step-by-step mathematical calculations, assignment solutions, model question papers, and past examination trends on <strong>NEB Notes Nepal</strong> are 100% accessible to every visitor without creating an account or logging in.
          </p>
          <p className="text-[15px] text-[#6E6E73]">
            Creating an account is completely optional and is only required if you wish to save bookmarks, sync study progress, or store customized academic preferences.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#1D1D1F] border-b border-[#E5E5EA] pb-2">
            2. Personal Information Collected and Stored
          </h2>
          <p className="text-[16px] text-[#1D1D1F] leading-[1.8]">
            When you register for an account (via Google sign-in or email/password) and manage your student profile, we collect the following student information:
          </p>
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#1D1D1F] uppercase tracking-wider text-xs">A. Required Registration Credentials</h3>
            <ul className="space-y-1.5 text-sm text-[#1D1D1F] list-disc pl-5">
              <li>
                <strong>Full Name:</strong> Used to personalize your dashboard greeting and study records.
              </li>
              <li>
                <strong>Email Address:</strong> Used as your unique account credential, for email verification, and for self-service password recovery.
              </li>
              <li>
                <strong>Mobile Phone Number:</strong> Recorded in your profile as an unverified contact string (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">phoneVerified: false</code>).
              </li>
              <li>
                <strong>Academic Target Focus:</strong> Selected grade level (e.g., Class 11, Class 12, SEE) and stream (e.g., Science, Management) to tailor study recommendations.
              </li>
            </ul>

            <h3 className="text-sm font-bold text-[#1D1D1F] uppercase tracking-wider text-xs pt-2">B. Optional Student Profile Information</h3>
            <ul className="space-y-1.5 text-sm text-[#1D1D1F] list-disc pl-5">
              <li>
                <strong>Date of Birth (Optional):</strong> Students may optionally provide their calendar birth date to tailor personalized academic timelines.
              </li>
              <li>
                <strong>School and Education Details (Optional):</strong> Current school name, academic year, previous school, and board qualification.
              </li>
              <li>
                <strong>General Location (Optional):</strong> Province, district, and municipality to help align regional curriculum schedules.
              </li>
              <li>
                <strong>Study Progress and Streak:</strong> Daily active study dates recorded in Nepal Standard Time (UTC+5:45) to motivate continuous learning.
              </li>
            </ul>
          </div>
          <p className="text-xs text-[#86868B] bg-[#F5F5F7] p-3 rounded-xl border border-[#E5E5EA] mt-2">
            We do NOT collect government national identity numbers (Citizenship/NID), financial or payment details, or precise GPS/residential street addresses.
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#1D1D1F] border-b border-[#E5E5EA] pb-2">
            3. Phone Number Verification Notice (No SMS OTP)
          </h2>
          <div className="p-4 rounded-2xl bg-[#0071E3]/5 border border-[#0071E3]/20 space-y-2 text-sm">
            <span className="font-bold text-[#0071E3] block">
              Explicit Disclosure regarding Phone Ownership:
            </span>
            <p className="text-[#1D1D1F] leading-relaxed">
              NEB Notes Nepal operates strictly under a <strong>$0 cost requirement</strong> using documented free tiers. Because paid SMS gateways are not used, <strong>we do not send SMS verification messages or SMS OTPs</strong>.
            </p>
            <p className="text-[#6E6E73] leading-relaxed">
              Your mobile phone number is recorded in your profile as an unverified contact string (<code className="text-xs bg-white px-1.5 py-0.5 rounded border border-[#E5E5EA]">phoneVerified: false</code>). We do not represent or certify that the provided number has been verified for ownership.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#1D1D1F] border-b border-[#E5E5EA] pb-2">
            4. Third-Party Services & Technical Infrastructure
          </h2>
          <p className="text-[16px] text-[#1D1D1F] leading-[1.8]">
            To deliver verified study resources securely and reliably, NEB Notes Nepal utilizes the following vetted infrastructure providers:
          </p>
          <ul className="space-y-2 text-sm text-[#1D1D1F] list-disc pl-5">
            <li>
              <strong>Firebase Authentication & Cloud Firestore (Google Cloud Platform):</strong> Manages user accounts, encrypted password authentication, and student profile documents under strict owner-only database security rules.
            </li>
            <li>
              <strong>Cloudflare Pages & Turnstile:</strong> Delivers the website over encrypted global HTTPS and provides non-intrusive CAPTCHA challenge protection to prevent automated bot attacks on login and registration forms.
            </li>
            <li>
              <strong>Google Gemini API (AI Question Solver):</strong> When a question is submitted to the AI Solver that is not answered from our verified curriculum cache, the question text is processed by Google&apos;s Generative Language API. We advise students never to enter personal names or sensitive private information in solver prompts.
            </li>
            <li>
              <strong>Resend Email API:</strong> Processes suggestions and bug reports submitted through the contact page to deliver feedback directly to the editorial team (<code className="text-xs bg-slate-100 px-1 rounded">nebnotes1@gmail.com</code>).
            </li>
            <li>
              <strong>Google Fonts:</strong> Devanagari typography assets (Noto Sans Devanagari) are loaded to render clear bilingual Nepali–English curriculum text.
            </li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#1D1D1F] border-b border-[#E5E5EA] pb-2">
            5. Right to Erasure & Account Deletion
          </h2>
          <p className="text-[16px] text-[#1D1D1F] leading-[1.8]">
            Students retain complete ownership over their account data and have the unrestricted right to delete their profile at any time.
          </p>
          <div className="bg-[#F5F5F7] p-5 rounded-2xl border border-[#E5E5EA] space-y-2 text-xs sm:text-sm">
            <span className="font-bold text-[#1D1D1F] flex items-center space-x-1.5">
              <Trash2 className="w-4 h-4 text-rose-600" />
              <span>Self-Service Deletion Process:</span>
            </span>
            <p className="text-[#6E6E73] leading-relaxed">
              Navigate to your <Link href="/profile" className="text-[#0071E3] font-semibold underline">Student Profile</Link>, scroll to the &quot;Delete Student Account&quot; section, and confirm deletion by typing DELETE.
            </p>
            <p className="text-[#6E6E73] leading-relaxed">
              When confirmed, the system immediately deletes your Firestore profile document, permanently removes your credentials from Firebase Authentication, and clears your private browser study cache. If the database deletion encounters any issue, account termination is safely halted so no orphaned records remain, allowing you to retry.
            </p>
          </div>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#1D1D1F] border-b border-[#E5E5EA] pb-2">
            6. Inquiries & Updates
          </h2>
          <p className="text-sm text-[#6E6E73] leading-relaxed">
            This policy is updated periodically to reflect ongoing compliance with student data protection standards. Educational questions or policy inquiries can be submitted via the platform error reporting tool or academic moderation panel.
          </p>
        </section>
      </div>
    </div>
  );
}
