import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { AuthProvider } from '../lib/authContext';

export const metadata: Metadata = {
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
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'NEB Notes Nepal — Learn Clearly. Practice Smartly. Achieve More.',
    description: 'Original chapter notes, step-by-step solved numericals, assignments, and study tools for Grades 6–12.',
    url: 'https://nebnotesnepal.org',
    siteName: 'NEB Notes Nepal',
    locale: 'en_US',
    type: 'website',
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
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
