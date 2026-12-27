'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { SocialLinks, OFFICIAL_SOCIAL_ACCOUNTS } from '../../components/SocialLinks';
import { useAuth } from '../../lib/authContext';
import { TurnstileWidget } from '../../components/TurnstileWidget';
import { trackAnalyticsEvent } from '../../lib/consent';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';

const FEEDBACK_TYPES = [
  'Website suggestion',
  'Incorrect answer or study material',
  'Missing notes or content',
  'Technical issue',
  'General question',
  'Other',
] as const;

type FeedbackType = (typeof FEEDBACK_TYPES)[number];

export default function ContactPage() {
  const { user } = useAuth();

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('Website suggestion');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [wantsResponse, setWantsResponse] = useState(false);
  const [honeypot, setHoneypot] = useState(''); // Anti-bot honeypot
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  // Pre-fill student info if signed in and form is untouched
  React.useEffect(() => {
    if (user) {
      if (user.displayName && !name) setName(user.displayName);
      if (user.email && !email) {
        setEmail(user.email);
        setWantsResponse(true);
      }
    }
  }, [user]);

  // Submission Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submittedTicketId, setSubmittedTicketId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [configMissingNotice, setConfigMissingNotice] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<{ to: string; subject: string; body: string } | null>(null);

  // Client-side Validation & Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setConfigMissingNotice(null);
    setFallbackMailto(null);

    if (!turnstileToken) {
      setErrorMessage('Please complete the security check before submitting.');
      return;
    }

    // Validation
    const cleanSubject = subject.trim();
    if (cleanSubject.length < 3) {
      setErrorMessage('Please enter a descriptive subject (at least 3 characters).');
      return;
    }

    const cleanMessage = message.trim();
    if (cleanMessage.length < 10) {
      setErrorMessage('Please provide more detail in your message (at least 10 characters).');
      return;
    }

    const cleanEmail = email.trim();
    if (wantsResponse && !cleanEmail) {
      setErrorMessage('Please provide your email address so our editorial team can respond to you.');
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage('Please enter a valid email address (e.g. yourname@example.com).');
      return;
    }

    setIsSubmitting(true);

    try {
      const requestHeaders: Record<string, string> = { 'Content-Type': 'application/json' };
      if (user) {
        requestHeaders.Authorization = `Bearer ${await user.getIdToken()}`;
      }
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: requestHeaders,
        body: JSON.stringify({
          name: name.trim(),
          email: cleanEmail,
          feedbackType,
          subject: cleanSubject,
          message: cleanMessage,
          wantsResponse,
          honeypot,
          turnstileToken,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitSuccess(true);
        setSubmittedTicketId(typeof data.ticketId === 'string' ? data.ticketId : null);
        trackAnalyticsEvent('contact_form_submit', { feedback_category: feedbackType });
        // Reset inputs
        setSubject('');
        setMessage('');
      } else if (data.error === 'config_missing') {
        // Backend received the feedback, but email provider credentials are not yet configured on the server
        setConfigMissingNotice(
          data.message ||
            'Email delivery service is currently being configured by the site administrator.'
        );
        if (data.fallbackMailto) {
          setFallbackMailto(data.fallbackMailto);
        }
      } else {
        setErrorMessage(data.message || 'Unable to submit your feedback at this time. Please try again.');
        if (data.fallbackMailto) {
          setFallbackMailto(data.fallbackMailto);
        }
      }
    } catch (err: unknown) {
      const errText = err instanceof Error ? err.message : 'Network connection issue';
      setErrorMessage(`Failed to reach the server: ${errText}. Please send your message directly via email.`);
      setFallbackMailto({
        to: 'nebnotes1@gmail.com',
        subject: `[NEB Notes - ${feedbackType}] ${cleanSubject}`,
        body: cleanMessage,
      });
    } finally {
      setIsSubmitting(false);
      setTurnstileToken('');
      setTurnstileResetKey((key) => key + 1);
    }
  };

  const handleResetForm = () => {
    setSubmitSuccess(false);
    setSubmittedTicketId(null);
    setErrorMessage(null);
    setConfigMissingNotice(null);
    setFallbackMailto(null);
    setSubject('');
    setMessage('');
  };

  return (
    <div className="min-w-0 pb-20">
      {/* Top Banner / Breadcrumb */}
      <div className="bg-white border-b border-[#E5E5EA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb items={[{ label: 'Contact' }]} />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Community & Editorial Support</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D1D1F] tracking-tight">
            Contact NEB Notes Nepal
          </h1>
          <p className="text-base sm:text-lg text-[#6E6E73] mt-3 leading-relaxed">
            Have a question, found an issue, or would like to contribute learning material? Contact the NEB Notes Nepal team through the official channels below.
          </p>
        </div>

        <section
          id="contribute-notes"
          aria-labelledby="contribute-notes-heading"
          className="mb-10 scroll-mt-24"
        >
          <div className="rounded-3xl border border-[#DCE5DC] bg-[#F7FAF6] p-6 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">Community Contributions</p>
                <h2 id="contribute-notes-heading" className="mt-2 text-2xl font-bold tracking-tight text-[#1D1D1F]">Contribute Notes</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#555]">
                  Have original or properly authorised notes, worked examples, solved numericals, questions or other useful learning resources? Send them to our team by email, or contact us through our official social accounts to arrange a submission.
                </p>
              </div>
              <a
                href="mailto:nebnotes1@gmail.com?subject=NEB%20Notes%20Nepal%20-%20Notes%20Contribution"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#2E7D32] px-5 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#256A2A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Your Contribution</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#DCE5DC] pt-5 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#1D1D1F]">What to include</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555]">
                  Include the grade or university level, stream, subject, chapter or topic, the creator’s name, and links or references for any material used. Tell us whether the work is yours or whether you have the rights holder’s permission. Also tell us how you would like your public credit to appear: your name, a preferred display name, or anonymous. Do not include passwords, student ID numbers, home addresses or other sensitive personal information.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1D1D1F]">Review before publication</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555]">
                  Our team checks accuracy, originality, sources and permission before deciding whether to publish. We prepare accepted material for the site and may improve its formatting, layout and clarity while preserving its meaning. Nothing is published automatically, and sending material does not guarantee publication or transfer copyright ownership. We confirm publication permission and the agreed contributor credit before publishing.
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#555]">
              Contributor credit reflects the actual role: a verified creator may be named as <strong>Prepared by [Name]</strong>; someone who only forwards or submits material may be named as <strong>Submitted by [Name]</strong>. We show a name only with the contributor’s consent and can use a preferred name or anonymous community credit.
            </p>
            <div className="mt-5 flex flex-col gap-2 border-t border-[#DCE5DC] pt-4 text-xs sm:flex-row sm:items-center sm:justify-between">
              <p className="leading-relaxed text-[#62626A]">Prefer social media? Contact us through an official account and arrange to send the material privately. Do not post personal contact details publicly.</p>
              <Link href="#official-social-accounts" className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#2E7D32] underline underline-offset-2">
                View official social channels <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Two-Column Grid: Left (Official Channels) | Right (Feedback Form) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: Official Channels, Social Media, Direct Email */}
          <div className="lg:col-span-5 space-y-6">
            {/* Brand Intro Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E5EA] shadow-apple-sm space-y-4">
              <div className="flex items-center space-x-3.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/neb-notes-logo-optimized.webp"
                  alt="NEB Notes Nepal Official Logo"
                  className="w-12 h-12 object-contain rounded-full shadow-sm"
                  width={48}
                  height={48}
                />
                <div>
                  <h3 className="text-base font-bold text-[#1D1D1F]">
                    Official NEB Notes Channels
                  </h3>
                  <p className="text-xs text-[#86868B]">Verified Educational Handles</p>
                </div>
              </div>
              <p className="text-xs sm:text-[13px] text-[#6E6E73] leading-relaxed">
                Connect with the NEB Notes Nepal team for curriculum questions, content corrections, contribution enquiries, partnership inquiries or general support.
              </p>
            </div>

            {/* Official Accounts List */}
            <div id="official-social-accounts" className="scroll-mt-24">
              <div className="flex items-center justify-between mb-3 px-1">
                <h2 className="text-xs font-semibold text-[#86868B] uppercase tracking-wider">
                  Official Social Accounts
                </h2>
                <span className="text-[11px] text-[#0071E3] font-medium">Safe External Links</span>
              </div>
              <SocialLinks variant="contact" />
            </div>

            {/* Quick Email Note */}
            <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] flex items-start space-x-3 text-xs text-[#6E6E73]">
              <Mail className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#1D1D1F]">Prefer direct email?</span>
                <p className="mt-0.5">
                  You can always write to us directly at{' '}
                  <a
                    href="mailto:nebnotes1@gmail.com"
                    className="text-[#0071E3] font-medium hover:underline"
                  >
                    nebnotes1@gmail.com
                  </a>
                  . We strive to review all messages within 24–48 hours during examination periods.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Suggestion & Feedback Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-9 border border-[#E5E5EA] shadow-apple-sm">
              <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-5 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-[#1D1D1F]">
                    Student Feedback & Suggestions
                  </h2>
                  <p className="text-xs text-[#6E6E73] mt-1">
                    Help us improve curriculum accuracy, report typos, or suggest new subject notes.
                  </p>
                </div>
                <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#34C759]/10 text-[#34C759] text-[11px] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Publicly Open</span>
                </div>
              </div>

              {/* SUCCESS STATE */}
              {submitSuccess ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#34C759]/10 text-[#34C759] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1.5 max-w-md mx-auto">
                    <h3 className="text-lg font-bold text-[#1D1D1F]">
                      Thank you for your submission!
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#6E6E73] leading-relaxed">
                      Your report has been saved to the NEB Notes Nepal Support Centre and is visible to staff in Admin → Students → Support. Staff can review the report even when email alerts are unavailable.
                    </p>
                    {submittedTicketId && (
                      <p className="mt-3 text-xs font-semibold text-[#2E7D32]">
                        Ticket reference: <span className="font-mono">{submittedTicketId}</span>
                      </p>
                    )}
                  </div>
                  <div className="pt-3">
                    <button
                      onClick={handleResetForm}
                      className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-[#0071E3] text-white text-xs font-semibold hover:bg-[#0077ED] transition-colors shadow-sm"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Send Another Suggestion</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* FORM INPUTS */
                <form id="contact-form" onSubmit={handleSubmit} className="scroll-mt-24 space-y-5">
                  {/* Honeypot anti-spam field (hidden from humans) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website_url">Do not fill this</label>
                    <input
                      id="website_url"
                      type="text"
                      name="website_url"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {/* Config Missing Diagnostic Notice with Direct Mailto Fallback */}
                  {configMissingNotice && (
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2.5">
                      <div className="flex items-start space-x-2.5">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <span className="font-semibold block">Email Service Configuration</span>
                          <p className="mt-0.5 text-amber-800">{configMissingNotice}</p>
                        </div>
                      </div>
                      {fallbackMailto && (
                        <div className="pt-1 border-t border-amber-200/80">
                          <p className="text-[11px] text-amber-800 mb-2">
                            You can send your pre-filled message directly via your email client in one click:
                          </p>
                          <a
                            href={`mailto:${fallbackMailto.to}?subject=${encodeURIComponent(
                              fallbackMailto.subject
                            )}&body=${encodeURIComponent(fallbackMailto.body)}`}
                            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-amber-600 text-white font-medium hover:bg-amber-700 transition-colors text-xs"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Email nebnotes1@gmail.com directly ↗</span>
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {/* General Error Message */}
                  {errorMessage && (
                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2.5">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <span className="font-semibold block">Submission Error</span>
                        <p className="mt-0.5">{errorMessage}</p>
                        {fallbackMailto && (
                          <div className="mt-2 pt-2 border-t border-rose-200">
                            <a
                              href={`mailto:${fallbackMailto.to}?subject=${encodeURIComponent(
                                fallbackMailto.subject
                              )}&body=${encodeURIComponent(fallbackMailto.body)}`}
                              className="text-[#0071E3] font-medium underline"
                            >
                              Click here to email nebnotes1@gmail.com directly →
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Feedback Type (Dropdown) */}
                  <div>
                    <label
                      htmlFor="feedbackType"
                      className="block text-xs font-semibold text-[#1D1D1F] mb-1.5"
                    >
                      Feedback Category <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="feedbackType"
                      required
                      value={feedbackType}
                      onChange={(e) => setFeedbackType(e.target.value as FeedbackType)}
                      className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition-colors"
                    >
                      {FEEDBACK_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <span className="text-[11px] text-[#86868B] block mt-1">
                      Helps the NEB Notes Nepal team route your message to the right person.
                    </span>
                  </div>

                  {/* Subject Line */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="subject"
                        className="block text-xs font-semibold text-[#1D1D1F]"
                      >
                        Subject <span className="text-rose-500">*</span>
                      </label>
                      <span className="text-[10px] text-[#86868B]">
                        {subject.length}/150
                      </span>
                    </div>
                    <input
                      id="subject"
                      type="text"
                      required
                      maxLength={150}
                      placeholder="e.g. Grade 12 Physics Chapter 4 formula clarification"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition-colors placeholder:text-[#86868B]"
                    />
                  </div>

                  {/* Message / Suggestion Multiline */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold text-[#1D1D1F]"
                      >
                        Message or Suggestion <span className="text-rose-500">*</span>
                      </label>
                      <span className="text-[10px] text-[#86868B]">
                        {message.length}/3000
                      </span>
                    </div>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      maxLength={3000}
                      placeholder="Describe the suggestion, report an incorrect calculation or step, request missing chapter notes, or ask your question in detail..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition-colors placeholder:text-[#86868B] resize-y"
                    />
                  </div>

                  {/* Name (Optional) & Email Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="senderName"
                        className="block text-xs font-semibold text-[#1D1D1F] mb-1.5"
                      >
                        Your Name <span className="text-[11px] font-normal text-[#86868B]">(Optional)</span>
                      </label>
                      <input
                        id="senderName"
                        type="text"
                        maxLength={100}
                        placeholder="e.g. Ramesh Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition-colors placeholder:text-[#86868B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="senderEmail"
                        className="block text-xs font-semibold text-[#1D1D1F] mb-1.5"
                      >
                        Your Email Address{' '}
                        {wantsResponse ? (
                          <span className="text-rose-500">*</span>
                        ) : (
                          <span className="text-[11px] font-normal text-[#86868B]">(For reply)</span>
                        )}
                      </label>
                      <input
                        id="senderEmail"
                        type="email"
                        maxLength={120}
                        required={wantsResponse}
                        placeholder="e.g. student@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition-colors placeholder:text-[#86868B]"
                      />
                    </div>
                  </div>

                  {/* Checkbox: Wants Response */}
                  <label className="flex items-start space-x-2.5 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={wantsResponse}
                      onChange={(e) => setWantsResponse(e.target.checked)}
                      className="mt-0.5 rounded border-[#D2D2D7] text-[#0071E3] focus:ring-[#0071E3]"
                    />
                    <span className="text-xs text-[#6E6E73] select-none leading-snug">
                      I would like an email response to this inquiry from the NEB Notes Nepal team.
                    </span>
                  </label>

                  {/* Submit Button & Security Note */}
                  <TurnstileWidget
                    action="contact"
                    resetKey={turnstileResetKey}
                    onVerify={setTurnstileToken}
                    onError={(message) => setErrorMessage(message)}
                  />
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting || !turnstileToken}
                      aria-busy={isSubmitting}
                      className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#0071E3]/50"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Delivering Suggestion...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Suggestion</span>
                        </>
                      )}
                    </button>
                    <span className="text-[11px] text-[#86868B]">
                      Protected by rate limiting, Turnstile and a honeypot field.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
