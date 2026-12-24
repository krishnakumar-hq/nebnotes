'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { BachelorProgramme, CurriculumProfile, BachelorSemester } from '../../../shared/types/bachelors';

interface Props {
  programme: BachelorProgramme;
  profileData: CurriculumProfile;
  semesters: BachelorSemester[];
  initialSemesterNumber?: number;
  isSemesterRoute?: boolean;
}

const CsitSemesterDashboard = dynamic(
  () => import('./CsitSemesterDashboard').then((module) => module.CsitSemesterDashboard),
  {
    ssr: false,
    loading: () => (
      <div role="status" className="min-h-[40vh] flex items-center justify-center text-sm text-[#6E6E73]">
        Preparing B.Sc. CSIT dashboard…
      </div>
    ),
  }
);

export function CsitSemesterDashboardClientOnly(props: Props) {
  return <CsitSemesterDashboard {...props} />;
}
