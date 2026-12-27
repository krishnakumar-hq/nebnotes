import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'Contribute Notes',
  description: 'Share original or properly authorised notes, worked examples, solved numericals and other learning resources with NEB Notes Nepal.',
  path: '/contribute-notes',
});

export default function ContributeNotesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
