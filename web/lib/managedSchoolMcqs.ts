import { CHAPTERS, SUBJECTS } from '../../shared/data/curriculum';
import { getAnalyticsDb } from './analytics/d1Client';
import type { PublishedMcqRecord } from './publishedMcqs';
import { findStaticChemistryMcq } from './staticChemistryMcqs';

export function validManagedMcqMetadata(metadata: Record<string, unknown>): boolean {
  return ['mcqA', 'mcqB', 'mcqC', 'mcqD'].every((key) =>
    typeof metadata[key] === 'string' && Boolean((metadata[key] as string).trim()) && (metadata[key] as string).length <= 500
  ) && ['A', 'B', 'C', 'D'].includes(String(metadata.mcqCorrect || ''));
}

type Row = { id: string; destination_id: string; body: string; metadata_json: string; title: string };

function toRecord(row: Row): PublishedMcqRecord | null {
  let metadata: Record<string, unknown>;
  try { metadata = JSON.parse(row.metadata_json); } catch { return null; }
  if (!metadata || !validManagedMcqMetadata(metadata)) return null;
  const chapter = CHAPTERS.find((item) => item.id === row.destination_id);
  const subject = chapter && SUBJECTS.find((item) => item.id === chapter.subjectId);
  if (!chapter || !subject) return null;
  return {
    id: row.id, programme: 'school', grade: String(subject.grade), stream: String(subject.stream || ''),
    subjectId: subject.id, chapterId: chapter.id, topicTitle: String(metadata.topicTitle || row.title),
    subtopicTitle: String(metadata.subtopicTitle || ''), questionText: row.body,
    chemistryPresentation: typeof metadata.sourceIdentifier === 'string'
      ? findStaticChemistryMcq(metadata.sourceIdentifier)?.chemistryPresentation : undefined,
    options: ['A', 'B', 'C', 'D'].map((key) => ({ key, text: String(metadata['mcq' + key]) })),
    correctOptionKey: String(metadata.mcqCorrect),
    mcqExplanation: typeof metadata.mcqExplanation === 'string' ? metadata.mcqExplanation : '',
    ruleCitation: typeof metadata.mcqRuleCitation === 'string' ? metadata.mcqRuleCitation : undefined,
    marks: typeof metadata.mcqMarks === 'number' ? metadata.mcqMarks : 1,
    difficulty: ['easy', 'medium', 'hard'].includes(String(metadata.mcqDifficulty || '')) ? String(metadata.mcqDifficulty) : 'medium', status: 'published',
  };
}

export async function getManagedSchoolMcqs(chapterId?: string, id?: string): Promise<PublishedMcqRecord[]> {
  const db = getAnalyticsDb();
  if (!db) throw new Error('ANALYTICS_DB binding is unavailable.');
  const result = await db.prepare(`SELECT id,destination_id,body,metadata_json,title FROM managed_site_content
    WHERE status='published' AND content_type='question' AND subtype='mcq' AND destination_type='chapter'
    AND (?1 IS NULL OR destination_id=?1) AND (?2 IS NULL OR id=?2) ORDER BY updated_at DESC LIMIT 500`)
    .bind(chapterId || null, id || null).all<Row>();
  return (result.results || []).map(toRecord).filter((item): item is PublishedMcqRecord => Boolean(item));
}
