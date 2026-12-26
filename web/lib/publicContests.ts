export type PublicContest = {
  id: string; title: string; description: string; category: string; eligibleGrades: string[];
  eligibleStreams: string[]; subjectId: string | null; rules: string;
  registrationStart: string | null; registrationEnd: string | null; startDate: string; endDate: string;
  status: string;
};

function stringArray(raw: unknown): string[] {
  try {
    const value: unknown = JSON.parse(String(raw || '[]'));
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
  } catch { return []; }
}

export function contestStatusOnDate(status: string, start: string, end: string, today: string): string {
  if (status === 'upcoming' && today >= start) return today > end ? 'completed' : 'active';
  if (status === 'active' && today > end) return 'completed';
  return status;
}

export function nepalToday(): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kathmandu', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const part = (type: string) => parts.find((entry) => entry.type === type)?.value || '';
  return part('year') + '-' + part('month') + '-' + part('day');
}

export function publicContestFromRow(row: Record<string, unknown>, today = nepalToday()): PublicContest | null {
  if (!['upcoming', 'active', 'completed'].includes(String(row.status))) return null;
  return {
    id: String(row.id), title: String(row.title), description: String(row.description || ''),
    category: String(row.category || 'general'), eligibleGrades: stringArray(row.eligible_grades_json),
    eligibleStreams: stringArray(row.eligible_streams_json), subjectId: row.subject_id ? String(row.subject_id) : null,
    rules: String(row.rules || ''), registrationStart: row.registration_start ? String(row.registration_start) : null,
    registrationEnd: row.registration_end ? String(row.registration_end) : null,
    startDate: String(row.start_date), endDate: String(row.end_date),
    status: contestStatusOnDate(String(row.status), String(row.start_date), String(row.end_date), today),
  };
}
