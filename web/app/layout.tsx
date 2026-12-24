import type { Metadata } from 'next';
import './globals.css';
import { PublicSiteChrome } from '../components/PublicSiteChrome';
import { AuthProvider } from '../lib/authContext';
import { AnalyticsTrackerProvider } from '../components/AnalyticsTrackerProvider';
import { CookieConsent } from '../components/CookieConsent';
import { OfflineIndicator } from '../components/ui/states';
import { ToastProvider } from '../components/ui/motion/ToastProvider';
import { NavigationScrollManager } from '../components/NavigationScrollManager';

export const metadata: Metadata = {
  metadataBase: new URL('https://nebnotes.pages.dev'),
  title: 'NEB Notes Nepal | Grades 6–12 & TU B.Sc. CSIT',
  description:
    "Study notes, solved questions and practice resources for Nepal's Grades 6–12 curriculum and TU B.Sc. CSIT. Learn clearly and prepare with confidence.",
  keywords: [
    'NEB Notes Nepal',
    'Nepal Grade 6 to 12 notes',
    'Grade 10 SEE preparation Nepal',
    'Grade 11 Science notes Nepal',
    'Grade 12 Science and Management notes',
    'National Examinations Board curriculum',
    'Curriculum Development Centre Nepal',
    'TU B.Sc. CSIT notes Nepal',
    'NEB glossary and abbreviations',
    'school subject definitions and full forms'
  ],
  authors: [{ name: 'NEB Notes Nepal Editorial Committee' }],
  verification: {
    google: 'yxNFtgCrawLBw9keLv6ge5MG6ORCW6rJJq_0CwSDiRw',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32', type: 'image/x-icon' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'NEB Notes Nepal — Learn Clearly. Practice Smartly. Achieve More.',
    description: 'School curriculum resources for Grades 6–12 and course-wise learning materials for TU B.Sc. CSIT.',
    siteName: 'NEB Notes Nepal',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-nebnotes.png',
        width: 1200,
        height: 630,
        alt: 'NEB Notes Nepal — study resources for Nepal curriculum',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEB Notes Nepal',
    description: 'Study resources for Nepal curriculum.',
    images: ['/og-nebnotes.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-cream-50 text-nepal-navy">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('nebnotes-theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t;}}catch(e){}})();`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { '@context': 'https://schema.org', '@type': 'Organization', name: 'NEB Notes Nepal', url: 'https://nebnotes.pages.dev', logo: 'https://nebnotes.pages.dev/neb-notes-logo.png' },
          { '@context': 'https://schema.org', '@type': 'WebSite', name: 'NEB Notes Nepal', url: 'https://nebnotes.pages.dev', description: 'School and TU B.Sc. CSIT learning resources.' },
        ]).replace(/</g, '\\u003c') }} />
        <AuthProvider>
          <ToastProvider>
            <AnalyticsTrackerProvider>
            <NavigationScrollManager />
            <OfflineIndicator />
            <PublicSiteChrome>{children}</PublicSiteChrome>
            <CookieConsent />
            </AnalyticsTrackerProvider>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
