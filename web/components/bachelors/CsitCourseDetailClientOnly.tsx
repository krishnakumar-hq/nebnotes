'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { BachelorCourse, BachelorCourseResource, CurriculumProfile } from '../../../shared/types/bachelors';

interface Props {
  course: BachelorCourse;
  profileData: CurriculumProfile;
  semesterCourses: BachelorCourse[];
  focusedUnitSlug?: string;
  previewResource?: BachelorCourseResource;
}

const CsitCourseDetail = dynamic(
  () => import('./CsitCourseDetailView').then((module) => module.CsitCourseDetailView),
  {
    ssr: false,
    loading: () => (
      <div role="status" className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-[#6E6E73]">
        Preparing course materials…
      </div>
    ),
  }
);

export function CsitCourseDetailClientOnly(props: Props) {
  return <CsitCourseDetail {...props} />;
}
