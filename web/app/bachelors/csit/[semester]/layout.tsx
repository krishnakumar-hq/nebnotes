import type { Metadata } from 'next';
import { BACHELOR_SEMESTERS } from '../../../../../shared/data/bachelors';
import { publicPageMetadata } from '../../../../lib/seoMetadata';

export async function generateMetadata({ params }: { params: Promise<{ semester: string }> }): Promise<Metadata> {
  const { semester: semesterSlug } = await params;
  const semester = BACHELOR_SEMESTERS.find((item) => item.slug === semesterSlug);
  if (!semester) {
    return { title: 'CSIT semester resources | NEB Notes Nepal', robots: { index: false, follow: false } };
  }
  return publicPageMetadata({
    title: `TU B.Sc. CSIT Semester ${semester.semesterNumber} Courses`,
    description: `Browse the course list and study resources for TU B.Sc. CSIT Semester ${semester.semesterNumber}. Some unit materials require a verified student account.`,
    path: `/bachelors/csit/${semester.slug}`,
  });
}

export default function CsitSemesterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
