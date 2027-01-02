import type { Metadata } from 'next';
import { WebsitePageRenderer } from '../../components/website/WebsitePageRenderer';
import { getPublishedManagedWebsitePage } from '../../lib/managedWebsitePagesServer';
import FallbackPage from './PrivacyPageFallback';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPublishedManagedWebsitePage('privacy');
  if (!page) return {
    title: 'Privacy Policy | NEB Notes Nepal',
    description: 'How NEB Notes Nepal handles account, student profile, learning, contact and technical data.',
    alternates: { canonical: '/privacy' },
  };
  return {
    title: page.title + ' | NEB Notes Nepal',
    description: page.description || undefined,
    alternates: { canonical: '/privacy' },
  };
}

export default async function ManagedInformationalPage() {
  const page = await getPublishedManagedWebsitePage('privacy');
  if (!page) return <FallbackPage />;
  return <main className="neb-page-shell min-h-[60vh] bg-white px-4 py-10 sm:px-6 lg:px-8">
    <WebsitePageRenderer page={page} />
  </main>;
}
