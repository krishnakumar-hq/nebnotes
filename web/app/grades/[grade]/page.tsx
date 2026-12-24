import { Suspense } from 'react';
import type { GradeId } from '../../../../shared/types';
import { GRADES } from '../../../../shared/data/curriculum';
import GradeDetailClient from './GradeDetailClient';

export function generateStaticParams() {
  return GRADES.map((grade) => ({ grade: grade.id }));
}

export default async function GradeDetailPage({ params }: { params: Promise<{ grade: GradeId }> }) {
  const { grade } = await params;
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto p-12 text-center text-sm text-gray-400">Loading grade...</div>}>
      <GradeDetailClient gradeId={grade} />
    </Suspense>
  );
}
