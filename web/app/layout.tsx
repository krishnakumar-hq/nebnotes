import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { AuthProvider } from '../lib/authContext';
import { AnalyticsTrackerProvider } from '../components/AnalyticsTrackerProvider';
import { CookieConsent } from '../components/CookieConsent';
import { OfflineIndicator } from '../components/ui/states';

export const metadata: Metadata = {
  metadataBase: new URL('https://nebnotes.pages.dev'),
  title: 'NEB Notes Nepal | School (Grades 6–12) and TU B.Sc. CSIT Learning',
  description:
    'Learning resources for Nepal school curriculum Grades 6–12 and the TU B.Sc. CSIT programme, including notes, course resources, solved questions, practice and study tools.',
  keywords: [
    'NEB Notes',
    'Class 12 Notes Nepal',
    'Class 11 Science Notes',
    'SEE Class 10 Science Math',
    'Grade 12 Management Accountancy',
    'NEB Model Questions 2080 2081',
    'Nepal CDC Curriculum',
    'AI Physics Solver Nepal'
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
    <html lang="en">
      <body className="bg-cream-50 text-nepal-navy">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { '@context': 'https://schema.org', '@type': 'Organization', name: 'NEB Notes Nepal', url: 'https://nebnotes.pages.dev', logo: 'https://nebnotes.pages.dev/neb-notes-logo.png' },
          { '@context': 'https://schema.org', '@type': 'WebSite', name: 'NEB Notes Nepal', url: 'https://nebnotes.pages.dev', description: 'School and TU B.Sc. CSIT learning resources.' },
        ]).replace(/</g, '\\u003c') }} />
        <AuthProvider>
          <AnalyticsTrackerProvider>
            <Navbar />
            <OfflineIndicator />
            <main className="flex-1">{children}</main>
            <Footer />
            <CookieConsent />
          </AnalyticsTrackerProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
