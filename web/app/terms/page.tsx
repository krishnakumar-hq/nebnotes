import type { Metadata } from 'next';
import { WebsitePageRenderer } from '../../components/website/WebsitePageRenderer';
import { getPublishedManagedWebsitePage } from '../../lib/managedWebsitePagesServer';
import FallbackPage from './TermsPageFallback';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPublishedManagedWebsitePage('terms');
  if (!page) return {
    title: 'Terms and Conditions | NEB Notes Nepal',
    description: 'Terms for using NEB Notes Nepal school and TU B.Sc. CSIT learning resources.',
    alternates: { canonical: '/terms' },
  };
  return {
    title: page.title + ' | NEB Notes Nepal',
    description: page.description || undefined,
    alternates: { canonical: '/terms' },
  };
}

export default async function ManagedInformationalPage() {
  const page = await getPublishedManagedWebsitePage('terms');
  if (!page) return <FallbackPage />;
  return <main className="neb-page-shell min-h-[60vh] bg-white px-4 py-10 sm:px-6 lg:px-8">
    <WebsitePageRenderer page={page} />
  </main>;
}
