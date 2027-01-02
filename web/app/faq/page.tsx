import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WebsitePageRenderer } from '../../components/website/WebsitePageRenderer';
import { getPublishedManagedWebsitePage } from '../../lib/managedWebsitePagesServer';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPublishedManagedWebsitePage('faq');
  return page ? { title: page.title + ' | NEB Notes Nepal', description: page.description || undefined, alternates: { canonical: '/faq' } } : { title: 'Frequently Asked Questions | NEB Notes Nepal', robots: { index: false, follow: false } };
}

export default async function FrequentlyAskedQuestionsPage() {
  const page = await getPublishedManagedWebsitePage('faq');
  if (!page) notFound();
  return <main className="neb-page-shell min-h-[60vh] bg-white px-4 py-10 sm:px-6 lg:px-8"><WebsitePageRenderer page={page} /></main>;
}
