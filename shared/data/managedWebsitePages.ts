export const MANAGED_WEBSITE_PAGE_CATEGORIES = [
  'general', 'about', 'contact', 'legal', 'help', 'resources',
] as const;
export type ManagedWebsitePageCategory = (typeof MANAGED_WEBSITE_PAGE_CATEGORIES)[number];

export const MANAGED_WEBSITE_PAGE_STATUSES = [
  'draft', 'needs_review', 'approved', 'published', 'unpublished', 'archived',
] as const;
export type ManagedWebsitePageStatus = (typeof MANAGED_WEBSITE_PAGE_STATUSES)[number];

export type ManagedWebsitePageBlock =
  | { id: string; type: 'heading'; text: string; level: 2 | 3 | 4 }
  | { id: string; type: 'paragraph' | 'rich_text' | 'announcement' | 'notice' | 'quote'; text: string; title?: string }
  | { id: string; type: 'divider' }
  | { id: string; type: 'image'; url: string; alt: string; caption?: string }
  | { id: string; type: 'image_gallery'; images: Array<{ url: string; alt: string; caption?: string }> }
  | { id: string; type: 'button' | 'call_to_action' | 'resource' | 'video_embed'; text: string; url: string; title?: string; description?: string }
  | { id: string; type: 'information_card'; title: string; text: string; url?: string }
  | { id: string; type: 'faq'; items: Array<{ question: string; answer: string }> }
  | { id: string; type: 'table'; headers: string[]; rows: string[][] }
  | { id: string; type: 'two_column' | 'three_column'; columns: Array<{ title: string; text: string; url?: string }> }
  | { id: string; type: 'statistics'; items: Array<{ label: string; value: string }> };

export interface ManagedWebsitePage {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ManagedWebsitePageCategory;
  blocks: ManagedWebsitePageBlock[];
  status: ManagedWebsitePageStatus;
  version: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  publishedAt: string | null;
}

export type WebsitePageValidation<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

const PAGE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BLOCK_ID_PATTERN = /^[A-Za-z0-9_-]{1,80}$/;
const MAX_BLOCKS = 60;
const MAX_PAGE_CHARACTERS = 60_000;
const SAFE_BLOCK_TYPES = new Set([
  'heading', 'paragraph', 'rich_text', 'announcement', 'notice', 'quote', 'divider',
  'image', 'image_gallery', 'button', 'call_to_action', 'resource', 'video_embed',
  'information_card', 'faq', 'table', 'two_column', 'three_column', 'statistics',
]);

function cleanText(value: unknown, maxLength: number, required = false): string | null {
  if (typeof value !== 'string') return null;
  const clean = value.trim();
  if (clean.length > maxLength || (required && clean.length === 0)) return null;
  return clean;
}

export function normalizeWebsitePageSlug(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const slug = value.trim().toLowerCase();
  if (!slug || slug.length > 64 || !PAGE_SLUG_PATTERN.test(slug)) return null;
  return slug;
}

/** Only same-site absolute paths and credential-free HTTPS/email/telephone URLs are accepted. */
export function isSafeWebsitePageUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.length === 0 || value.length > 2048) return false;
  if (value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\')) return true;
  try {
    const parsed = new URL(value);
    if (parsed.username || parsed.password) return false;
    return parsed.protocol === 'https:' || parsed.protocol === 'mailto:' || parsed.protocol === 'tel:';
  } catch {
    return false;
  }
}

function readStringArray(value: unknown, min: number, max: number, itemLimit: number): string[] | null {
  if (!Array.isArray(value) || value.length < min || value.length > max) return null;
  const values: string[] = [];
  for (const item of value) {
    const clean = cleanText(item, itemLimit, true);
    if (clean === null) return null;
    values.push(clean);
  }
  return values;
}

function validateBlock(input: unknown): WebsitePageValidation<ManagedWebsitePageBlock> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Every block must be an object.' };
  }
  const record = input as Record<string, unknown>;
  const id = typeof record.id === 'string' ? record.id : '';
  if (!BLOCK_ID_PATTERN.test(id)) return { ok: false, error: 'Block IDs must contain 1–80 letters, numbers, underscores or hyphens.' };
  if (typeof record.type !== 'string' || !SAFE_BLOCK_TYPES.has(record.type)) {
    return { ok: false, error: 'This block type is not supported.' };
  }
  const type = record.type;

  if (type === 'divider') return { ok: true, value: { id, type: 'divider' } };

  if (type === 'heading') {
    const text = cleanText(record.text, 300, true);
    const level = record.level;
    if (text === null || (level !== 2 && level !== 3 && level !== 4)) {
      return { ok: false, error: 'A heading needs text and a level between 2 and 4.' };
    }
    return { ok: true, value: { id, type, text, level } };
  }

  if (type === 'paragraph' || type === 'rich_text' || type === 'announcement' || type === 'notice' || type === 'quote') {
    const text = cleanText(record.text, 8_000, true);
    const title = record.title === undefined ? undefined : cleanText(record.title, 160, true);
    if (text === null || (record.title !== undefined && title === null)) {
      return { ok: false, error: 'Text blocks require safe, non-empty text within the supported length.' };
    }
    return { ok: true, value: { id, type, text, ...(title ? { title } : {}) } };
  }

  if (type === 'image') {
    const url = record.url;
    const alt = cleanText(record.alt, 250, true);
    const caption = record.caption === undefined ? undefined : cleanText(record.caption, 500);
    if (!isSafeWebsitePageUrl(url) || alt === null || (record.caption !== undefined && caption === null)) {
      return { ok: false, error: 'Images need a safe URL and descriptive alternative text.' };
    }
    return { ok: true, value: { id, type, url, alt, ...(caption ? { caption } : {}) } };
  }

  if (type === 'image_gallery') {
    if (!Array.isArray(record.images) || record.images.length < 1 || record.images.length > 12) {
      return { ok: false, error: 'An image gallery must contain between 1 and 12 images.' };
    }
    const images: Array<{ url: string; alt: string; caption?: string }> = [];
    for (const candidate of record.images) {
      if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return { ok: false, error: 'Every gallery item must be an image object.' };
      const item = candidate as Record<string, unknown>;
      const alt = cleanText(item.alt, 250, true);
      const caption = item.caption === undefined ? undefined : cleanText(item.caption, 500);
      if (!isSafeWebsitePageUrl(item.url) || alt === null || (item.caption !== undefined && caption === null)) {
        return { ok: false, error: 'Every gallery image needs a safe URL and descriptive alternative text.' };
      }
      images.push({ url: item.url, alt, ...(caption ? { caption } : {}) });
    }
    return { ok: true, value: { id, type, images } };
  }

  if (type === 'button' || type === 'call_to_action' || type === 'resource' || type === 'video_embed') {
    const text = cleanText(record.text, 160, true);
    const title = record.title === undefined ? undefined : cleanText(record.title, 160, true);
    const description = record.description === undefined ? undefined : cleanText(record.description, 1_000);
    if (text === null || !isSafeWebsitePageUrl(record.url) ||
        (record.title !== undefined && title === null) ||
        (record.description !== undefined && description === null)) {
      return { ok: false, error: 'Link and resource blocks need a supported label and safe destination URL.' };
    }
    if (type === 'video_embed') {
      try {
        const url = new URL(record.url as string);
        if (url.protocol !== 'https:' || !['www.youtube-nocookie.com', 'youtube.com', 'www.youtube.com', 'youtu.be', 'player.vimeo.com'].includes(url.hostname)) {
          return { ok: false, error: 'Video embeds are limited to supported HTTPS YouTube and Vimeo hosts.' };
        }
      } catch {
        return { ok: false, error: 'Video embeds need a valid HTTPS provider URL.' };
      }
    }
    return { ok: true, value: { id, type, text, url: record.url as string, ...(title ? { title } : {}), ...(description ? { description } : {}) } };
  }

  if (type === 'information_card') {
    const title = cleanText(record.title, 160, true);
    const text = cleanText(record.text, 2_000, true);
    if (title === null || text === null || (record.url !== undefined && !isSafeWebsitePageUrl(record.url))) {
      return { ok: false, error: 'Information cards need a title, text and an optional safe URL.' };
    }
    return { ok: true, value: { id, type, title, text, ...(typeof record.url === 'string' ? { url: record.url } : {}) } };
  }

  if (type === 'faq') {
    if (!Array.isArray(record.items) || record.items.length < 1 || record.items.length > 30) {
      return { ok: false, error: 'An FAQ block must contain between 1 and 30 questions.' };
    }
    const items: Array<{ question: string; answer: string }> = [];
    for (const item of record.items) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return { ok: false, error: 'FAQ entries must be objects.' };
      const entry = item as Record<string, unknown>;
      const question = cleanText(entry.question, 300, true);
      const answer = cleanText(entry.answer, 4_000, true);
      if (question === null || answer === null) return { ok: false, error: 'Every FAQ entry needs a question and answer.' };
      items.push({ question, answer });
    }
    return { ok: true, value: { id, type, items } };
  }

  if (type === 'table') {
    const headers = readStringArray(record.headers, 1, 10, 200);
    if (!headers || !Array.isArray(record.rows) || record.rows.length > 60) {
      return { ok: false, error: 'Tables need 1–10 headers and no more than 60 rows.' };
    }
    const rows: string[][] = [];
    for (const row of record.rows) {
      const values = readStringArray(row, headers.length, headers.length, 2_000);
      if (!values) return { ok: false, error: 'Every table row must match the number of headers.' };
      rows.push(values);
    }
    return { ok: true, value: { id, type, headers, rows } };
  }

  if (type === 'two_column' || type === 'three_column') {
    const expected = type === 'two_column' ? 2 : 3;
    if (!Array.isArray(record.columns) || record.columns.length !== expected) {
      return { ok: false, error: 'Column layouts need the exact number of columns for their block type.' };
    }
    const columns: Array<{ title: string; text: string; url?: string }> = [];
    for (const column of record.columns) {
      if (!column || typeof column !== 'object' || Array.isArray(column)) return { ok: false, error: 'Every column must be an object.' };
      const entry = column as Record<string, unknown>;
      const title = cleanText(entry.title, 160, true);
      const text = cleanText(entry.text, 2_000, true);
      if (title === null || text === null || (entry.url !== undefined && !isSafeWebsitePageUrl(entry.url))) {
        return { ok: false, error: 'Every column needs a title, text and an optional safe URL.' };
      }
      columns.push({ title, text, ...(typeof entry.url === 'string' ? { url: entry.url } : {}) });
    }
    return { ok: true, value: { id, type, columns } };
  }

  if (type === 'statistics') {
    if (!Array.isArray(record.items) || record.items.length < 1 || record.items.length > 8) {
      return { ok: false, error: 'A statistics block must contain between 1 and 8 items.' };
    }
    const items: Array<{ label: string; value: string }> = [];
    for (const item of record.items) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return { ok: false, error: 'Statistics entries must be objects.' };
      const entry = item as Record<string, unknown>;
      const label = cleanText(entry.label, 120, true);
      const value = cleanText(entry.value, 80, true);
      if (label === null || value === null) return { ok: false, error: 'Every statistic needs a label and value.' };
      items.push({ label, value });
    }
    return { ok: true, value: { id, type, items } };
  }

  return { ok: false, error: 'This block type is not supported.' };
}

export function validateManagedWebsitePageBlocks(value: unknown): WebsitePageValidation<ManagedWebsitePageBlock[]> {
  if (!Array.isArray(value) || value.length < 1 || value.length > MAX_BLOCKS) {
    return { ok: false, error: 'A page must contain between 1 and 60 supported blocks.' };
  }
  const blocks: ManagedWebsitePageBlock[] = [];
  const ids = new Set<string>();
  let totalCharacters = 0;
  for (const candidate of value) {
    const result = validateBlock(candidate);
    if (!result.ok) return result;
    if (ids.has(result.value.id)) return { ok: false, error: 'Block IDs must be unique within a page.' };
    ids.add(result.value.id);
    totalCharacters += JSON.stringify(result.value).length;
    if (totalCharacters > MAX_PAGE_CHARACTERS) return { ok: false, error: 'Page content exceeds the 60,000-character limit.' };
    blocks.push(result.value);
  }
  return { ok: true, value: blocks };
}

export function validateManagedWebsitePage(input: unknown): WebsitePageValidation<{
  slug: string;
  title: string;
  description: string;
  category: ManagedWebsitePageCategory;
  blocks: ManagedWebsitePageBlock[];
}> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Page payload must be an object.' };
  }
  const value = input as Record<string, unknown>;
  const slug = normalizeWebsitePageSlug(value.slug);
  const title = cleanText(value.title, 160, true);
  const description = value.description === undefined ? '' : cleanText(value.description, 500);
  const category = value.category === undefined ? 'general' : value.category;
  if (!slug) return { ok: false, error: 'Slug must contain lowercase letters, numbers and single hyphens only.' };
  if (title === null || description === null) return { ok: false, error: 'A title and a description of at most 500 characters are required.' };
  if (typeof category !== 'string' || !MANAGED_WEBSITE_PAGE_CATEGORIES.includes(category as ManagedWebsitePageCategory)) {
    return { ok: false, error: 'Choose a supported page category.' };
  }
  const blocks = validateManagedWebsitePageBlocks(value.blocks);
  if (!blocks.ok) return blocks;
  return { ok: true, value: { slug, title, description, category: category as ManagedWebsitePageCategory, blocks: blocks.value } };
}
