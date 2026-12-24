'use client';

import dynamic from 'next/dynamic';
import { SkeletonDashboard } from '../../components/ui/states';

const DashboardClient = dynamic(() => import('./DashboardClient'), {
  ssr: false,
  loading: () => (
    <SkeletonDashboard label="Loading your student dashboard" />
  ),
});

export default function DashboardClientOnly() {
  return <DashboardClient />;
}
