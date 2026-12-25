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

export interface ManagedBlockInsertionResult {
  blocks: ManagedContentBlock[];
  attachments: ManagedContentAttachment[];
  body: string;
  cursor: number;
}

/** Insert one or more media blocks at a text cursor, preserving the surrounding text and uploaded order. */
export function insertManagedAttachmentsAtCursor(
  blocks: ManagedContentBlock[],
  attachments: ManagedContentAttachment[],
  incoming: ManagedContentAttachment[],
  cursor: number,
  createId: (index: number, kind: 'block' | 'text') => string
): ManagedBlockInsertionResult {
  const existingKeys = new Set(attachments.map(managedAttachmentKey));
  const accepted: ManagedContentAttachment[] = [];
  for (const attachment of incoming) {
    const key = managedAttachmentKey(attachment);
    if (!key || existingKeys.has(key)) continue;
    existingKeys.add(key);
    accepted.push(attachment);
  }

  const firstTextIndex = blocks.findIndex((block) => block.type === 'text');
  const firstText = firstTextIndex >= 0
    ? blocks[firstTextIndex] as Extract<ManagedContentBlock, { type: 'text' }>
    : { id: 'text-main', type: 'text' as const, text: '' };
  const position = Math.max(0, Math.min(firstText.text.length, Number.isFinite(cursor) ? Math.floor(cursor) : 0));
  const beforeText = firstText.text.slice(0, position);
  const afterText = firstText.text.slice(position);
  const inserted: ManagedContentBlock[] = accepted.map((attachment, index) => ({
    id: createId(index, 'block'),
    type: 'attachment',
    attachmentKey: managedAttachmentKey(attachment),
  }));

  const nextBlocks = [...blocks];
  if (firstTextIndex >= 0) {
    nextBlocks.splice(
      firstTextIndex,
      1,
      { ...firstText, text: beforeText },
      ...inserted,
      ...(afterText ? [{ id: createId(0, 'text'), type: 'text' as const, text: afterText }] : [])
    );
  } else {
    nextBlocks.push(firstText, ...inserted);
  }
  const nextAttachments = [...attachments, ...accepted];
  return {
    blocks: nextBlocks,
    attachments: nextAttachments,
    body: nextBlocks
      .filter((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text')
      .map((block) => block.text)
      .join('\n\n'),
    cursor: beforeText.length,
  };
}


export interface ManagedBlockMergeResult {
  blocks: ManagedContentBlock[];
  attachments: ManagedContentAttachment[];
  body: string;
}

/** Append a saved content item's ordered blocks without mutating either source item. */
export function mergeManagedContentBlocks(
  currentBlocks: ManagedContentBlock[],
  currentAttachments: ManagedContentAttachment[],
  incomingBlocks: ManagedContentBlock[],
  incomingAttachments: ManagedContentAttachment[],
  createId: (index: number, kind: 'block' | 'text' | 'attachment') => string
): ManagedBlockMergeResult {
  const nextAttachments = [...currentAttachments];
  const keyMap = new Map<string, string>();

  incomingAttachments.forEach((attachment, index) => {
    const sourceKey = managedAttachmentKey(attachment);
    if (!sourceKey) throw new Error('A source attachment has no stable identity.');
    const existing = nextAttachments.find((candidate) =>
      (attachment.storageKey && candidate.storageKey === attachment.storageKey) ||
      managedAttachmentKey(candidate) === sourceKey
    );
    if (existing) {
      keyMap.set(sourceKey, managedAttachmentKey(existing));
    } else {
      const cloned = { ...attachment, id: createId(index, 'attachment') };
      nextAttachments.push(cloned);
      keyMap.set(sourceKey, managedAttachmentKey(cloned));
    }
  });

  const separator: ManagedContentBlock = {
    id: createId(0, 'block'),
    type: 'text',
    text: '---',
  };
  const appended: ManagedContentBlock[] = incomingBlocks.map((block, index) => {
    if (block.type === 'text') {
      return { id: createId(index + 1, 'text'), type: 'text', text: block.text };
    }
    const mappedKey = keyMap.get(block.attachmentKey);
    if (!mappedKey) throw new Error('An incoming content block references an attachment that is not in its attachment list.');
    return { id: createId(index + 1, 'block'), type: 'attachment', attachmentKey: mappedKey };
  });

  const nextBlocks = [...currentBlocks, separator, ...appended];
  if (nextAttachments.length > 20) throw new Error('The merge would exceed the 20-attachment limit.');
  if (nextBlocks.length > 80) throw new Error('The merge would exceed the 80 ordered-block limit.');

  const body = nextBlocks
    .filter((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text')
    .map((block) => block.text)
    .join('\\n\\n');
  if (!body.trim() || body.length > 80_000) throw new Error('The merge would exceed the 80,000-character limit or produce empty content.');

  return { blocks: nextBlocks, attachments: nextAttachments, body };
}
