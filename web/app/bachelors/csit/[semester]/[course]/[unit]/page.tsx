import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  BACHELOR_PROGRAMMES,
  CURRICULUM_PROFILES,
  ALL_BACHELOR_COURSES,
  getSemesterByNumberOrSlug,
  getCoursesForSemester,
  getBachelorCourseBySlugOrCode,
} from '../../../../../../../shared/data/bachelors';
import { CsitCourseDetailClientOnly } from '../../../../../../components/bachelors/CsitCourseDetailClientOnly';

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { semester: string; course: string; unit: string }[] = [];
  ALL_BACHELOR_COURSES.forEach((c) => {
    const sem = `semester-${c.semesterNumber}`;
    c.units.forEach((u) => {
      params.push({ semester: sem, course: c.slug, unit: u.slug });
    });
  });
  return params;
}

export default async function CsitCourseUnitPage({
  params,
}: {
  params: Promise<{ semester: string; course: string; unit: string }>;
}) {
  const {
    semester: semesterSlug = 'semester-1',
    course: courseSlug = '',
    unit: unitSlug = '',
  } = await params;

  const programme = BACHELOR_PROGRAMMES.find((p) => p.id === 'csit')!;
  const profileData = CURRICULUM_PROFILES.find(
    (cp) => cp.id === programme.activeCurriculumProfileId
  )!;
  const semesterObj = getSemesterByNumberOrSlug(profileData.id, semesterSlug);
  const course = getBachelorCourseBySlugOrCode(
    profileData.id,
    courseSlug,
    semesterObj?.semesterNumber
  );

  if (!semesterObj || !course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#1D1D1F]">Unit Not Found</h1>
        <p className="text-sm text-[#6E6E73]">
          The requested course unit could not be found.
        </p>
        <Link
          href="/bachelors/csit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2E7D32] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to B.Sc. CSIT</span>
        </Link>
      </div>
    );
  }

  const semesterCourses = getCoursesForSemester(
    profileData.id,
    semesterObj.semesterNumber
  );

  return (
    <div className="academic-reading">
      <CsitCourseDetailViewClientOnly
        course={course}
        profileData={profileData}
        semesterCourses={semesterCourses}
        focusedUnitSlug={unitSlug}
      />
    </div>
  );
}
