import type { Subject } from '../../shared/types';
import {
  getSubjectCategoryLabel,
  getSubjectDisplayCode,
  getSubjectStreamLabel,
} from '../../shared/subjectAcademicMetadata';

const CATEGORY_BADGE_STYLES: Record<Subject['category'], string> = {
  compulsory: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  stream_core: 'border-sky-200 bg-sky-50 text-sky-900',
  optional_1: 'border-amber-200 bg-amber-50 text-amber-900',
  optional_2: 'border-violet-200 bg-violet-50 text-violet-900',
};

export function SubjectAcademicBadges({ subject }: { subject: Subject }) {
  const streamLabel = getSubjectStreamLabel(subject);

  return (
    <span className="inline-flex min-w-0 flex-wrap items-center gap-1.5" aria-label="Subject classification">
      <span className={`subject-academic-category-badge subject-academic-category-badge--${subject.category.replace('_', '-')} inline-flex max-w-full items-center rounded-full border px-2.5 py-1 text-[10px] font-bold leading-tight ${CATEGORY_BADGE_STYLES[subject.category]}`}>
        {getSubjectCategoryLabel(subject)}
      </span>
      {streamLabel && (
        <span className="inline-flex max-w-full items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold leading-tight text-slate-700">
          {streamLabel}
        </span>
      )}
    </span>
  );
}

export function SubjectAcademicSummary({ subject }: { subject: Subject }) {
  const details: Array<{ label: string; value: string }> = [
    { label: 'CDC curriculum code', value: getSubjectDisplayCode(subject) },
  ];

  if (subject.nebSubjectCode) details.push({ label: 'NEB subject code', value: subject.nebSubjectCode });
  if (subject.creditHours > 0) details.push({ label: 'Credit hours', value: String(subject.creditHours) });
  if (subject.workingHours) details.push({ label: 'Working hours', value: String(subject.workingHours) });
  if (subject.theoryMarks !== undefined) details.push({ label: 'Theory marks', value: String(subject.theoryMarks) });
  if (subject.practicalMarks !== undefined) details.push({ label: 'Practical marks', value: String(subject.practicalMarks) });

  return (
    <section
      className="subject-academic-summary min-w-0 rounded-2xl border border-[#D5E0D7] bg-[#F8FAF8] p-4 sm:p-5"
      aria-label={`${subject.name} academic metadata`}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <SubjectAcademicBadges subject={subject} />
      </div>
      <dl className="mt-3 grid min-w-0 grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-6">
        {details.map((detail) => (
          <div key={detail.label} className="min-w-0">
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-[#6E6E73]">{detail.label}</dt>
            <dd className="mt-0.5 break-words text-sm font-bold text-[#1D1D1F]">{detail.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
