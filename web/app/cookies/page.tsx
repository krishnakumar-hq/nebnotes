import type { Metadata } from 'next';
import { WebsitePageRenderer } from '../../components/website/WebsitePageRenderer';
import { getPublishedManagedWebsitePage } from '../../lib/managedWebsitePagesServer';
import FallbackPage from './CookiesPageFallback';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPublishedManagedWebsitePage('cookies');
  if (!page) return {
    title: 'Cookie and Browser Storage Policy | NEB Notes Nepal',
    description: 'How NEB Notes Nepal uses necessary browser storage and optional analytics.',
    alternates: { canonical: '/cookies' },
  };
  return {
    title: page.title + ' | NEB Notes Nepal',
    description: page.description || undefined,
    alternates: { canonical: '/cookies' },
  };
}

export default async function ManagedInformationalPage() {
  const page = await getPublishedManagedWebsitePage('cookies');
  if (!page) return <FallbackPage />;
  return <main className="neb-page-shell min-h-[60vh] bg-white px-4 py-10 sm:px-6 lg:px-8">
    <WebsitePageRenderer page={page} />
  </main>;
}
