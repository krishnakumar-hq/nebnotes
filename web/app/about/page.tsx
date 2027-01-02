import type { Metadata } from 'next';
import { WebsitePageRenderer } from '../../components/website/WebsitePageRenderer';
import { getPublishedManagedWebsitePage } from '../../lib/managedWebsitePagesServer';
import FallbackPage from './AboutPageFallback';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPublishedManagedWebsitePage('about');
  if (!page) return {
    title: 'About NEB Notes Nepal',
    description: 'Learn about the NEB Notes Nepal educational platform, its curriculum scope and learning principles.',
    alternates: { canonical: '/about' },
  };
  return {
    title: page.title + ' | NEB Notes Nepal',
    description: page.description || undefined,
    alternates: { canonical: '/about' },
  };
}

export default async function ManagedInformationalPage() {
  const page = await getPublishedManagedWebsitePage('about');
  if (!page) return <FallbackPage />;
  return <main className="neb-page-shell min-h-[60vh] bg-white px-4 py-10 sm:px-6 lg:px-8">
    <WebsitePageRenderer page={page} />
  </main>;
}
