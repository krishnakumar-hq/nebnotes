import type { Metadata } from 'next';
import { WebsitePageRenderer } from '../../components/website/WebsitePageRenderer';
import { getPublishedManagedWebsitePage } from '../../lib/managedWebsitePagesServer';
import FallbackPage from './ContributeNotesPageFallback';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPublishedManagedWebsitePage('contribute-notes');
  if (!page) return {
    title: 'Contribute Notes | NEB Notes Nepal',
    description: 'Guidance for submitting educational notes and learning resources to NEB Notes Nepal.',
    alternates: { canonical: '/contribute-notes' },
  };
  return {
    title: page.title + ' | NEB Notes Nepal',
    description: page.description || undefined,
    alternates: { canonical: '/contribute-notes' },
  };
}

export default async function ManagedInformationalPage() {
  const page = await getPublishedManagedWebsitePage('contribute-notes');
  if (!page) return <FallbackPage />;
  return <main className="neb-page-shell min-h-[60vh] bg-white px-4 py-10 sm:px-6 lg:px-8">
    <WebsitePageRenderer page={page} />
  </main>;
}
