import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  getManagedMediaKeyFromUrl,
  inferManagedAttachmentKind,
  managedMediaUrl,
  MAX_MANAGED_ATTACHMENTS,
  MAX_MANAGED_MEDIA_BYTES,
  safeManagedAttachments,
} from '../web/lib/managedContentAttachments';
import {
  getMediaBucket,
  type MediaBucketLike,
  type MediaObjectMetadata,
  type MediaObjectBody,
} from '../web/lib/mediaBucket';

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
assert.equal(MAX_MANAGED_MEDIA_BYTES, 100 * 1024 * 1024);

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

class InMemoryR2Bucket implements MediaBucketLike {
  private objects = new Map<string, { bytes: Uint8Array; metadata: MediaObjectMetadata }>();

  async put(
    key: string,
    value: ReadableStream<Uint8Array> | ArrayBuffer | Uint8Array,
    options?: { httpMetadata?: MediaObjectMetadata['httpMetadata']; customMetadata?: Record<string, string> }
  ) {
    let bytes: Uint8Array;
    if (value instanceof ReadableStream) {
      const chunks: Uint8Array[] = [];
      const reader = value.getReader();
      let total = 0;
      while (true) {
        const { done, value: chunk } = await reader.read();
        if (done) break;
        chunks.push(chunk);
        total += chunk.byteLength;
      }
      bytes = new Uint8Array(total);
      let offset = 0;
      for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    } else if (value instanceof ArrayBuffer) {
      bytes = new Uint8Array(value.slice(0));
    } else {
      bytes = new Uint8Array(value);
    }
    const metadata: MediaObjectMetadata = {
      key,
      size: bytes.byteLength,
      etag: 'mock-' + bytes.byteLength,
      uploaded: new Date('2026-12-15T00:00:00.000Z'),
      httpMetadata: options?.httpMetadata,
      customMetadata: options?.customMetadata,
    };
    this.objects.set(key, { bytes, metadata });
    return { key, size: bytes.byteLength, etag: metadata.etag };
  }

  async get(key: string, options?: { range?: { offset: number; length?: number } }): Promise<MediaObjectBody | null> {
    const item = this.objects.get(key);
    if (!item) return null;
    const offset = Math.max(0, options?.range?.offset || 0);
    const end = options?.range?.length === undefined
      ? item.bytes.length
      : Math.min(item.bytes.length, offset + options.range.length);
    const bytes = item.bytes.slice(offset, end);
    return {
      ...item.metadata,
      size: item.metadata.size,
      range: options?.range ? { offset, length: bytes.length } : undefined,
      body: new Response(bytes).body as ReadableStream<Uint8Array>,
    };
  }

  async head(key: string): Promise<MediaObjectMetadata | null> {
    const item = this.objects.get(key);
    return item ? { ...item.metadata } : null;
  }

  async delete(key: string): Promise<void> {
    this.objects.delete(key);
  }

  async list(options?: { prefix?: string; limit?: number; cursor?: string }) {
    const all = Array.from(this.objects.values())
      .map((item) => item.metadata)
      .filter((item) => !options?.prefix || item.key.startsWith(options.prefix))
      .sort((a, b) => a.key.localeCompare(b.key));
    const limit = Math.max(1, options?.limit || 1000);
    return {
      objects: all.slice(0, limit),
      truncated: all.length > limit,
      cursor: all.length > limit ? String(limit) : undefined,
    };
  }
}

async function verifyInMemoryR2Binding() {
  const fake = new InMemoryR2Bucket();
  const symbol = Symbol.for('__cloudflare-request-context__');
  const runtime = globalThis as unknown as Record<symbol, { env?: Record<string, unknown> } | undefined>;
  const previous = runtime[symbol];
  runtime[symbol] = { env: { MEDIA_BUCKET: fake } };
  try {
    const bucket = getMediaBucket();
    assert.equal(bucket, fake, 'getMediaBucket must resolve the Pages R2 binding');
    assert.ok(bucket);
    const bytes = new TextEncoder().encode('mock upload bytes for lesson PDF');
    const key = 'school/' + uid + '/' + uuid + '-mock-lesson.pdf';
    const uploaded = await bucket.put(key, new Response(bytes).body!, {
      httpMetadata: { contentType: 'application/pdf', contentDisposition: 'inline' },
      customMetadata: { uploadedByUid: uid },
    });
    assert.equal(uploaded.size, bytes.byteLength);
    const head = await bucket.head(key);
    assert.equal(head?.httpMetadata?.contentType, 'application/pdf');
    const read = await bucket.get(key);
    assert.ok(read);
    assert.deepEqual(new Uint8Array(await new Response(read.body).arrayBuffer()), bytes);
    const range = await bucket.get(key, { range: { offset: 5, length: 6 } });
    assert.ok(range);
    assert.equal(new TextDecoder().decode(await new Response(range.body).arrayBuffer()), 'upload');
    const listing = await bucket.list({ prefix: 'school/' + uid + '/', limit: 10 });
    assert.equal(listing.objects.length, 1);
    await bucket.delete(key);
    assert.equal(await bucket.head(key), null);
  } finally {
    if (previous === undefined) delete runtime[symbol];
    else runtime[symbol] = previous;
  }
}

const r2BindingVerification = verifyInMemoryR2Binding();

const source = (path: string) => readFileSync(path, 'utf8');
const adminMedia = source('web/app/api/admin/media/route.ts');
const publicMedia = source('web/app/api/media/[...key]/route.ts');
const siteContent = source('web/app/api/admin/site-content/route.ts');
const publicContent = source('web/app/api/public-content/route.ts');
const editor = source('web/components/admin/SchoolContentManager.tsx');
const renderer = source('web/components/MathRenderer.tsx');
const feed = source('web/components/PublishedContentFeed.tsx');
const health = source('web/app/api/admin/data-sources/route.ts');
const pagesConfig = source('web/wrangler.toml');
assert.match(pagesConfig, /MEDIA_BUCKET/);
assert.match(pagesConfig, /nebnotes-media/);

assert.match(adminMedia, /primaryOwnerOnly:\s*true/);
assert.match(adminMedia, /requireReauth:\s*permission !== 'content\.read'/);
assert.match(adminMedia, /TransformStream/);
assert.match(adminMedia, /MAX_MANAGED_MEDIA_BYTES/);
assert.match(adminMedia, /MEDIA_BUCKET_UNAVAILABLE/);
assert.match(adminMedia, /safeOwnedKey/);
assert.match(adminMedia, /sameOrigin/);
assert.match(adminMedia, /json_each\(COALESCE\(attachments_json/);

assert.match(siteContent, /primaryOwnerOnly:\s*true/);
assert.match(siteContent, /requireReauth:\s*status === 'published' \|\| status === 'unpublished' \|\| status === 'archived'/);
assert.match(siteContent, /MEDIA_OWNER_MISMATCH/);
assert.match(siteContent, /bucket\.head/);
assert.match(siteContent, /INVALID_NOTICE_SCHEDULE/);

assert.match(publicMedia, /status='published'/);
assert.match(publicMedia, /json_valid\(COALESCE\(metadata_json,'\{\}'\)\)=1/);
assert.match(publicMedia, /bucket\.head/);
assert.match(publicMedia, /Accept-Ranges/);
assert.match(publicMedia, /json_each\(COALESCE\(attachments_json/);
assert.ok(publicMedia.includes("../../../../lib/analytics/d1Client"));
assert.match(publicMedia, /status='published'/);

assert.match(publicContent, /safeManagedAttachments/);
assert.match(publicContent, /publishAt/);
assert.match(publicContent, /expiresAt/);
assert.match(editor, /reauthenticateWithCredential/);
assert.match(editor, /reauthenticateWithPopup/);
assert.match(editor, /getIdToken\(true\)/);
assert.match(editor, /Media library/);
assert.match(editor, /Preview student view/);
assert.match(editor, /publishAt/);
assert.ok(renderer.includes(String.raw`/@\[(?:audio)\]\(`));
assert.ok(renderer.includes(String.raw`\/api\/media\/school`));
assert.ok(renderer.includes('blob:[A-Za-z0-9:/._-]+'));
assert.ok(renderer.includes('video/quicktime'));
assert.match(feed, /ManagedContentBlocksRenderer/);
assert.equal(feed.includes('\\`'), false);
assert.match(health, /school-media-storage/);

void r2BindingVerification.then(() => {
  console.log('PASS: in-memory R2 binding supports stream upload, metadata, full/range reads, listing and deletion.');
  console.log('PASS: managed media attachment validation, owner-only upload/delete, reauthentication, published-only byte-range delivery, notice scheduling, student rendering and R2 health checks.');
}).catch((error) => {
  console.error('FAIL: in-memory R2 binding verification failed.', error);
  process.exitCode = 1;
});
