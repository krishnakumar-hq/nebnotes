import type { Metadata } from 'next';
import { GRADES } from '../../../../shared/data/curriculum';
import { publicPageMetadata } from '../../../lib/seoMetadata';

export function generateMetadata({ params }: { params: { grade: string } }): Metadata {
  const grade = GRADES.find((item) => item.id === params.grade);
  if (!grade) {
    return { title: 'Grade resources | NEB Notes Nepal', robots: { index: false, follow: false } };
  }

  return publicPageMetadata({
    title: `${grade.name} Subjects and Notes`,
    description: `${grade.description}. Browse the subjects and learning resources available for ${grade.name} in Nepal.`,
    path: `/grades/${grade.id}`,
  });
}

export default function GradeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
