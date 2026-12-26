import type { Metadata } from 'next';

export const SITE_NAME = 'NEB Notes Nepal';
export const SITE_ALTERNATE_NAME = 'NEB Notes';
export const SITE_ORIGIN = 'https://nebnotes.pages.dev';
export const SITE_URL = `${SITE_ORIGIN}/`;
export const SITE_DESCRIPTION = "Study notes, solved questions and practice resources for Nepal's Grades 6–12 curriculum and TU B.Sc. CSIT. Learn clearly and prepare with confidence.";

export const HOME_METADATA: Metadata = {
  title: `${SITE_NAME} | Grades 6–12 & TU B.Sc. CSIT`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE_NAME} | Grades 6–12 & TU B.Sc. CSIT`,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    type: 'website',
    url: SITE_URL,
    images: [
      {
        url: '/og-nebnotes.png',
        width: 1200,
        height: 630,
        alt: 'NEB Notes Nepal learning resources',
      },
    ],
  },
};

// Google uses WebSite structured data on the homepage as its strongest
// site-name preference signal. Keep the chosen brand and alias consistent
// with the homepage title and Open Graph siteName.
export const SITE_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}neb-notes-logo.png`,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: { '@id': `${SITE_URL}#organization` },
    },
  ],
} as const;
