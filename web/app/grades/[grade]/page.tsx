import { Suspense } from 'react';
import type { GradeId } from '../../../../shared/types';
import { GRADES } from '../../../../shared/data/curriculum';
import GradeDetailClient from './GradeDetailClient';
import { SkeletonGradePage } from '../../../components/ui/states';

export function generateStaticParams() {
  return GRADES.map((grade) => ({ grade: grade.id }));
}

export default async function GradeDetailPage({ params }: { params: Promise<{ grade: GradeId }> }) {
  const { grade } = await params;
  return (
    <Suspense fallback={<SkeletonGradePage label="Loading grade curriculum" />}>
      <GradeDetailClient gradeId={grade} />
    </Suspense>
  );
}
