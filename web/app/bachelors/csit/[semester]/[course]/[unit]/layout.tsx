import type { Metadata } from 'next';
import {
  BACHELOR_PROGRAMMES,
  CURRICULUM_PROFILES,
  getSemesterByNumberOrSlug,
  getBachelorCourseBySlugOrCode,
} from '../../../../../../../shared/data/bachelors';
import { publicPageMetadata } from '../../../../../../lib/seoMetadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ semester: string; course: string; unit: string }>;
}): Promise<Metadata> {
  const { semester: semesterSlug, course: courseSlug, unit: unitSlug } = await params;
  const programme = BACHELOR_PROGRAMMES.find((item) => item.id === 'csit');
  const profile = CURRICULUM_PROFILES.find((item) => item.id === programme?.activeCurriculumProfileId);
  const semester = profile && getSemesterByNumberOrSlug(profile.id, semesterSlug);
  const course = profile && getBachelorCourseBySlugOrCode(profile.id, courseSlug, semester?.semesterNumber);
  const unit = course?.units.find((item) => item.slug === unitSlug);

  if (!semester || !course || !unit) {
    return { title: 'CSIT unit resources | NEB Notes Nepal', robots: { index: false, follow: false } };
  }

  const canonicalPath = `/bachelors/csit/semester-${semester.semesterNumber}/${course.slug}/${unit.slug}`;
  if (unit.unitNumber > 1) {
    return {
      title: `${course.courseCode} Unit ${unit.unitNumber} | TU B.Sc. CSIT | NEB Notes Nepal`,
      robots: { index: false, follow: false, noarchive: true },
    };
  }

  return publicPageMetadata({
    title: `${unit.title} | ${course.courseCode} TU B.Sc. CSIT`,
    description: `Review the public Unit 1 course outline for ${course.courseCode}: ${unit.title}, in TU B.Sc. CSIT Semester ${semester.semesterNumber}.`,
    path: canonicalPath,
  });
}

export default function CsitUnitLayout({ children }: { children: React.ReactNode }) {
  return children;
}
