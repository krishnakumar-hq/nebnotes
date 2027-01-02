import type { Metadata } from 'next';
import { WebsitePageRenderer } from '../../components/website/WebsitePageRenderer';
import { getPublishedManagedWebsitePage } from '../../lib/managedWebsitePagesServer';
import ContactPageFallback from './ContactPageFallback';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPublishedManagedWebsitePage('contact');
  return {
    title: page ? page.title + ' | NEB Notes Nepal' : 'Contact NEB Notes Nepal',
    description: page?.description || 'Contact NEB Notes Nepal with questions, suggestions and corrections. The verified feedback form remains available below.',
    alternates: { canonical: '/contact' },
  };
}

export default async function ContactPage() {
  const page = await getPublishedManagedWebsitePage('contact');
  return <>
    {page && <main className="neb-page-shell min-h-0 bg-white px-4 py-8 sm:px-6 lg:px-8">
      <WebsitePageRenderer page={page} />
    </main>}
    <ContactPageFallback />
  </>;
}
