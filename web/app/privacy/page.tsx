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
            2. Personal Information Collected Upon Registration
          </h2>
          <p className="text-[16px] text-[#1D1D1F] leading-[1.8]">
            When you register for an account (either via Google or email/password), we collect the following minimal student information:
          </p>
          <ul className="space-y-2 text-sm text-[#1D1D1F] list-disc pl-5">
            <li>
              <strong>Full Name:</strong> Used to personalize your study dashboard and greeting.
            </li>
            <li>
              <strong>Email Address:</strong> Used as your unique account credential, for email verification, and for self-service password recovery.
            </li>
            <li>
              <strong>Mobile Phone Number:</strong> Collected as basic student contact information in your profile.
            </li>
            <li>
              <strong>Academic Preferences:</strong> Selected grade level (e.g., Class 11, Class 12, SEE) and stream (e.g., Science, Management) to tailor study recommendations.
            </li>
          </ul>
          <p className="text-xs text-[#86868B] bg-[#F5F5F7] p-3 rounded-xl border border-[#E5E5EA]">
            We do NOT collect sensitive personal data such as date of birth, home address, school registration numbers, government national identity cards, or financial payment details.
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
            4. Authentication & Storage Infrastructure
          </h2>
          <p className="text-[16px] text-[#1D1D1F] leading-[1.8]">
            User authentication is managed securely by <strong>Firebase Authentication</strong> (Google Cloud Platform) on the Spark free plan.
          </p>
          <ul className="space-y-2 text-sm text-[#1D1D1F] list-disc pl-5">
            <li>
              <strong>Passwords:</strong> We never store plain-text passwords or custom password hashes in our database. Passwords are encrypted and handled exclusively by Firebase Authentication.
            </li>
            <li>
              <strong>Profile Documents:</strong> Basic student profile metadata is stored in Cloud Firestore under strict security rules restricting read and write permissions to the authenticated student owner only.
            </li>
            <li>
              <strong>Bot Protection:</strong> Cloudflare Turnstile is utilized to protect authentication endpoints from abusive automated bot submissions without selling personal user data or tracking across third-party websites.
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
              When confirmed, the system immediately deletes your Firestore profile record and permanently removes your credentials from Firebase Authentication.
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
