import type { Metadata } from 'next';
import { ALL_BACHELOR_COURSES, BACHELOR_PROGRAMMES, CURRICULUM_PROFILES, getSemesterByNumberOrSlug, getBachelorCourseBySlugOrCode } from '../../../../../../shared/data/bachelors';
import { publicPageMetadata } from '../../../../../lib/seoMetadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ semester: string; course: string }>;
}): Promise<Metadata> {
  const { semester: semesterSlug, course: courseSlug } = await params;
  const programme = BACHELOR_PROGRAMMES.find((item) => item.id === 'csit');
  const profile = CURRICULUM_PROFILES.find((item) => item.id === programme?.activeCurriculumProfileId);
  if (!profile) {
    return { title: 'CSIT course resources | NEB Notes Nepal', robots: { index: false, follow: false } };
  }

  const semester = getSemesterByNumberOrSlug(profile.id, semesterSlug);
  const course = getBachelorCourseBySlugOrCode(profile.id, courseSlug, semester?.semesterNumber);
  if (!semester || !course) {
    return { title: 'CSIT course resources | NEB Notes Nepal', robots: { index: false, follow: false } };
  }

  const canonicalCourse = ALL_BACHELOR_COURSES.find((item) => item.id === course.id) ?? course;
  return publicPageMetadata({
    title: `${course.courseCode} ${course.title} | TU B.Sc. CSIT`,
    description: course.description,
    path: `/bachelors/csit/semester-${semester.semesterNumber}/${canonicalCourse.slug}`,
  });
}

export default function CsitCourseLayout({ children }: { children: React.ReactNode }) {
  return children;
}
