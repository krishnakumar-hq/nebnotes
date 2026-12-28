import type { Metadata } from 'next';
import LoginClientOnly from './LoginClientOnly';

export const metadata: Metadata = {
  title: 'Student Sign In | NEB Notes Nepal',
  description: 'Sign in to access your NEB Notes Nepal student account and learning resources.',
  alternates: { canonical: '/auth/login' },
  robots: { index: false, follow: true },
};

export default function LoginClientPage() {
  return <LoginClientOnly />;
}
