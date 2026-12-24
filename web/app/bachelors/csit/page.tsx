'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { bachelorStore } from '../../../lib/bachelorStore';
import { CsitSemesterDashboardClientOnly } from '../../../components/bachelors/CsitSemesterDashboardClientOnly';

function CsitProgrammeContent() {
  const searchParams = useSearchParams();
  const semParam = searchParams.get('sem');
  const parsedSem = semParam ? Number(semParam) : undefined;
  const validSem =
    parsedSem && !Number.isNaN(parsedSem) && parsedSem >= 1 && parsedSem <= 8
      ? parsedSem
      : undefined;

  const programme = bachelorStore.getProgrammeById('csit')!;
  const profileData = bachelorStore.getProfileById(programme.activeCurriculumProfileId)!;
  const semesters = bachelorStore.getSemesters(profileData.id);

  return (
    <CsitSemesterDashboardClientOnly
      programme={programme}
      profileData={profileData}
      semesters={semesters}
      initialSemesterNumber={validSem}
      isSemesterRoute={false}
    />
  );
}

export default function CsitProgrammePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FCFCFE] flex items-center justify-center text-sm text-[#6E6E73]">
          Loading B.Sc. CSIT programme dashboard...
        </div>
      }
    >
      <CsitProgrammeContent />
    </Suspense>
  );
}
