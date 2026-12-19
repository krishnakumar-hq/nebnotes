import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'Contact NEB Notes Nepal',
  description: 'Contact NEB Notes Nepal with questions, corrections or feedback through the available support channels.',
  path: '/contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
