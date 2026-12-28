import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ArrowRight, HelpCircle } from 'lucide-react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { EDUCATIONAL_GUIDES } from '../../../shared/data/guides';

export const metadata: Metadata = {
  title: 'Student Guides & Help | NEB Notes Nepal',
  description:
    'Step-by-step guides for finding NEB Grades 6–12 notes, preparing for board exams, navigating TU B.Sc. CSIT semesters, and using the Student Dashboard.',
  alternates: { canonical: 'https://nebnotes.pages.dev/guides' },
  openGraph: {
    title: 'Student Guides & Help | NEB Notes Nepal',
    description:
      'Clear answers and step-by-step help for NEB Grades 6–12 and TU B.Sc. CSIT students on NEB Notes Nepal.',
    url: 'https://nebnotes.pages.dev/guides',
    type: 'website',
  },
};

export default function GuidesIndexPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nebnotes.pages.dev/' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://nebnotes.pages.dev/guides' },
    ],
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <div className="neb-page-shell neb-page-shell--reading min-h-screen space-y-10">
        <Breadcrumb items={[{ label: 'Student Guides & Help' }]} />

        <header className="neb-page-header space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2E7D32]/10 px-3 py-1 text-xs font-semibold text-[#2E7D32]">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Platform Help &amp; Study Guides</span>
          </div>
          <h1 className="neb-page-title">
            Student Guides &amp; Help
          </h1>
          <p className="neb-page-description">
            Practical answers to common questions about browsing NEB Grades 6–12 resources, preparing for board exams, accessing TU B.Sc. CSIT courses, and using your Student Dashboard.
          </p>
        </header>

        <section aria-label="Educational guides" className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDUCATIONAL_GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="neb-card rounded-[var(--card-radius)] p-6 hover:border-[var(--color-primary)] transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 font-semibold text-[#1D1D1F]">
                    {guide.category}
                  </span>
                  <time dateTime={guide.updatedAt} className="text-[#6E6E73]">
                    Updated {guide.updatedAt}
                  </time>
                </div>
                <h2 className="text-lg font-bold text-[#1D1D1F] leading-snug">
                  <Link href={`/guides/${guide.slug}`} className="hover:text-[#2E7D32] transition-colors">
                    {guide.questionTitle}
                  </Link>
                </h2>
                <p className="text-sm text-[#6E6E73] leading-relaxed line-clamp-3">
                  {guide.directAnswer}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E5E5EA]">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E7D32] hover:underline"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Read guide</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
