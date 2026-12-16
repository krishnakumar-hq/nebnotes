import type { ManagedAttachmentKind, ManagedContentAttachment } from '../../shared/data/managedSiteContent';
import { sanitizeSafeUrl } from './securityUtils';

export const MAX_MANAGED_ATTACHMENTS = 20;
export const MAX_MANAGED_MEDIA_BYTES = 20 * 1024 * 1024;
export const MANAGED_MEDIA_CHUNK_BYTES = 1_500_000;

const ALLOWED_KINDS = new Set<ManagedAttachmentKind>(['image', 'video', 'audio', 'pdf', 'document', 'link']);
const ALLOWED_CONTENT_TYPES = new Set([
  'image/jpeg', 'image/png', 'image/webp', 'image/gif',
  'video/mp4', 'video/webm', 'video/quicktime',
  'audio/mpeg', 'audio/mp4', 'audio/ogg', 'audio/wav', 'audio/webm',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'text/plain', 'text/csv',
]);

const STORAGE_KEY_PATTERN = /^school\/[A-Za-z0-9_-]{10,128}\/[a-f0-9-]{36}-[A-Za-z0-9._-]{1,120}$/i;

export function inferManagedAttachmentKind(contentType?: string, url?: string): ManagedAttachmentKind {
  const type = (contentType || '').toLowerCase();
  const path = (url || '').split('?')[0].toLowerCase();
  if (type.startsWith('image/') || /\.(png|jpe?g|webp|gif)$/.test(path)) return 'image';
  if (type.startsWith('video/') || /\.(mp4|webm|mov)$/.test(path)) return 'video';
  if (type.startsWith('audio/') || /\.(mp3|m4a|ogg|wav|weba)$/.test(path)) return 'audio';
  if (type === 'application/pdf' || path.endsWith('.pdf')) return 'pdf';
  if (type.startsWith('application/') || type.startsWith('text/') || /\.(docx?|xlsx?|pptx?|csv|txt)$/.test(path)) return 'document';
  return 'link';
}

export function safeManagedAttachments(value: unknown): ManagedContentAttachment[] {
  if (!Array.isArray(value) || value.length > MAX_MANAGED_ATTACHMENTS) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return [];
    const record = item as Record<string, unknown>;
    const label = typeof record.label === 'string' ? record.label.trim().slice(0, 100) : '';
    const url = sanitizeSafeUrl(record.url, { allowRelative: true });
    if (!label || !url) return [];

    const output: ManagedContentAttachment = { label, url };
    const contentType = typeof record.contentType === 'string' && ALLOWED_CONTENT_TYPES.has(record.contentType.toLowerCase())
      ? record.contentType.toLowerCase()
      : undefined;
    const kind = typeof record.kind === 'string' && ALLOWED_KINDS.has(record.kind as ManagedAttachmentKind)
      ? record.kind as ManagedAttachmentKind
      : inferManagedAttachmentKind(contentType, url);
    output.kind = kind;
    if (contentType) output.contentType = contentType;

    if (typeof record.size === 'number' && Number.isSafeInteger(record.size) && record.size >= 0 && record.size <= MAX_MANAGED_MEDIA_BYTES) {
      output.size = record.size;
    }
    if (typeof record.id === 'string' && /^[A-Za-z0-9_-]{1,120}$/.test(record.id)) output.id = record.id;

    if (typeof record.storageKey === 'string' && STORAGE_KEY_PATTERN.test(record.storageKey)) {
      const expectedUrl = '/api/media/' + record.storageKey.split('/').map(encodeURIComponent).join('/');
      if (url === expectedUrl) output.storageKey = record.storageKey;
    }

    return [output];
  });
}

export function getManagedMediaKeyFromUrl(url: string): string | null {
  if (!url.startsWith('/api/media/')) return null;
  const encoded = url.slice('/api/media/'.length);
  try {
    const key = encoded.split('/').map((segment) => decodeURIComponent(segment)).join('/');
    return STORAGE_KEY_PATTERN.test(key) ? key : null;
  } catch {
    return null;
  }
}

export function managedMediaUrl(storageKey: string): string {
  if (!STORAGE_KEY_PATTERN.test(storageKey)) throw new Error('Invalid managed media key.');
  return '/api/media/' + storageKey.split('/').map(encodeURIComponent).join('/');
}
