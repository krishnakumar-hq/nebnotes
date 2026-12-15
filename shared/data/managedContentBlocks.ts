import type { ManagedContentAttachment, ManagedContentBlock } from './managedSiteContent';

export function managedAttachmentKey(attachment: ManagedContentAttachment): string {
  return attachment.id || attachment.storageKey || attachment.url;
}

export function legacyManagedContentBlocks(body: string, attachments: ManagedContentAttachment[] = []): ManagedContentBlock[] {
  return [
    { id: 'text-main', type: 'text', text: body },
    ...attachments.map((attachment, index) => ({
      id: 'attachment-' + index,
      type: 'attachment' as const,
      attachmentKey: managedAttachmentKey(attachment),
    })),
  ];
}

export function safeManagedContentBlocks(value: unknown, attachments: ManagedContentAttachment[], legacyBody: string): ManagedContentBlock[] {
  const fallback = legacyManagedContentBlocks(legacyBody, attachments);
  if (!Array.isArray(value) || value.length === 0 || value.length > 80) return fallback;
  const keys = new Set(attachments.map(managedAttachmentKey));
  const output: ManagedContentBlock[] = [];
  const ids = new Set<string>();
  const referenced = new Set<string>();
  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) continue;
    const record = candidate as Record<string, unknown>;
    const id = typeof record.id === 'string' && /^[A-Za-z0-9_-]{1,120}$/.test(record.id) ? record.id : '';
    if (!id || ids.has(id)) continue;
    if (record.type === 'text' && typeof record.text === 'string' && record.text.length <= 80_000) {
      output.push({ id, type: 'text', text: record.text });
      ids.add(id);
    } else if (record.type === 'attachment' && typeof record.attachmentKey === 'string' &&
      record.attachmentKey.length <= 500 && keys.has(record.attachmentKey) && !referenced.has(record.attachmentKey)) {
      output.push({ id, type: 'attachment', attachmentKey: record.attachmentKey });
      ids.add(id);
      referenced.add(record.attachmentKey);
    }
  }
  if (!output.some((block) => block.type === 'text')) {
    output.unshift({ id: 'text-main', type: 'text', text: legacyBody });
  }
  for (const attachment of attachments) {
    const key = managedAttachmentKey(attachment);
    if (!referenced.has(key)) output.push({ id: 'attachment-' + output.length, type: 'attachment', attachmentKey: key });
  }
  return output.slice(0, 80);
}
