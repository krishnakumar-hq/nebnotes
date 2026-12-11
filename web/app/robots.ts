import { MetadataRoute } from 'next';

export const runtime = 'edge';

export default function robots(): MetadataRoute.Robots {
  // Keep the sitemap pointer stable on both production and preview deployments.
  const baseUrl = 'https://nebnotes.pages.dev';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/developer', '/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
