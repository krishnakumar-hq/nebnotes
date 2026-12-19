import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'Step-by-Step Question Solver',
  description: 'Use the question-solving tool for school curriculum problems. Review generated working carefully against course materials and teacher guidance.',
  path: '/ai-solver',
});

export default function AiSolverLayout({ children }: { children: React.ReactNode }) {
  return children;
}
