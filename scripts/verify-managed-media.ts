import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  getManagedMediaKeyFromUrl,
  inferManagedAttachmentKind,
  managedMediaUrl,
  MAX_MANAGED_ATTACHMENTS,
  MAX_MANAGED_MEDIA_BYTES,
  MANAGED_MEDIA_CHUNK_BYTES,
  safeManagedAttachments,
} from '../web/lib/managedContentAttachments';
import {
  D1_MEDIA_CHUNK_BYTES,
  D1_MEDIA_MAX_FILE_BYTES,
  D1_MEDIA_QUOTA_BYTES,
  D1MediaStorageAdapter,
  hasValidManagedMediaSignature,
  MediaStorageError,
} from '../web/lib/d1MediaStorage';
import { getMediaStorage } from '../web/lib/mediaBucket';
import type { D1DatabaseLike, D1PreparedStatementLike, D1Result } from '../web/lib/analytics/types';

function sourceHasExactToken(source: string, expected: string): boolean {
  const tokens = new Set(source.match(/[a-z0-9.-]+/gi) ?? []);
  return tokens.has(expected.toLowerCase());
}

const uid = 'EOEsG9lRroa5NjqAnGLSOU8VWi93';
const uuid = '123e4567-e89b-12d3-a456-426614174000';
const key = 'school/' + uid + '/' + uuid + '-lesson-notes.pdf';
const url = managedMediaUrl(key);

assert.equal(url, '/api/media/' + key.split('/').map(encodeURIComponent).join('/'));
assert.equal(getManagedMediaKeyFromUrl(url), key);
assert.equal(getManagedMediaKeyFromUrl('/api/media/not-a-valid-key'), null);
assert.equal(inferManagedAttachmentKind('application/pdf'), 'pdf');
assert.equal(inferManagedAttachmentKind('video/quicktime'), 'video');
assert.equal(inferManagedAttachmentKind('audio/mpeg'), 'audio');
assert.equal(inferManagedAttachmentKind('image/webp'), 'image');
assert.equal(MAX_MANAGED_ATTACHMENTS, 20);
assert.equal(MAX_MANAGED_MEDIA_BYTES, 20 * 1024 * 1024);
assert.equal(MANAGED_MEDIA_CHUNK_BYTES, 1_500_000);
assert.equal(D1_MEDIA_CHUNK_BYTES, 1_500_000);
assert.equal(D1_MEDIA_MAX_FILE_BYTES, 20 * 1024 * 1024);
assert.equal(D1_MEDIA_QUOTA_BYTES, 400 * 1024 * 1024);

const signatureFixtures: Array<[string, Uint8Array]> = [
  ['image/jpeg', Uint8Array.from([0xff, 0xd8, 0xff, 0x00])],
  ['image/png', Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])],
  ['image/webp', Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50])],
  ['image/gif', new TextEncoder().encode('GIF89a')],
  ['video/mp4', Uint8Array.from([0, 0, 0, 0, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d])],
  ['video/quicktime', Uint8Array.from([0, 0, 0, 0, 0x66, 0x74, 0x79, 0x70, 0x71, 0x74, 0x20, 0x20])],
  ['video/webm', Uint8Array.from([0x1a, 0x45, 0xdf, 0xa3, 0x00])],
  ['audio/mpeg', new TextEncoder().encode('ID3')],
  ['audio/mp4', Uint8Array.from([0, 0, 0, 0, 0x66, 0x74, 0x79, 0x70, 0x4d, 0x34, 0x41, 0x20])],
  ['audio/ogg', new TextEncoder().encode('OggS')],
  ['audio/wav', new TextEncoder().encode('RIFF0000WAVE')],
  ['audio/webm', Uint8Array.from([0x1a, 0x45, 0xdf, 0xa3, 0x00])],
  ['application/pdf', new TextEncoder().encode('%PDF-1.7')],
  ['application/msword', Uint8Array.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])],
  ['application/vnd.ms-excel', Uint8Array.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])],
  ['application/vnd.ms-powerpoint', Uint8Array.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])],
  ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', Uint8Array.from([0x50, 0x4b, 0x03, 0x04])],
  ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', Uint8Array.from([0x50, 0x4b, 0x03, 0x04])],
  ['application/vnd.openxmlformats-officedocument.presentationml.presentation', Uint8Array.from([0x50, 0x4b, 0x03, 0x04])],
  ['text/plain', new TextEncoder().encode('Plain text file\n')],
  ['text/csv', new TextEncoder().encode('name,score\nA,10\n')],
];
for (const [contentType, header] of signatureFixtures) {
  assert.equal(hasValidManagedMediaSignature(contentType, header), true, `valid ${contentType} signature`);
}
assert.equal(hasValidManagedMediaSignature('application/pdf', new TextEncoder().encode('<html>')), false);
assert.equal(hasValidManagedMediaSignature('image/png', new TextEncoder().encode('%PDF-')), false);
assert.equal(hasValidManagedMediaSignature('text/plain', Uint8Array.from([0x61, 0x00, 0x62])), false);

const normalized = safeManagedAttachments([{
  id: 'lesson-file',
  label: 'Lesson PDF',
  url,
  storageKey: key,
  contentType: 'application/pdf',
  kind: 'pdf',
  size: 1024,
}]);
assert.equal(normalized.length, 1);
assert.equal(normalized[0].storageKey, key);
assert.equal(normalized[0].kind, 'pdf');
assert.equal(normalized[0].size, 1024);
assert.deepEqual(safeManagedAttachments([{ label: 'Bad link', url: 'javascript:alert(1)' }]), []);
assert.deepEqual(safeManagedAttachments(Array.from({ length: 21 }, (_, index) => ({
  label: 'file ' + index,
  url: '/files/' + index + '.pdf',
}))), []);

/**
 * In-memory D1 SQL simulator for media_objects, media_chunks, media_upload_sessions,
 * and media_storage_usage, preserving binary Uint8Array BLOBs.
 */
class MockMediaD1 implements D1DatabaseLike {
  objects = new Map<string, Record<string, unknown>>();
  chunks = new Map<string, { media_id: string; chunk_index: number; byte_length: number; sha256: string; data: Uint8Array; created_at: string }>();
  sessions = new Map<string, Record<string, unknown>>();
  usage = { id: 1, quota_bytes: D1_MEDIA_QUOTA_BYTES, used_bytes: 0, reserved_bytes: 0, updated_at: '' };
  lastStatementChanges = 0;

  constructor(quotaBytes = D1_MEDIA_QUOTA_BYTES) {
    this.usage.quota_bytes = quotaBytes;
  }

  prepare(query: string): D1PreparedStatementLike {
    const db = this;
    let params: unknown[] = [];
    const stmt: D1PreparedStatementLike = {
      bind(...values: unknown[]) {
        params = values;
        return stmt;
      },
      async first<T = Record<string, unknown>>() {
        const res = await stmt.all<T>();
        return res.results[0] ?? null;
      },
      async run(): Promise<D1Result> {
        const q = query.replace(/\s+/g, ' ').trim();
        if (q.startsWith('INSERT OR IGNORE INTO media_storage_usage')) {
          return { success: true, results: [], meta: { changes: 0 } };
        }
        if (q.includes('SET reserved_bytes = reserved_bytes + ?1')) {
          const add = Number(params[0]);
          if (db.usage.used_bytes + db.usage.reserved_bytes + add <= db.usage.quota_bytes) {
            db.usage.reserved_bytes += add;
            db.usage.updated_at = String(params[1]);
            return { success: true, results: [], meta: { changes: 1 } };
          }
          return { success: true, results: [], meta: { changes: 0 } };
        }
        if (q.includes('SET reserved_bytes = CASE WHEN reserved_bytes >= ?1')) {
          const sub = Number(params[0]);
          db.usage.reserved_bytes = db.usage.reserved_bytes >= sub ? db.usage.reserved_bytes - sub : 0;
          db.usage.updated_at = String(params[1]);
          return { success: true, results: [], meta: { changes: 1 } };
        }
        if (q.startsWith('UPDATE media_storage_usage SET used_bytes = used_bytes + ?1,')) {
          const [amount, updatedAt, sessionId, creatorUid, etag] = params;
          const session = db.sessions.get(String(sessionId));
          const object = db.objects.get(String(sessionId));
          const allowed = db.lastStatementChanges === 1
            && db.usage.id === 1
            && session?.creator_uid === creatorUid
            && session?.status === 'finalized'
            && object?.creator_uid === creatorUid
            && object?.upload_status === 'completed'
            && object?.sha256 === etag;
          if (allowed) {
            const amt = Number(amount);
            db.usage.used_bytes += amt;
            db.usage.reserved_bytes = db.usage.reserved_bytes >= amt ? db.usage.reserved_bytes - amt : 0;
            db.usage.updated_at = String(updatedAt);
          }
          return { success: true, results: [], meta: { changes: allowed ? 1 : 0 } };
        }
        if (q.includes('SET used_bytes = used_bytes + ?1')) {
          const amt = Number(params[0]);
          db.usage.used_bytes += amt;
          db.usage.reserved_bytes = db.usage.reserved_bytes >= amt ? db.usage.reserved_bytes - amt : 0;
          db.usage.updated_at = String(params[1]);
          return { success: true, results: [], meta: { changes: 1 } };
        }
        if (q.includes('SET used_bytes = CASE WHEN used_bytes >= ?1')) {
          const amt = Number(params[0]);
          db.usage.used_bytes = db.usage.used_bytes >= amt ? db.usage.used_bytes - amt : 0;
          db.usage.updated_at = String(params[1]);
          return { success: true, results: [], meta: { changes: 1 } };
        }
        if (q.startsWith('INSERT INTO media_objects')) {
          const [id, storage_key, original_filename, safe_filename, content_type, file_extension, kind, total_size, chunk_count, chunk_size, creator_uid, creator_email, created_at] = params;
          db.objects.set(String(id), {
            id, storage_key, original_filename, safe_filename, content_type, file_extension, kind,
            total_size, chunk_count, chunk_size, sha256: '', creator_uid, creator_email,
            upload_status: 'pending', publication_status: 'draft', created_at, updated_at: created_at, deleted_at: null,
          });
          return { success: true, results: [], meta: { changes: 1 } };
        }
        if (q.startsWith('INSERT INTO media_upload_sessions')) {
          const [id, storage_key, creator_uid, expected_size, expected_chunks, chunk_size, created_at, expires_at] = params;
          db.sessions.set(String(id), {
            id, storage_key, creator_uid, expected_size, expected_chunks, chunk_size,
            reserved_bytes: expected_size, status: 'open', created_at, updated_at: created_at, expires_at,
          });
          return { success: true, results: [], meta: { changes: 1 } };
        }
        if (q.startsWith('INSERT INTO media_chunks')) {
          const [media_id, chunk_index, byte_length, sha256, data, created_at] = params;
          const k = `${media_id}:${chunk_index}`;
          db.chunks.set(k, {
            media_id: String(media_id),
            chunk_index: Number(chunk_index),
            byte_length: Number(byte_length),
            sha256: String(sha256),
            data: new Uint8Array(data as Uint8Array),
            created_at: String(created_at),
          });
          return { success: true, results: [], meta: { changes: 1 } };
        }
        if (q.startsWith("UPDATE media_objects SET upload_status = 'completed'")) {
          const [sha256, updated_at, id, creatorUid] = params;
          const obj = db.objects.get(String(id));
          const session = db.sessions.get(String(id));
          const allowed = Boolean(obj
            && obj.creator_uid === creatorUid
            && obj.upload_status === 'pending'
            && session?.creator_uid === creatorUid
            && session?.status === 'finalized');
          if (allowed && obj) {
            obj.upload_status = 'completed';
            obj.sha256 = sha256;
            obj.updated_at = updated_at;
          }
          return { success: true, results: [], meta: { changes: allowed ? 1 : 0 } };
        }
        if (q.startsWith("UPDATE media_upload_sessions SET status = 'finalized'")) {
          const [updated_at, id, creatorUid, now] = params;
          const s = db.sessions.get(String(id));
          const obj = db.objects.get(String(id));
          const allowed = Boolean(s
            && s.creator_uid === creatorUid
            && s.status === 'open'
            && Date.parse(String(s.expires_at)) > Date.parse(String(now))
            && obj?.creator_uid === creatorUid
            && obj?.upload_status === 'pending'
            && db.usage.id === 1);
          if (allowed && s) { s.status = 'finalized'; s.updated_at = updated_at; }
          return { success: true, results: [], meta: { changes: allowed ? 1 : 0 } };
        }
        if (q.startsWith("UPDATE media_upload_sessions SET status = 'aborted'")) {
          const [updated_at, id] = params;
          const s = db.sessions.get(String(id));
          if (s) { s.status = 'aborted'; s.updated_at = updated_at; }
          return { success: true, results: [], meta: { changes: s ? 1 : 0 } };
        }
        if (q.startsWith('DELETE FROM media_chunks WHERE media_id = ?1')) {
          const mid = String(params[0]);
          for (const k of Array.from(db.chunks.keys())) {
            if (k.startsWith(mid + ':')) db.chunks.delete(k);
          }
          return { success: true, results: [], meta: { changes: 1 } };
        }
        if (q.startsWith("DELETE FROM media_objects WHERE id = ?1 AND upload_status = 'pending'")) {
          const obj = db.objects.get(String(params[0]));
          if (obj && obj.upload_status === 'pending') db.objects.delete(String(params[0]));
          return { success: true, results: [], meta: { changes: 1 } };
        }
        if (q.startsWith("UPDATE media_objects SET upload_status = 'deleted'")) {
          const [deleted_at, id] = params;
          const obj = db.objects.get(String(id));
          if (obj) { obj.upload_status = 'deleted'; obj.deleted_at = deleted_at; obj.updated_at = deleted_at; }
          return { success: true, results: [], meta: { changes: obj ? 1 : 0 } };
        }
        return { success: true, results: [], meta: { changes: 0 } };
      },
      async all<T = Record<string, unknown>>(): Promise<D1Result<T>> {
        const q = query.replace(/\s+/g, ' ').trim();
        if (q.startsWith('SELECT quota_bytes, used_bytes, reserved_bytes FROM media_storage_usage')) {
          return { success: true, results: [{ ...db.usage } as unknown as T] };
        }
        if (q.startsWith('SELECT * FROM media_upload_sessions WHERE id = ?1')) {
          const s = db.sessions.get(String(params[0]));
          return { success: true, results: s ? [s as unknown as T] : [] };
        }
        if (q.startsWith('SELECT o.content_type, c.data FROM media_objects o INNER JOIN media_chunks c')) {
          const object = db.objects.get(String(params[0]));
          const chunk = db.chunks.get(String(params[0]) + ':0');
          const creatorMatches = object?.creator_uid === params[1] && object?.upload_status === 'pending';
          return {
            success: true,
            results: creatorMatches && chunk
              ? [{ content_type: object?.content_type, data: chunk.data } as unknown as T]
              : [],
          };
        }
        if (q.startsWith('SELECT byte_length, sha256 FROM media_chunks WHERE media_id = ?1 AND chunk_index = ?2')) {
          const c = db.chunks.get(`${params[0]}:${params[1]}`);
          return { success: true, results: c ? [{ byte_length: c.byte_length, sha256: c.sha256 } as unknown as T] : [] };
        }
        if (q.startsWith('SELECT COUNT(*) AS chunk_count')) {
          const mid = String(params[0]);
          const list = Array.from(db.chunks.values()).filter((c) => c.media_id === mid);
          const total_bytes = list.reduce((sum, c) => sum + c.byte_length, 0);
          return { success: true, results: [{ chunk_count: list.length, total_bytes } as unknown as T] };
        }
        if (q.startsWith('SELECT chunk_index, sha256 FROM media_chunks WHERE media_id = ?1')) {
          const mid = String(params[0]);
          const list = Array.from(db.chunks.values())
            .filter((c) => c.media_id === mid)
            .sort((a, b) => a.chunk_index - b.chunk_index)
            .map((c) => ({ chunk_index: c.chunk_index, sha256: c.sha256 }));
          return { success: true, results: list as unknown as T[] };
        }
        if (q.startsWith('SELECT chunk_index, data FROM media_chunks WHERE media_id = ?1')) {
          const mid = String(params[0]);
          const start = Number(params[1]);
          const end = Number(params[2]);
          const list = Array.from(db.chunks.values())
            .filter((c) => c.media_id === mid && c.chunk_index >= start && c.chunk_index <= end)
            .sort((a, b) => a.chunk_index - b.chunk_index)
            .map((c) => ({ chunk_index: c.chunk_index, data: c.data }));
          return { success: true, results: list as unknown as T[] };
        }
        if (q.includes("FROM media_objects WHERE storage_key = ?1 AND upload_status = 'completed'")) {
          const found = Array.from(db.objects.values()).find(
            (o) => o.storage_key === params[0] && o.upload_status === 'completed' && !o.deleted_at
          );
          return { success: true, results: found ? [{ ...found } as unknown as T] : [] };
        }
        if (q.includes('SELECT id, total_size, upload_status FROM media_objects WHERE storage_key = ?1')) {
          const found = Array.from(db.objects.values()).find((o) => o.storage_key === params[0] && !o.deleted_at);
          return { success: true, results: found ? [{ ...found } as unknown as T] : [] };
        }
        if (q.includes("WHERE upload_status = 'completed' AND deleted_at IS NULL AND storage_key LIKE ?1")) {
          const prefix = String(params[0]).replace(/%$/, '');
          const limit = Number(params[1]);
          const list = Array.from(db.objects.values())
            .filter((o) => o.upload_status === 'completed' && !o.deleted_at && String(o.storage_key).startsWith(prefix))
            .slice(0, limit);
          return { success: true, results: list as unknown as T[] };
        }
        return { success: true, results: [] };
      },
    };
    return stmt;
  }
  async batch<T = Record<string, unknown>>(statements: D1PreparedStatementLike[]): Promise<D1Result<T>[]> {
    const objectSnapshot = new Map(Array.from(this.objects, ([key, value]) => [key, { ...value }]));
    const chunkSnapshot = new Map(Array.from(this.chunks, ([key, value]) => [key, { ...value, data: new Uint8Array(value.data) }]));
    const sessionSnapshot = new Map(Array.from(this.sessions, ([key, value]) => [key, { ...value }]));
    const usageSnapshot = { ...this.usage };
    const previousChanges = this.lastStatementChanges;
    const out: D1Result<T>[] = [];
    try {
      for (const statement of statements) {
        const result = await statement.run<T>();
        out.push(result);
        this.lastStatementChanges = Number(result.meta?.changes ?? 0);
      }
      return out;
    } catch (error) {
      // D1 batch rolls back the complete batch on SQL failure.
      this.objects = objectSnapshot;
      this.chunks = chunkSnapshot;
      this.sessions = sessionSnapshot;
      this.usage = usageSnapshot;
      this.lastStatementChanges = previousChanges;
      throw error;
    }
  }
}

async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const digest = await crypto.subtle.digest('SHA-256', copy.buffer);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function verifyD1MediaAdapter() {
  const prodDb = new MockMediaD1(5_000_000); // 5 MB cap for quota test
  const previewDb = new MockMediaD1(5_000_000);
  (globalThis as unknown as Record<string, unknown>).__MOCK_MEDIA_DB__ = prodDb;

  const resolved = getMediaStorage();
  assert.ok(resolved instanceof D1MediaStorageAdapter, 'getMediaStorage must return D1MediaStorageAdapter');

  // 1-3: Create upload session + multi-chunk upload (> 1.5 MB)
  const multiBytes = new Uint8Array(1_600_000);
  for (let i = 0; i < multiBytes.length; i++) multiBytes[i] = (i * 13) % 251;
  multiBytes.set(new TextEncoder().encode('%PDF-1.7\\n'));
  const multiKey = 'school/' + uid + '/' + uuid + '-multi.pdf';

  const session = await resolved.createUploadSession({
    key: multiKey,
    originalFilename: 'multi.pdf',
    safeFilename: 'multi.pdf',
    contentType: 'application/pdf',
    fileExtension: 'pdf',
    totalSize: multiBytes.byteLength,
    creatorUid: uid,
  });
  assert.equal(session.expectedChunks, 2);
  assert.equal(session.quota.reservedBytes, multiBytes.byteLength);

  // Incomplete upload must remain invisible / unfinalizable
  assert.equal(await resolved.head(multiKey), null, 'incomplete upload must not be readable via head()');
  await assert.rejects(
    () => resolved.finalizeUpload({ sessionId: session.sessionId, creatorUid: uid }),
    (err: unknown) => err instanceof MediaStorageError && err.code === 'UPLOAD_INCOMPLETE'
  );

  // Upload chunk 0 + idempotent retry
  const chunk0 = multiBytes.subarray(0, D1_MEDIA_CHUNK_BYTES);
  const sha0 = await sha256Hex(chunk0);
  const up0 = await resolved.uploadChunk({ sessionId: session.sessionId, creatorUid: uid, chunkIndex: 0, bytes: chunk0, expectedSha256: sha0 });
  assert.equal(up0.idempotent, false);
  const retry0 = await resolved.uploadChunk({ sessionId: session.sessionId, creatorUid: uid, chunkIndex: 0, bytes: chunk0, expectedSha256: sha0 });
  assert.equal(retry0.idempotent, true);

  // Reject invalid chunk index, oversized chunk, wrong byte length, corrupted chunk
  await assert.rejects(
    () => resolved.uploadChunk({ sessionId: session.sessionId, creatorUid: uid, chunkIndex: 9, bytes: chunk0 }),
    (err: unknown) => err instanceof MediaStorageError && err.code === 'INVALID_CHUNK_INDEX'
  );
  await assert.rejects(
    () => resolved.uploadChunk({ sessionId: session.sessionId, creatorUid: uid, chunkIndex: 1, bytes: new Uint8Array(D1_MEDIA_CHUNK_BYTES + 1) }),
    (err: unknown) => err instanceof MediaStorageError && err.code === 'CHUNK_TOO_LARGE'
  );
  await assert.rejects(
    () => resolved.uploadChunk({ sessionId: session.sessionId, creatorUid: uid, chunkIndex: 1, bytes: new Uint8Array(10) }),
    (err: unknown) => err instanceof MediaStorageError && err.code === 'CHUNK_LENGTH_MISMATCH'
  );
  const chunk1 = multiBytes.subarray(D1_MEDIA_CHUNK_BYTES);
  await assert.rejects(
    () => resolved.uploadChunk({ sessionId: session.sessionId, creatorUid: uid, chunkIndex: 1, bytes: chunk1, expectedSha256: '0'.repeat(64) }),
    (err: unknown) => err instanceof MediaStorageError && err.code === 'CHUNK_CORRUPTED'
  );

  // Upload chunk 1 and finalize
  await resolved.uploadChunk({ sessionId: session.sessionId, creatorUid: uid, chunkIndex: 1, bytes: chunk1 });
  const finalized = await resolved.finalizeUpload({ sessionId: session.sessionId, creatorUid: uid });
  assert.equal(finalized.size, multiBytes.byteLength);
  assert.equal(finalized.quota.usedBytes, multiBytes.byteLength);
  assert.equal(finalized.quota.reservedBytes, 0);
  await assert.rejects(
    () => resolved.finalizeUpload({ sessionId: session.sessionId, creatorUid: uid }),
    (err: unknown) => err instanceof MediaStorageError && err.code === 'UPLOAD_SESSION_CLOSED'
  );
  const replayQuota = await resolved.getQuotaSummary();
  assert.equal(replayQuota.usedBytes, multiBytes.byteLength, 'replaying finalization must not increment used quota twice');
  assert.equal(replayQuota.reservedBytes, 0, 'replaying finalization must not restore a reservation');

  // A PDF MIME type with HTML bytes is rejected before the D1 object becomes readable.
  const spoofKey = 'school/' + uid + '/' + uuid + '-spoofed.pdf';
  const spoofBytes = new TextEncoder().encode('<html>');
  const spoofSession = await resolved.createUploadSession({
    key: spoofKey,
    originalFilename: 'spoofed.pdf',
    safeFilename: 'spoofed.pdf',
    contentType: 'application/pdf',
    fileExtension: 'pdf',
    totalSize: spoofBytes.byteLength,
    creatorUid: uid,
  });
  await resolved.uploadChunk({
    sessionId: spoofSession.sessionId,
    creatorUid: uid,
    chunkIndex: 0,
    bytes: spoofBytes,
  });
  await assert.rejects(
    () => resolved.finalizeUpload({ sessionId: spoofSession.sessionId, creatorUid: uid }),
    (err: unknown) => err instanceof MediaStorageError && err.code === 'MEDIA_SIGNATURE_MISMATCH'
  );
  assert.equal(await resolved.head(spoofKey), null, 'signature-mismatched files must never become readable');
  assert.equal((await resolved.getQuotaSummary()).reservedBytes, 0, 'rejected upload releases its reserved quota');

  // Full retrieval + cross-chunk byte-range retrieval
  const fullObj = await resolved.get(multiKey);
  assert.ok(fullObj);
  assert.deepEqual(new Uint8Array(await new Response(fullObj.body).arrayBuffer()), multiBytes);

  const rangeObj = await resolved.get(multiKey, { range: { offset: D1_MEDIA_CHUNK_BYTES - 10, length: 30 } });
  assert.ok(rangeObj);
  assert.deepEqual(
    new Uint8Array(await new Response(rangeObj.body).arrayBuffer()),
    multiBytes.subarray(D1_MEDIA_CHUNK_BYTES - 10, D1_MEDIA_CHUNK_BYTES + 20)
  );

  // Quota enforcement: 4 MB upload into 5 MB DB with 1.6 MB used must be rejected
  await assert.rejects(
    () => resolved.createUploadSession({
      key: 'school/' + uid + '/223e4567-e89b-12d3-a456-426614174000-big.pdf',
      originalFilename: 'big.pdf',
      safeFilename: 'big.pdf',
      contentType: 'application/pdf',
      fileExtension: 'pdf',
      totalSize: 4_000_000,
      creatorUid: uid,
    }),
    (err: unknown) => err instanceof MediaStorageError && err.code === 'MEDIA_QUOTA_EXCEEDED'
  );

  // Preview DB isolation check
  const previewAdapter = new D1MediaStorageAdapter(previewDb);
  assert.equal(await previewAdapter.head(multiKey), null, 'preview DB must not share production objects');

  // Delete object & verify quota freed and object unreadable
  await resolved.delete(multiKey);
  assert.equal(await resolved.head(multiKey), null);
  assert.equal(await resolved.get(multiKey), null);
  assert.equal((await resolved.getQuotaSummary()).usedBytes, 0);

  delete (globalThis as unknown as Record<string, unknown>).__MOCK_MEDIA_DB__;
}

const source = (path: string) => readFileSync(path, 'utf8');
const adminMedia = source('web/app/api/admin/media/route.ts');
const publicMedia = source('web/app/api/media/[...key]/route.ts');
const bachelorMedia = source('web/app/api/bachelors/media/[...key]/route.ts');
const siteContent = source('web/app/api/admin/site-content/route.ts');
const publicContent = source('web/app/api/public-content/route.ts');
const editor = source('web/components/admin/SchoolContentManager.tsx');
const adminMediaManager = source('web/components/admin/AdminMediaManager.tsx');
const renderer = source('web/components/MathRenderer.tsx');
const feed = source('web/components/PublishedContentFeed.tsx');
const health = source('web/app/api/admin/data-sources/route.ts');
const healthPanel = source('web/components/admin/StitchSystemHealthPanel.tsx');
const workerConfig = source('web/wrangler.worker.toml');
const profileMediaUpload = source('web/app/api/profile-picture/route.ts');
const profileMediaRead = source('web/app/api/profile-picture/[...key]/route.ts');
const authContext = source('web/lib/authContext.tsx');
const firebaseClient = source('web/lib/firebase.ts');


// Verify R2 is completely removed and MEDIA_DB prod/preview are configured
assert.equal(workerConfig.includes('MEDIA_BUCKET'), false, 'MEDIA_BUCKET must be removed from wrangler.worker.toml');
assert.equal(workerConfig.includes('r2_buckets'), false, 'r2_buckets must be removed from wrangler.worker.toml');
assert.match(workerConfig, /binding = "MEDIA_DB"/);
assert.match(workerConfig, /nebnotes-media-prod/);
assert.match(workerConfig, /\[env\.preview\]/);
assert.match(workerConfig, /nebnotes-media-preview/);

assert.match(adminMedia, /primaryOwnerOnly:\s*true/);
assert.match(adminMedia, /needsFreshPassword\s*=\s*action === 'init'/);
assert.match(adminMedia, /mutation\s*\?\s*await requireAdminMutation/);
assert.match(adminMedia, /typeof body\?\.fileName === 'string'/);
assert.match(adminMedia, /inferredContentType/);
assert.equal((adminMedia.match(/const inferredContentType = Object\.entries\(FILE_TYPES\)/g) || []).length, 2,
  'Both chunked initialization and streamed legacy uploads must infer a valid MIME type from the safe filename.');
assert.equal((adminMedia.match(/const declaredTypeMatchesExtension = Boolean\(FILE_TYPES\[declaredContentType\]\?\.extension\.test\(name \|\| ''\)\)/g) || []).length, 2,
  'Both media upload paths must reject mismatched browser MIME metadata and use the validated file extension.');
assert.match(adminMedia, /MEDIA_DB_UNAVAILABLE/);
assert.match(adminMediaManager, /filename: file\.name/);
assert.doesNotMatch(adminMediaManager, /uploadFilesWithReauth/);
assert.match(source('web/app/admin/AdminDashboardClient.tsx'), /activeBachelorTextBlockIdRef/);
assert.match(source('web/app/admin/AdminDashboardClient.tsx'), /targetTextBlockId\s*\);/);
assert.match(source('web/app/admin/AdminDashboardClient.tsx'), /20 MiB upload limit/);
assert.match(adminMedia, /safeOwnedKey/);
assert.match(adminMedia, /sameOrigin/);
assert.match(adminMedia, /json_each\(COALESCE\(attachments_json/);

assert.match(siteContent, /primaryOwnerOnly:\s*true/);
assert.match(siteContent, /requireAdminMutation\(reauthRequest/);
assert.match(siteContent, /previous\.status === 'published' \|\| previous\.status === 'archived'[\s\S]{0,180}!\['published', 'unpublished', 'archived'\]\.includes\(status\)/);
assert.ok(
  siteContent.includes("!['published', 'unpublished', 'archived'].includes(status)"),
  'Moving a published/archived item into draft or needs_review must use fresh publish permission and step-up authentication.'
);
assert.match(siteContent, /MEDIA_OWNER_MISMATCH/);
assert.match(siteContent, /bucket\.head/);

assert.match(publicMedia, /status='published'/);
assert.match(publicMedia, /json_valid\(COALESCE\(metadata_json,'\{\}'\)\)=1/);
assert.match(publicMedia, /Accept-Ranges/);
assert.match(bachelorMedia, /unit_number !== 1/);
assert.match(bachelorMedia, /verifyVerifiedStudentRequest/);

assert.match(publicContent, /safeManagedAttachments/);
assert.match(editor, /obtainOperationReauthProof/);
assert.match(source('web/lib/adminReauthClient.ts'), /reauthenticateWithCredential/);
assert.match(editor, /Media library/);
assert.match(editor, /Free D1 Media Storage Quota/);
assert.ok(renderer.includes(String.raw`\/api\/media\/school`));
assert.match(feed, /PublishedContentCard/);
assert.match(source('web/components/PublishedContentCard.tsx'), /ManagedContentBlocksRenderer/);
assert.match(health, /school-media-storage/);
assert.match(profileMediaUpload, /verifyFirebaseIdToken/);
assert.match(profileMediaUpload, /getMediaStorage/);
assert.match(profileMediaUpload, /profile-media\//);
assert.match(profileMediaUpload, /5 \* 1024 \* 1024/);
assert.match(profileMediaUpload, /error\.code === 'MEDIA_QUOTA_EXCEEDED'/);
assert.match(profileMediaRead, /storage\.head\(key\)/);
assert.match(profileMediaRead, /storage\.get\(key\)/);
assert.match(profileMediaRead, /profile-media\//);
assert.match(authContext, /fetch\('\/api\/profile-picture'/);
assert.equal(authContext.includes('firebase/storage'), false, 'profile photo actions must not require Firebase Storage');
assert.equal(firebaseClient.includes('getStorage'), false, 'Firebase client must not initialize billable Firebase Storage');
assert.equal(firebaseClient.includes('storageBucket'), false, 'Firebase client config must not require a Storage bucket');
assert.equal(workerConfig.includes('NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET'), false, 'Cloudflare must not configure Firebase Storage for the free D1 path');
assert.equal(sourceHasExactToken(health, 'firebasestorage.googleapis.com'), false, 'admin source health must not report unused Firebase Storage as unavailable');
assert.match(health, /Cloudflare D1 is active for profile pictures and managed lesson media/);
assert.match(healthPanel, /sourceCheck\('school-media-storage'\)/);
assert.match(healthPanel, /Profile pictures & lesson media ready/);
assert.equal(healthPanel.includes('Storage: {sources?.storageStatus'), false, 'admin overview must not show a stale Firebase Storage pending state');
assert.equal(healthPanel.includes('Firebase Auth, Firestore, Storage'), false, 'admin overview must describe the actual Firebase Auth, Firestore and D1 media providers');



void verifyD1MediaAdapter()
  .then(() => {
    console.log('PASS: D1MediaStorageAdapter handles multi-chunk BLOBs, idempotent retries, corruption/length/index guards, cross-chunk byte ranges, 400 MiB quota, and prod/preview isolation.');
    console.log('PASS: zero R2/MEDIA_BUCKET runtime dependencies remain; all admin/public/CSIT security assertions passed.');
  })
  .catch((error) => {
    console.error('FAIL: D1 media verification failed.', error);
    process.exitCode = 1;
  });
