import { CHAPTERS, SUBJECTS } from './curriculum';

export const MANAGED_CONTENT_TYPES = [
  'note', 'question', 'important_question', 'assignment', 'resource', 'notice', 'result',
] as const;
export type ManagedContentType = (typeof MANAGED_CONTENT_TYPES)[number];
export type ManagedDestinationType = 'subject' | 'chapter' | 'notices' | 'results';
export type ManagedContentStatus = 'draft' | 'needs_review' | 'published' | 'unpublished' | 'archived';

export type ManagedAttachmentKind = 'image' | 'video' | 'audio' | 'pdf' | 'document' | 'link';

export interface ManagedContentAttachment {
  id?: string;
  label: string;
  url: string;
  kind?: ManagedAttachmentKind;
  contentType?: string;
  size?: number;
  storageKey?: string;
}

export type ManagedVisualBlockType =
  | 'heading' | 'paragraph' | 'equation' | 'list' | 'table'
  | 'image' | 'diagram' | 'pdf' | 'powerpoint' | 'word'
  | 'audio' | 'video' | 'link' | 'code' | 'callout';

export interface ManagedVisualBlockSnapshot {
  id: string;
  type: ManagedVisualBlockType;
  title: string;
  content: string;
}

export type ManagedContentBlock =
  | { id: string; type: 'text'; text: string; visualBlocks?: ManagedVisualBlockSnapshot[] }
  | { id: string; type: 'attachment'; attachmentKey: string };

export interface ManagedSiteContent {
  id: string;
  contentType: ManagedContentType;
  destinationType: ManagedDestinationType;
  destinationId: string;
  title: string;
  summary: string;
  body: string;
  subtype?: string;
  metadata?: Record<string, string | number | boolean>;
  attachments?: ManagedContentAttachment[];
  blocks?: ManagedContentBlock[];
  status: ManagedContentStatus;
  version: number;
  updatedAt: string;
  updatedBy: string;
  createdAt: string;
  createdBy: string;
  publishedAt: string | null;
}

export function isManagedContentType(value: unknown): value is ManagedContentType {
  return typeof value === 'string' && MANAGED_CONTENT_TYPES.includes(value as ManagedContentType);
}

export function isManagedDestination(
  contentType: ManagedContentType,
  destinationType: unknown,
  destinationId: unknown
): destinationId is string {
  if (typeof destinationType !== 'string' || typeof destinationId !== 'string') return false;
  if (contentType === 'notice') return destinationType === 'notices' && destinationId === 'notice-board';
  if (contentType === 'result') return destinationType === 'results' && destinationId === 'results-board';
  if (destinationType === 'subject') return SUBJECTS.some((subject) => subject.id === destinationId);
  if (destinationType === 'chapter') return CHAPTERS.some((chapter) => chapter.id === destinationId);
  return false;
}

export function managedDestinationHref(item: Pick<ManagedSiteContent, 'contentType' | 'destinationType' | 'destinationId'>): string {
  if (item.destinationType === 'notices') return '/notices';
  if (item.destinationType === 'results') return '/results';
  if (item.destinationType === 'chapter') {
    const chapter = CHAPTERS.find((entry) => entry.id === item.destinationId);
    return chapter ? `/subjects/${chapter.subjectId}/chapters/${chapter.id}` : '/subjects';
  }
  return `/subjects/${encodeURIComponent(item.destinationId)}`;
}
