'use client';

import type { User } from 'firebase/auth';
import { ContentCoverageDashboard } from './ContentCoverageDashboard';
import type { AdminSectionId } from './AdminShell';

export function StitchCurriculumManager({
  user,
  onNavigate,
  onOpenManagedSchoolContent,
  onOpenManagedCsitContent,
}: {
  user: User | null;
  onNavigate: (tab: AdminSectionId) => void;
  onOpenManagedSchoolContent: (id: string) => void;
  onOpenManagedCsitContent: (id: string) => Promise<void>;
}) {
  return (
    <ContentCoverageDashboard
      user={user}
      onNavigate={onNavigate}
      onOpenManagedSchoolContent={onOpenManagedSchoolContent}
      onOpenManagedCsitContent={onOpenManagedCsitContent}
    />
  );
}
