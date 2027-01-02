import type { D1DatabaseLike } from './analytics/types';
import { getCloudflareEnv } from './cloudflareContext';
import {
  inferManagedAttachmentKind,
  MANAGED_MEDIA_CHUNK_BYTES,
  MAX_MANAGED_MEDIA_BYTES,
} from './managedContentAttachments';

export const D1_MEDIA_CHUNK_BYTES = MANAGED_MEDIA_CHUNK_BYTES; // 1,500,000 bytes (< 2,000,000 D1 row limit)
export const D1_MEDIA_MAX_FILE_BYTES = MAX_MANAGED_MEDIA_BYTES; // 20 MiB per file
export const D1_MEDIA_QUOTA_BYTES = 400 * 1024 * 1024; // 400 MiB per D1 media database
const UPLOAD_SESSION_TTL_MS = 60 * 60 * 1000; // 1 hour

export interface MediaQuotaSummary {
  quotaBytes: number;
  usedBytes: number;
  reservedBytes: number;
  remainingBytes: number;
  maxFileBytes: number;
  chunkSizeBytes: number;
  isFull: boolean;
}

export interface MediaObjectMetadata {
  key: string;
  size: number;
  etag?: string;
  uploaded?: Date;
  httpMetadata?: { contentType?: string; contentDisposition?: string; cacheControl?: string };
  customMetadata?: Record<string, string>;
}

export interface MediaObjectBody extends MediaObjectMetadata {
  body: ReadableStream<Uint8Array>;
  range?: { offset: number; length: number };
}

export interface UploadSessionInitInput {
  key: string;
  originalFilename: string;
  safeFilename: string;
  contentType: string;
  fileExtension: string;
  totalSize: number;
  creatorUid: string;
  creatorEmail?: string;
}

export interface UploadSessionInitResult {
  sessionId: string;
  storageKey: string;
  chunkSizeBytes: number;
  expectedChunks: number;
  quota: MediaQuotaSummary;
}

export interface MediaStorageAdapter {
  getQuotaSummary(): Promise<MediaQuotaSummary>;
  createUploadSession(input: UploadSessionInitInput): Promise<UploadSessionInitResult>;
  uploadChunk(input: {
    sessionId: string;
    creatorUid: string;
    chunkIndex: number;
    bytes: Uint8Array;
    expectedSha256?: string;
  }): Promise<{ idempotent: boolean; chunkIndex: number; byteLength: number; sha256: string }>;
  finalizeUpload(input: {
    sessionId: string;
    creatorUid: string;
    expectedSha256?: string;
  }): Promise<{ key: string; size: number; etag: string; quota: MediaQuotaSummary }>;
  abortUpload(sessionId: string, creatorUid: string): Promise<void>;
  put(
    key: string,
    value: ReadableStream<Uint8Array> | ArrayBuffer | Uint8Array,
    options?: {
      httpMetadata?: { contentType?: string; contentDisposition?: string; cacheControl?: string };
      customMetadata?: Record<string, string>;
    }
  ): Promise<{ key: string; size: number; etag?: string }>;
  get(key: string, options?: { range?: { offset: number; length: number } }): Promise<MediaObjectBody | null>;
  head(key: string): Promise<MediaObjectMetadata | null>;
  delete(key: string): Promise<void>;
  list(options?: { prefix?: string; limit?: number; cursor?: string }): Promise<{
    objects: MediaObjectMetadata[];
    truncated: boolean;
    cursor?: string;
  }>;
}

export class MediaStorageError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(message: string, status: number, code: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function getMediaDb(): D1DatabaseLike | null {
  try {
    const binding = getCloudflareEnv()?.MEDIA_DB as D1DatabaseLike | undefined;
    if (binding && typeof binding.prepare === 'function') {
      return binding;
    }
  } catch {
    // Ignore when Cloudflare request context is unavailable
  }

  const g = globalThis as unknown as Record<string, unknown>;
  const mock = g.__MOCK_MEDIA_DB__ as D1DatabaseLike | undefined;
  if (mock && typeof mock.prepare === 'function') {
    return mock;
  }

  return null;
}

async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const digest = await crypto.subtle.digest('SHA-256', copy.buffer);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function toUint8Array(raw: unknown): Uint8Array {
  if (raw instanceof Uint8Array) return raw;
  if (raw instanceof ArrayBuffer) return new Uint8Array(raw);
  if (ArrayBuffer.isView(raw)) {
    return new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength);
  }
  if (Array.isArray(raw)) {
    return Uint8Array.from(raw);
  }
  throw new MediaStorageError('Corrupted binary chunk payload in D1.', 500, 'MEDIA_CHUNK_CORRUPT');
}

/** Validates the on-disk file signature, not just the filename or browser-supplied MIME type. */
export function hasValidManagedMediaSignature(contentType: string, bytes: Uint8Array): boolean {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength === 0) return false;

  const ascii = (offset: number, expected: string): boolean => {
    if (bytes.byteLength < offset + expected.length) return false;
    for (let i = 0; i < expected.length; i++) {
      if (bytes[offset + i] !== expected.charCodeAt(i)) return false;
    }
    return true;
  };
  const startsWith = (...values: number[]) =>
    bytes.byteLength >= values.length && values.every((value, index) => bytes[index] === value);
  const hasFtypBox = () => bytes.byteLength >= 12 && ascii(4, 'ftyp');

  switch (contentType.trim().toLowerCase()) {
    case 'image/jpeg':
      return startsWith(0xff, 0xd8, 0xff);
    case 'image/png':
      return startsWith(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);
    case 'image/webp':
      return bytes.byteLength >= 12 && ascii(0, 'RIFF') && ascii(8, 'WEBP');
    case 'image/gif':
      return ascii(0, 'GIF87a') || ascii(0, 'GIF89a');
    case 'video/mp4':
    case 'audio/mp4':
      return hasFtypBox();
    case 'video/quicktime':
      return hasFtypBox() && ascii(8, 'qt  ');
    case 'video/webm':
    case 'audio/webm':
      return startsWith(0x1a, 0x45, 0xdf, 0xa3);
    case 'audio/mpeg':
      return ascii(0, 'ID3') || (
        bytes.byteLength >= 2 &&
        bytes[0] === 0xff &&
        (bytes[1] & 0xe0) === 0xe0
      );
    case 'audio/ogg':
      return ascii(0, 'OggS');
    case 'audio/wav':
      return bytes.byteLength >= 12 && ascii(0, 'RIFF') && ascii(8, 'WAVE');
    case 'application/pdf':
      return ascii(0, '%PDF-');
    case 'application/msword':
    case 'application/vnd.ms-excel':
    case 'application/vnd.ms-powerpoint':
      return startsWith(0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1);
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
    case 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
    case 'application/vnd.openxmlformats-officedocument.presentationml.presentation':
      return startsWith(0x50, 0x4b, 0x03, 0x04);
    case 'text/plain':
    case 'text/csv': {
      const sample = bytes.subarray(0, Math.min(bytes.byteLength, 4096));
      if (sample.includes(0)) return false;
      for (let index = 0; index < sample.length; index++) {
        const value = sample[index];
        if (value === 0x7f || (value < 0x20 && value !== 0x09 && value !== 0x0a && value !== 0x0d)) {
          return false;
        }
      }
      try {
        new TextDecoder('utf-8', { fatal: true }).decode(sample, { stream: true });
        return true;
      } catch {
        return false;
      }
    }
    default:
      return false;
  }
}

async function readStreamToBytes(stream: ReadableStream<Uint8Array>, maxBytes: number): Promise<Uint8Array> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value || value.byteLength === 0) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        throw new MediaStorageError(
          `Files must be between 1 byte and ${Math.round(maxBytes / (1024 * 1024))} MiB.`,
          413,
          'MEDIA_SIZE_LIMIT'
        );
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

type MediaObjectRow = {
  id: string;
  storage_key: string;
  original_filename: string;
  safe_filename: string;
  content_type: string;
  file_extension: string;
  kind: string;
  total_size: number;
  chunk_count: number;
  chunk_size: number;
  sha256: string;
  creator_uid: string;
  creator_email: string | null;
  upload_status: string;
  publication_status: string;
  created_at: string;
  updated_at: string;
};

type UploadSessionRow = {
  id: string;
  storage_key: string;
  creator_uid: string;
  expected_size: number;
  expected_chunks: number;
  chunk_size: number;
  reserved_bytes: number;
  status: string;
  expires_at: string;
};

export class D1MediaStorageAdapter implements MediaStorageAdapter {
  private readonly db: D1DatabaseLike;

  constructor(db: D1DatabaseLike) {
    this.db = db;
  }

  private async ensureUsageRow(): Promise<void> {
    const now = new Date().toISOString();
    await this.db
      .prepare(
        `INSERT OR IGNORE INTO media_storage_usage (id, quota_bytes, used_bytes, reserved_bytes, updated_at)
         VALUES (1, ?1, 0, 0, ?2)`
      )
      .bind(D1_MEDIA_QUOTA_BYTES, now)
      .run();
  }

  async getQuotaSummary(): Promise<MediaQuotaSummary> {
    await this.ensureUsageRow();
    const row = await this.db
      .prepare(`SELECT quota_bytes, used_bytes, reserved_bytes FROM media_storage_usage WHERE id = 1`)
      .first<{ quota_bytes: number; used_bytes: number; reserved_bytes: number }>();

    const quotaBytes = row?.quota_bytes ?? D1_MEDIA_QUOTA_BYTES;
    const usedBytes = Math.max(0, row?.used_bytes ?? 0);
    const reservedBytes = Math.max(0, row?.reserved_bytes ?? 0);
    const remainingBytes = Math.max(0, quotaBytes - usedBytes - reservedBytes);
    return {
      quotaBytes,
      usedBytes,
      reservedBytes,
      remainingBytes,
      maxFileBytes: D1_MEDIA_MAX_FILE_BYTES,
      chunkSizeBytes: D1_MEDIA_CHUNK_BYTES,
      isFull: remainingBytes <= 0,
    };
  }

  async createUploadSession(input: UploadSessionInitInput): Promise<UploadSessionInitResult> {
    if (!Number.isSafeInteger(input.totalSize) || input.totalSize < 1 || input.totalSize > D1_MEDIA_MAX_FILE_BYTES) {
      throw new MediaStorageError(
        `Files must be between 1 byte and ${Math.round(D1_MEDIA_MAX_FILE_BYTES / (1024 * 1024))} MiB.`,
        413,
        'MEDIA_SIZE_LIMIT'
      );
    }

    await this.ensureUsageRow();
    const now = new Date().toISOString();
    const expiresAt = new Date(Date.now() + UPLOAD_SESSION_TTL_MS).toISOString();

    const reserveRes = await this.db
      .prepare(
        `UPDATE media_storage_usage
         SET reserved_bytes = reserved_bytes + ?1, updated_at = ?2
         WHERE id = 1 AND (used_bytes + reserved_bytes + ?1) <= quota_bytes`
      )
      .bind(input.totalSize, now)
      .run();

    const reservedChanges = Number(reserveRes.meta?.changes ?? 0);
    if (reservedChanges < 1) {
      throw new MediaStorageError(
        'Free media storage is full. Remove unused media before uploading more.',
        507,
        'MEDIA_QUOTA_EXCEEDED'
      );
    }

    const sessionId = crypto.randomUUID();
    const expectedChunks = Math.ceil(input.totalSize / D1_MEDIA_CHUNK_BYTES);
    const kind = inferManagedAttachmentKind(input.contentType, input.safeFilename);

    try {
      await this.db
        .prepare(
          `INSERT INTO media_objects (
             id, storage_key, original_filename, safe_filename, content_type, file_extension,
             kind, total_size, chunk_count, chunk_size, sha256, creator_uid, creator_email,
             upload_status, publication_status, created_at, updated_at
           ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, '', ?11, ?12, 'pending', 'draft', ?13, ?13)`
        )
        .bind(
          sessionId,
          input.key,
          input.originalFilename,
          input.safeFilename,
          input.contentType,
          input.fileExtension,
          kind,
          input.totalSize,
          expectedChunks,
          D1_MEDIA_CHUNK_BYTES,
          input.creatorUid,
          input.creatorEmail ?? null,
          now
        )
        .run();

      await this.db
        .prepare(
          `INSERT INTO media_upload_sessions (
             id, storage_key, creator_uid, expected_size, expected_chunks, chunk_size,
             reserved_bytes, status, created_at, updated_at, expires_at
           ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?4, 'open', ?7, ?7, ?8)`
        )
        .bind(
          sessionId,
          input.key,
          input.creatorUid,
          input.totalSize,
          expectedChunks,
          D1_MEDIA_CHUNK_BYTES,
          now,
          expiresAt
        )
        .run();

      const quota = await this.getQuotaSummary();
      return {
        sessionId,
        storageKey: input.key,
        chunkSizeBytes: D1_MEDIA_CHUNK_BYTES,
        expectedChunks,
        quota,
      };
    } catch (error) {
      await this.db
        .prepare(
          `UPDATE media_storage_usage
           SET reserved_bytes = CASE WHEN reserved_bytes >= ?1 THEN reserved_bytes - ?1 ELSE 0 END,
               updated_at = ?2
           WHERE id = 1`
        )
        .bind(input.totalSize, new Date().toISOString())
        .run();
      throw error;
    }
  }

  async uploadChunk(input: {
    sessionId: string;
    creatorUid: string;
    chunkIndex: number;
    bytes: Uint8Array;
    expectedSha256?: string;
  }): Promise<{ idempotent: boolean; chunkIndex: number; byteLength: number; sha256: string }> {
    const session = await this.db
      .prepare(`SELECT * FROM media_upload_sessions WHERE id = ?1`)
      .bind(input.sessionId)
      .first<UploadSessionRow>();

    if (!session || session.creator_uid !== input.creatorUid) {
      throw new MediaStorageError('Upload session not found.', 404, 'UPLOAD_SESSION_NOT_FOUND');
    }
    if (session.status !== 'open') {
      throw new MediaStorageError('Upload session is no longer open.', 409, 'UPLOAD_SESSION_CLOSED');
    }
    if (new Date(session.expires_at).getTime() < Date.now()) {
      throw new MediaStorageError('Upload session has expired.', 410, 'UPLOAD_SESSION_EXPIRED');
    }
    if (!Number.isSafeInteger(input.chunkIndex) || input.chunkIndex < 0 || input.chunkIndex >= session.expected_chunks) {
      throw new MediaStorageError('Invalid chunk index.', 400, 'INVALID_CHUNK_INDEX');
    }
    if (input.bytes.byteLength < 1 || input.bytes.byteLength > session.chunk_size) {
      throw new MediaStorageError('Chunk exceeds maximum allowed D1 chunk size.', 413, 'CHUNK_TOO_LARGE');
    }

    const expectedLength =
      input.chunkIndex < session.expected_chunks - 1
        ? session.chunk_size
        : session.expected_size - input.chunkIndex * session.chunk_size;

    if (input.bytes.byteLength !== expectedLength) {
      throw new MediaStorageError('Chunk byte length does not match expected size.', 400, 'CHUNK_LENGTH_MISMATCH');
    }

    const actualSha = await sha256Hex(input.bytes);
    if (input.expectedSha256 && input.expectedSha256.toLowerCase() !== actualSha) {
      throw new MediaStorageError('Chunk integrity verification failed.', 400, 'CHUNK_CORRUPTED');
    }

    const existingChunk = await this.db
      .prepare(`SELECT byte_length, sha256 FROM media_chunks WHERE media_id = ?1 AND chunk_index = ?2`)
      .bind(input.sessionId, input.chunkIndex)
      .first<{ byte_length: number; sha256: string }>();

    if (existingChunk) {
      if (existingChunk.byte_length === input.bytes.byteLength && existingChunk.sha256 === actualSha) {
        return {
          idempotent: true,
          chunkIndex: input.chunkIndex,
          byteLength: input.bytes.byteLength,
          sha256: actualSha,
        };
      }
      throw new MediaStorageError('Conflicting chunk data for an existing chunk index.', 409, 'CHUNK_CONFLICT');
    }

    const blobCopy = new Uint8Array(input.bytes.byteLength);
    blobCopy.set(input.bytes);

    await this.db
      .prepare(
        `INSERT INTO media_chunks (media_id, chunk_index, byte_length, sha256, data, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6)`
      )
      .bind(input.sessionId, input.chunkIndex, blobCopy.byteLength, actualSha, blobCopy, new Date().toISOString())
      .run();

    return {
      idempotent: false,
      chunkIndex: input.chunkIndex,
      byteLength: blobCopy.byteLength,
      sha256: actualSha,
    };
  }

  async finalizeUpload(input: {
    sessionId: string;
    creatorUid: string;
    expectedSha256?: string;
  }): Promise<{ key: string; size: number; etag: string; quota: MediaQuotaSummary }> {
    const session = await this.db
      .prepare(`SELECT * FROM media_upload_sessions WHERE id = ?1`)
      .bind(input.sessionId)
      .first<UploadSessionRow>();

    if (!session || session.creator_uid !== input.creatorUid) {
      throw new MediaStorageError('Upload session not found.', 404, 'UPLOAD_SESSION_NOT_FOUND');
    }
    if (session.status !== 'open') {
      throw new MediaStorageError('Upload session is already closed.', 409, 'UPLOAD_SESSION_CLOSED');
    }
    if (new Date(session.expires_at).getTime() < Date.now()) {
      throw new MediaStorageError('Upload session has expired.', 410, 'UPLOAD_SESSION_EXPIRED');
    }

    const stats = await this.db
      .prepare(
        `SELECT COUNT(*) AS chunk_count, COALESCE(SUM(byte_length), 0) AS total_bytes
         FROM media_chunks WHERE media_id = ?1`
      )
      .bind(input.sessionId)
      .first<{ chunk_count: number; total_bytes: number }>();

    if (
      !stats ||
      stats.chunk_count !== session.expected_chunks ||
      stats.total_bytes !== session.expected_size
    ) {
      throw new MediaStorageError(
        'Upload is incomplete. Missing one or more required binary chunks.',
        409,
        'UPLOAD_INCOMPLETE'
      );
    }

    const chunkHashes = await this.db
      .prepare(`SELECT chunk_index, sha256 FROM media_chunks WHERE media_id = ?1 ORDER BY chunk_index ASC`)
      .bind(input.sessionId)
      .all<{ chunk_index: number; sha256: string }>();

    const rows = chunkHashes.results ?? [];
    for (let i = 0; i < session.expected_chunks; i++) {
      if (rows[i]?.chunk_index !== i) {
        throw new MediaStorageError('Upload chunks are out of sequence or missing.', 409, 'UPLOAD_INCOMPLETE');
      }
    }

    const signatureRow = await this.db
      .prepare(
        `SELECT o.content_type, c.data
         FROM media_objects o
         INNER JOIN media_chunks c ON c.media_id = o.id AND c.chunk_index = 0
         WHERE o.id = ?1 AND o.creator_uid = ?2 AND o.upload_status = 'pending'
         LIMIT 1`
      )
      .bind(input.sessionId, input.creatorUid)
      .first<{ content_type: string; data: unknown }>();

    let signatureValid = false;
    try {
      signatureValid = Boolean(
        signatureRow &&
        hasValidManagedMediaSignature(signatureRow.content_type, toUint8Array(signatureRow.data))
      );
    } catch {
      signatureValid = false;
    }
    if (!signatureValid) {
      await this.abortUpload(input.sessionId, input.creatorUid);
      throw new MediaStorageError(
        'Uploaded file contents do not match the declared media type.',
        415,
        'MEDIA_SIGNATURE_MISMATCH'
      );
    }

    const manifest = rows.map((r) => `${r.chunk_index}:${r.sha256}`).join('|');
    const etag = input.expectedSha256
      ? input.expectedSha256.toLowerCase()
      : await sha256Hex(new TextEncoder().encode(manifest));

    const now = new Date().toISOString();

    // D1 batch is transactional. Claim the open session first, complete the
    // pending object second, and increment quota only when the immediately
    // preceding object update changed exactly one row. The session claim also
    // verifies that both the pending object and usage singleton exist, so a
    // successful first claim cannot leave an intermediate finalizing state.
    const [sessionClaim, objectClaim, usageClaim] = await this.db.batch([
      this.db.prepare(
        `UPDATE media_upload_sessions
         SET status = 'finalized', updated_at = ?1
         WHERE id = ?2 AND creator_uid = ?3 AND status = 'open' AND expires_at > ?4
           AND EXISTS (
             SELECT 1 FROM media_objects
             WHERE id = ?2 AND creator_uid = ?3 AND upload_status = 'pending'
           )
           AND EXISTS (SELECT 1 FROM media_storage_usage WHERE id = 1)`
      ).bind(now, input.sessionId, input.creatorUid, now),
      this.db.prepare(
        `UPDATE media_objects
         SET upload_status = 'completed', sha256 = ?1, updated_at = ?2
         WHERE id = ?3 AND creator_uid = ?4 AND upload_status = 'pending'
           AND EXISTS (
             SELECT 1 FROM media_upload_sessions
             WHERE id = ?3 AND creator_uid = ?4 AND status = 'finalized'
           )`
      ).bind(etag, now, input.sessionId, input.creatorUid),
      this.db.prepare(
        `UPDATE media_storage_usage
         SET used_bytes = used_bytes + ?1,
             reserved_bytes = CASE WHEN reserved_bytes >= ?1 THEN reserved_bytes - ?1 ELSE 0 END,
             updated_at = ?2
         WHERE id = 1 AND changes() = 1
           AND EXISTS (
             SELECT 1 FROM media_upload_sessions
             WHERE id = ?3 AND creator_uid = ?4 AND status = 'finalized'
           )
           AND EXISTS (
             SELECT 1 FROM media_objects
             WHERE id = ?3 AND creator_uid = ?4 AND upload_status = 'completed' AND sha256 = ?5
           )`
      ).bind(session.reserved_bytes, now, input.sessionId, input.creatorUid, etag),
    ]);
    if (
      Number(sessionClaim.meta?.changes ?? 0) !== 1 ||
      Number(objectClaim.meta?.changes ?? 0) !== 1 ||
      Number(usageClaim.meta?.changes ?? 0) !== 1
    ) {
      throw new MediaStorageError('Upload session expired or was already finalized.', 409, 'UPLOAD_SESSION_CLOSED');
    }

    const quota = await this.getQuotaSummary();
    return {
      key: session.storage_key,
      size: session.expected_size,
      etag,
      quota,
    };
  }

  async abortUpload(sessionId: string, creatorUid: string): Promise<void> {
    const session = await this.db
      .prepare(`SELECT * FROM media_upload_sessions WHERE id = ?1`)
      .bind(sessionId)
      .first<UploadSessionRow>();

    if (!session || session.creator_uid !== creatorUid) return;

    const now = new Date().toISOString();
    await this.db.prepare(`DELETE FROM media_chunks WHERE media_id = ?1`).bind(sessionId).run();
    await this.db
      .prepare(`DELETE FROM media_objects WHERE id = ?1 AND upload_status = 'pending'`)
      .bind(sessionId)
      .run();

    if (session.status === 'open') {
      await this.db
        .prepare(`UPDATE media_upload_sessions SET status = 'aborted', updated_at = ?1 WHERE id = ?2`)
        .bind(now, sessionId)
        .run();
      await this.db
        .prepare(
          `UPDATE media_storage_usage
           SET reserved_bytes = CASE WHEN reserved_bytes >= ?1 THEN reserved_bytes - ?1 ELSE 0 END,
               updated_at = ?2
           WHERE id = 1`
        )
        .bind(session.reserved_bytes, now)
        .run();
    }
  }

  async put(
    key: string,
    value: ReadableStream<Uint8Array> | ArrayBuffer | Uint8Array,
    options?: {
      httpMetadata?: { contentType?: string; contentDisposition?: string; cacheControl?: string };
      customMetadata?: Record<string, string>;
    }
  ): Promise<{ key: string; size: number; etag?: string }> {
    const bytes =
      value instanceof Uint8Array
        ? value
        : value instanceof ArrayBuffer
          ? new Uint8Array(value)
          : await readStreamToBytes(value, D1_MEDIA_MAX_FILE_BYTES);

    if (bytes.byteLength < 1 || bytes.byteLength > D1_MEDIA_MAX_FILE_BYTES) {
      throw new MediaStorageError(
        `Files must be between 1 byte and ${Math.round(D1_MEDIA_MAX_FILE_BYTES / (1024 * 1024))} MiB.`,
        413,
        'MEDIA_SIZE_LIMIT'
      );
    }

    const parts = key.split('/');
    const creatorUid = options?.customMetadata?.uploadedByUid || parts[1] || 'system';
    const rawLeaf = parts[parts.length - 1] || 'media-file';
    const safeFilename = rawLeaf.replace(/^[a-f0-9-]{36}-/i, '') || rawLeaf;
    const originalFilename = options?.customMetadata?.originalName || safeFilename;
    const extMatch = safeFilename.match(/\.([A-Za-z0-9]+)$/);
    const fileExtension = extMatch ? extMatch[1].toLowerCase() : '';
    const contentType = options?.httpMetadata?.contentType || 'application/octet-stream';

    const session = await this.createUploadSession({
      key,
      originalFilename,
      safeFilename,
      contentType,
      fileExtension,
      totalSize: bytes.byteLength,
      creatorUid,
      creatorEmail: options?.customMetadata?.uploadedByEmail,
    });

    try {
      for (let i = 0; i < session.expectedChunks; i++) {
        const start = i * session.chunkSizeBytes;
        const end = Math.min(bytes.byteLength, start + session.chunkSizeBytes);
        await this.uploadChunk({
          sessionId: session.sessionId,
          creatorUid,
          chunkIndex: i,
          bytes: bytes.subarray(start, end),
        });
      }
      const finalized = await this.finalizeUpload({
        sessionId: session.sessionId,
        creatorUid,
      });
      return {
        key: finalized.key,
        size: finalized.size,
        etag: finalized.etag,
      };
    } catch (error) {
      await this.abortUpload(session.sessionId, creatorUid);
      throw error;
    }
  }

  async head(key: string): Promise<MediaObjectMetadata | null> {
    const row = await this.db
      .prepare(
        `SELECT id, storage_key, safe_filename, content_type, total_size, sha256, creator_uid, creator_email, created_at
         FROM media_objects
         WHERE storage_key = ?1 AND upload_status = 'completed' AND deleted_at IS NULL
         LIMIT 1`
      )
      .bind(key)
      .first<MediaObjectRow>();

    if (!row) return null;
    return {
      key: row.storage_key,
      size: row.total_size,
      etag: row.sha256 || undefined,
      uploaded: new Date(row.created_at),
      httpMetadata: {
        contentType: row.content_type,
      },
      customMetadata: {
        uploadedByUid: row.creator_uid,
        ...(row.creator_email ? { uploadedByEmail: row.creator_email } : {}),
        originalName: row.safe_filename,
      },
    };
  }

  async get(
    key: string,
    options?: { range?: { offset: number; length: number } }
  ): Promise<MediaObjectBody | null> {
    const row = await this.db
      .prepare(
        `SELECT id, storage_key, safe_filename, content_type, total_size, chunk_count, chunk_size, sha256, creator_uid, creator_email, created_at
         FROM media_objects
         WHERE storage_key = ?1 AND upload_status = 'completed' AND deleted_at IS NULL
         LIMIT 1`
      )
      .bind(key)
      .first<MediaObjectRow>();

    if (!row) return null;

    const offset = options?.range ? Math.max(0, options.range.offset) : 0;
    const length = options?.range
      ? Math.max(0, Math.min(options.range.length, row.total_size - offset))
      : row.total_size;

    if (offset >= row.total_size || length <= 0) {
      return null;
    }

    const startChunk = Math.floor(offset / row.chunk_size);
    const endChunk = Math.floor((offset + length - 1) / row.chunk_size);

    const chunkRows = await this.db
      .prepare(
        `SELECT chunk_index, data
         FROM media_chunks
         WHERE media_id = ?1 AND chunk_index >= ?2 AND chunk_index <= ?3
         ORDER BY chunk_index ASC`
      )
      .bind(row.id, startChunk, endChunk)
      .all<{ chunk_index: number; data: unknown }>();

    const chunks = chunkRows.results ?? [];
    if (chunks.length !== endChunk - startChunk + 1) {
      throw new MediaStorageError('One or more binary chunks could not be read from D1.', 503, 'MEDIA_CHUNK_MISSING');
    }

    const slices: Uint8Array[] = [];
    for (const chunk of chunks) {
      const bytes = toUint8Array(chunk.data);
      const chunkStartByte = chunk.chunk_index * row.chunk_size;
      const sliceStart = Math.max(0, offset - chunkStartByte);
      const sliceEnd = Math.min(bytes.byteLength, offset + length - chunkStartByte);
      if (sliceEnd > sliceStart) {
        slices.push(bytes.subarray(sliceStart, sliceEnd));
      }
    }

    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const slice of slices) {
          controller.enqueue(slice);
        }
        controller.close();
      },
    });

    return {
      key: row.storage_key,
      size: row.total_size,
      etag: row.sha256 || undefined,
      uploaded: new Date(row.created_at),
      httpMetadata: {
        contentType: row.content_type,
      },
      customMetadata: {
        uploadedByUid: row.creator_uid,
        ...(row.creator_email ? { uploadedByEmail: row.creator_email } : {}),
        originalName: row.safe_filename,
      },
      body,
      ...(options?.range ? { range: { offset, length } } : {}),
    };
  }

  async delete(key: string): Promise<void> {
    const row = await this.db
      .prepare(
        `SELECT id, total_size, upload_status
         FROM media_objects
         WHERE storage_key = ?1 AND deleted_at IS NULL
         LIMIT 1`
      )
      .bind(key)
      .first<{ id: string; total_size: number; upload_status: string }>();

    if (!row) return;

    const now = new Date().toISOString();
    await this.db.prepare(`DELETE FROM media_chunks WHERE media_id = ?1`).bind(row.id).run();
    await this.db
      .prepare(`UPDATE media_objects SET upload_status = 'deleted', deleted_at = ?1, updated_at = ?1 WHERE id = ?2`)
      .bind(now, row.id)
      .run();

    if (row.upload_status === 'completed') {
      await this.db
        .prepare(
          `UPDATE media_storage_usage
           SET used_bytes = CASE WHEN used_bytes >= ?1 THEN used_bytes - ?1 ELSE 0 END,
               updated_at = ?2
           WHERE id = 1`
        )
        .bind(row.total_size, now)
        .run();
    } else if (row.upload_status === 'pending') {
      await this.db
        .prepare(
          `UPDATE media_storage_usage
           SET reserved_bytes = CASE WHEN reserved_bytes >= ?1 THEN reserved_bytes - ?1 ELSE 0 END,
               updated_at = ?2
           WHERE id = 1`
        )
        .bind(row.total_size, now)
        .run();
    }
  }

  async list(options?: { prefix?: string; limit?: number; cursor?: string }): Promise<{
    objects: MediaObjectMetadata[];
    truncated: boolean;
    cursor?: string;
  }> {
    const limit = Math.max(1, Math.min(500, options?.limit ?? 200));
    const prefix = options?.prefix ?? '';
    const likePattern = prefix ? `${prefix}%` : '%';

    const res = await this.db
      .prepare(
        `SELECT storage_key, safe_filename, content_type, total_size, sha256, creator_uid, creator_email, created_at
         FROM media_objects
         WHERE upload_status = 'completed' AND deleted_at IS NULL AND storage_key LIKE ?1
         ORDER BY created_at DESC
         LIMIT ?2`
      )
      .bind(likePattern, limit + 1)
      .all<MediaObjectRow>();

    const rows = res.results ?? [];
    const truncated = rows.length > limit;
    const objects = rows.slice(0, limit).map((row) => ({
      key: row.storage_key,
      size: row.total_size,
      etag: row.sha256 || undefined,
      uploaded: new Date(row.created_at),
      httpMetadata: { contentType: row.content_type },
      customMetadata: {
        uploadedByUid: row.creator_uid,
        ...(row.creator_email ? { uploadedByEmail: row.creator_email } : {}),
        originalName: row.safe_filename,
      },
    }));

    return { objects, truncated };
  }
}
