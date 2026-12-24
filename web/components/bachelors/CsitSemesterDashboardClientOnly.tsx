'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { BachelorProgramme, CurriculumProfile, BachelorSemester } from '../../../shared/types/bachelors';
import { SkeletonCsitDashboard } from '../ui/states';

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
      <SkeletonCsitDashboard label="Preparing B.Sc. CSIT dashboard" />
    ),
  }
);

export function CsitSemesterDashboardClientOnly(props: Props) {
  return <CsitSemesterDashboard {...props} />;
}
