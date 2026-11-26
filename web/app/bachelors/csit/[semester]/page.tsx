'use client';

export const runtime = 'edge';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { bachelorStore } from '../../../../lib/bachelorStore';
import { CsitSemesterDashboard } from '../../../../components/bachelors/CsitSemesterDashboard';

export default function CsitSemesterPage() {
  const params = useParams();
  const semesterSlug = String(params?.semester || 'semester-1');

  const programme = bachelorStore.getProgrammeById('csit')!;
  const profileData = bachelorStore.getProfileById(programme.activeCurriculumProfileId)!;
  const semesters = bachelorStore.getSemesters(profileData.id);
  const semesterObj = bachelorStore.getSemester(semesterSlug, profileData.id);

  if (!semesterObj) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#1D1D1F]">Semester Not Found</h1>
        <p className="text-sm text-[#6E6E73]">
          Please select one of the eight semesters (Semester 1 through Semester 8) in the B.Sc. CSIT curriculum.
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

  return (
    <CsitSemesterDashboard
      programme={programme}
      profileData={profileData}
      semesters={semesters}
      initialSemesterNumber={semesterObj.semesterNumber}
      isSemesterRoute={true}
    />
  );
}
