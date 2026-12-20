import type { Metadata } from 'next';
import { GRADES } from '../../../../shared/data/curriculum';
import { publicPageMetadata } from '../../../lib/seoMetadata';

export async function generateMetadata({ params }: { params: Promise<{ grade: string }> }): Promise<Metadata> {
  const { grade: gradeId } = await params;
  const grade = GRADES.find((item) => item.id === gradeId);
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
