import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  BACHELOR_PROGRAMMES,
  CURRICULUM_PROFILES,
  BACHELOR_SEMESTERS,
  getSemestersForProfile,
  getSemesterByNumberOrSlug,
} from '../../../../../shared/data/bachelors';
import { CsitSemesterDashboardClientOnly } from '../../../../components/bachelors/CsitSemesterDashboardClientOnly';

export const dynamicParams = false;

export function generateStaticParams() {
  return BACHELOR_SEMESTERS.map((s) => ({ semester: s.slug }));
}

export default async function CsitSemesterPage({
  params,
}: {
  params: Promise<{ semester: string }>;
}) {
  const { semester: semesterSlug = 'semester-1' } = await params;

  const programme = BACHELOR_PROGRAMMES.find((p) => p.id === 'csit')!;
  const profileData = CURRICULUM_PROFILES.find(
    (cp) => cp.id === programme.activeCurriculumProfileId
  )!;
  const semesters = getSemestersForProfile(profileData.id);
  const semesterObj = getSemesterByNumberOrSlug(profileData.id, semesterSlug);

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
    <CsitSemesterDashboardClientOnly
      programme={programme}
      profileData={profileData}
      semesters={semesters}
      initialSemesterNumber={semesterObj.semesterNumber}
      isSemesterRoute={true}
    />
  );
}
