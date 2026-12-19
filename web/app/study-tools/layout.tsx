import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'Study and Active Recall Tools',
  description: 'Use available flashcards, practice quizzes, formula sheets and chapter checklists to support curriculum study.',
  path: '/study-tools',
});

export default function StudyToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
