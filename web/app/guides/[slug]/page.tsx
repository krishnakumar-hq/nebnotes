import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2 } from 'lucide-react';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { EDUCATIONAL_GUIDES, getGuideBySlug } from '../../../../shared/data/guides';

export function generateStaticParams() {
  return EDUCATIONAL_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: 'Guide Not Found | NEB Notes Nepal' };
  }
  const url = `https://nebnotes.pages.dev/guides/${guide.slug}`;
  return {
    title: `${guide.shortTitle} | NEB Notes Nepal`,
    description: guide.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: guide.questionTitle,
      description: guide.metaDescription,
      url,
      type: 'article',
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.questionTitle,
      description: guide.metaDescription,
    },
  };
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const canonicalUrl = `https://nebnotes.pages.dev/guides/${guide.slug}`;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nebnotes.pages.dev/' },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://nebnotes.pages.dev/guides' },
        { '@type': 'ListItem', position: 3, name: guide.shortTitle, item: canonicalUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.questionTitle,
      description: guide.metaDescription,
      datePublished: guide.publishedAt,
      dateModified: guide.updatedAt,
      author: { '@type': 'Organization', name: 'NEB Notes Nepal' },
      publisher: {
        '@type': 'Organization',
        name: 'NEB Notes Nepal',
        logo: { '@type': 'ImageObject', url: 'https://nebnotes.pages.dev/neb-notes-logo-optimized.webp' },
      },
      mainEntityOfPage: canonicalUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="bg-white min-h-screen py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas).replace(/</g, '\\u003c') }}
      />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumb
          items={[
            { label: 'Student Guides', href: '/guides' },
            { label: guide.shortTitle },
          ]}
        />

        <header className="space-y-4 border-b border-[#E5E5EA] pb-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E6E73]">
            <span className="rounded-full bg-[#2E7D32]/10 px-3 py-1 font-semibold text-[#2E7D32]">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              Published <time dateTime={guide.publishedAt}>{guide.publishedAt}</time>
            </span>
            <span>•</span>
            <span>
              Updated <time dateTime={guide.updatedAt}>{guide.updatedAt}</time>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] leading-tight">
            {guide.questionTitle}
          </h1>
        </header>

        {/* Direct Answer Callout */}
        <section aria-label="Quick answer" className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-5 sm:p-6 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Direct Answer</span>
          </div>
          <p className="text-sm sm:text-base text-[#1D1D1F] leading-relaxed font-medium">
            {guide.directAnswer}
          </p>
        </section>

        {/* Detailed Sections */}
        <div className="space-y-7">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">{section.heading}</h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base text-[#424245] leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Short FAQ */}
        <section aria-label="Frequently asked questions" className="rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7]/60 p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#1D1D1F]">Frequently Asked Questions</h2>
          <dl className="space-y-4">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="space-y-1">
                <dt className="text-sm font-bold text-[#1D1D1F]">{faq.question}</dt>
                <dd className="text-sm text-[#424245] leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Related Links */}
        <section aria-label="Related platform pages" className="border-t border-[#E5E5EA] pt-6 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#6E6E73]">Explore Next</h2>
          <div className="flex flex-wrap gap-2.5">
            {guide.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-white hover:bg-[#F5F5F7] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1D1D1F] transition-colors"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#2E7D32]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <div className="pt-2">
          <Link href="/guides" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] hover:underline">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all student guides</span>
          </Link>
        </div>
      </article>
    </div>
  );
}
