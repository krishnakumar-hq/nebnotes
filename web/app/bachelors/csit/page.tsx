'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { bachelorStore } from '../../../lib/bachelorStore';
import { CsitSemesterDashboardClientOnly } from '../../../components/bachelors/CsitSemesterDashboardClientOnly';
import { SkeletonCsitDashboard } from '../../../components/ui/states';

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
        <SkeletonCsitDashboard label="Loading B.Sc. CSIT programme dashboard" />
      }
    >
      <CsitProgrammeContent />
    </Suspense>
  );
}
