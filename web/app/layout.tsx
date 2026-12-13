import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { AuthProvider } from '../lib/authContext';
import { AnalyticsTrackerProvider } from '../components/AnalyticsTrackerProvider';

export const metadata: Metadata = {
  metadataBase: new URL('https://nebnotes.pages.dev'),
  alternates: { canonical: '/' },
  title: 'NEB Notes Nepal | Complete Study Companion for Nepal Curriculum (Grades 6-12)',
  description:
    'Comprehensive study platform for Nepal school curriculum. Chapter-wise notes, step-by-step solved questions, assignment solutions, important questions, and model sets for Grade 6 to 12 Science & Management.',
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
    icon: [{ url: '/neb-notes-logo.png', sizes: '1024x1024', type: 'image/png' }],
    shortcut: '/neb-notes-logo.png',
    apple: [{ url: '/neb-notes-logo.png', sizes: '1024x1024', type: 'image/png' }],
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'NEB Notes Nepal — Learn Clearly. Practice Smartly. Achieve More.',
    description: 'Original chapter notes, step-by-step solved numericals, assignments, and study tools for Grades 6–12.',
    url: 'https://nebnotes.pages.dev',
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
        <AuthProvider>
          <AnalyticsTrackerProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </AnalyticsTrackerProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
