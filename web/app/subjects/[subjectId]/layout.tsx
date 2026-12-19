import type { Metadata } from 'next';
import { SUBJECTS } from '../../../../shared/data/curriculum';
import { publicPageMetadata } from '../../../lib/seoMetadata';

export function generateStaticParams(): Array<{ subjectId: string }> {
  return SUBJECTS.map((subject) => ({ subjectId: subject.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subjectId: string }>;
}): Promise<Metadata> {
  const { subjectId } = await params;
  const subject = SUBJECTS.find((item) => item.id === subjectId);
  if (!subject) {
    return { title: 'Subject resources | NEB Notes Nepal', robots: { index: false, follow: false } };
  }

  return publicPageMetadata({
    title: `${subject.name} Notes and Resources | Grade ${subject.grade}`,
    description: subject.description,
    path: `/subjects/${encodeURIComponent(subject.id)}`,
  });
}

export default function SubjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
