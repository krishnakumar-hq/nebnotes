'use client';

export const runtime = 'edge';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { bachelorStore } from '../../../../../lib/bachelorStore';
import { CsitCourseDetailView } from '../../../../../components/bachelors/CsitCourseDetailView';

export default function CsitCoursePage() {
  const params = useParams();
  const semesterSlug = String(params?.semester || 'semester-1');
  const courseSlug = String(params?.course || '');

  const programme = bachelorStore.getProgrammeById('csit')!;
  const profileData = bachelorStore.getProfileById(programme.activeCurriculumProfileId)!;
  const semesterObj = bachelorStore.getSemester(semesterSlug, profileData.id);
  const course = bachelorStore.getCourseBySlugOrCode(
    courseSlug,
    semesterObj?.semesterNumber,
    profileData.id
  );

  if (!semesterObj || !course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#1D1D1F]">Course Not Found</h1>
        <p className="text-sm text-[#6E6E73]">
          The requested CSIT course could not be matched in this semester.
        </p>
        <Link
          href={semesterObj ? `/bachelors/csit/semester-${semesterObj.semesterNumber}` : '/bachelors/csit'}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2E7D32] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Semester Catalogue</span>
        </Link>
      </div>
    );
  }

  const semesterCourses = bachelorStore.getCoursesForSemester(
    semesterObj.semesterNumber,
    profileData.id
  );

  return (
    <CsitCourseDetailView
      course={course}
      profileData={profileData}
      semesterCourses={semesterCourses}
    />
  );
}
