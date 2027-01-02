import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { WebsitePageRenderer } from '../../../components/website/WebsitePageRenderer';
import { getPublishedManagedWebsitePage } from '../../../lib/managedWebsitePagesServer';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

const PUBLIC_ROUTE_ALIASES: Record<string, string> = {
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
  cookies: '/cookies',
  'contribute-notes': '/contribute-notes',
  faq: '/faq',
  help: '/help',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPublishedManagedWebsitePage(slug);
  if (!page) return { title: 'Page not found | NEB Notes Nepal', robots: { index: false, follow: false } };
  return {
    title: page.title + ' | NEB Notes Nepal',
    description: page.description || undefined,
    alternates: { canonical: PUBLIC_ROUTE_ALIASES[page.slug] || '/pages/' + page.slug },
    robots: { index: true, follow: true },
  };
}

export default async function ManagedPublicPage({ params }: Props) {
  const { slug } = await params;
  const page = await getPublishedManagedWebsitePage(slug);
  if (!page) notFound();
  const alias = PUBLIC_ROUTE_ALIASES[page.slug];
  if (alias) permanentRedirect(alias);
  return <main className="neb-page-shell min-h-[60vh] bg-white px-4 py-10 sm:px-6 lg:px-8">
    <WebsitePageRenderer page={page} />
  </main>;
}
