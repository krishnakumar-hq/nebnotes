import type { Metadata } from 'next';
import { Noto_Sans_Devanagari, Noto_Serif_Devanagari } from 'next/font/google';
import './globals.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { AuthProvider } from '../lib/authContext';

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans-devanagari',
  display: 'swap',
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-serif-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nebnotes.pages.dev'),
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
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
      { url: '/logo.png', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/icon.png',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'NEB Notes Nepal — Learn Clearly. Practice Smartly. Achieve More.',
    description: 'Original chapter notes, step-by-step solved numericals, assignments, and study tools for Grades 6–12.',
    url: 'https://nebnotes.pages.dev',
    siteName: 'NEB Notes Nepal',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 1024,
        height: 1024,
        alt: 'NEB Notes Nepal Official Logo',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${notoSansDevanagari.variable} ${notoSerifDevanagari.variable}`}>
      <body className="bg-cream-50 text-nepal-navy">
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
