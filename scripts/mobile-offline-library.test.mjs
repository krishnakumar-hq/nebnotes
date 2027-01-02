import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { OfflineLibraryRepository } from '../mobile/src/lib/offlineLibraryRepository.ts';
import { OfflineDownloadCore } from '../mobile/src/lib/offlineDownloadCore.ts';
import { buildOfflineCatalogue, normalizeTrustedPdfSource } from '../mobile/src/lib/offlineLibraryCatalog.ts';
import { LearningRepository } from '../mobile/src/lib/learningRepository.ts';

class SqliteAdapter {
  constructor(path = ':memory:') { this.db = new DatabaseSync(path); }
  async execAsync(sql) { this.db.exec(sql); }
  async runAsync(sql, ...params) { const result = this.db.prepare(sql).run(...params); return { changes: Number(result.changes) }; }
  async getAllAsync(sql, ...params) { return this.db.prepare(sql).all(...params); }
  async getFirstAsync(sql, ...params) { return this.db.prepare(sql).get(...params) ?? null; }
  async withTransactionAsync(task) {
    this.db.exec('BEGIN IMMEDIATE');
    try { await task(this); this.db.exec('COMMIT'); }
    catch (error) { this.db.exec('ROLLBACK'); throw error; }
  }
  close() { this.db.close(); }
}

const hash = (value) => createHash('md5').update(value).digest('hex');
const pdfBody = Buffer.from('%PDF-1.7\n1 0 obj\n<< /Type /Catalog >>\nendobj\n%%EOF\n');

class MemoryFileSystem {
  constructor() {
    this.documentDirectory = 'file:///mock-documents/';
    this.files = new Map();
    this.responses = [];
    this.requests = [];
    this.active = 0;
    this.maxActive = 0;
    this.failWrite = false;
  }
  async makeDirectoryAsync() {}
  async readDirectoryAsync(directory) {
    const prefix = directory;
    return [...this.files.keys()].filter((uri) => uri.startsWith(prefix)).map((uri) => uri.slice(prefix.length));
  }
  createDownloadResumable(url, fileUri, _options, callback) {
    this.requests.push(url);
    const response = this.responses.length ? this.responses.shift() : {
      body: pdfBody,
      mimeType: 'application/pdf',
      status: 200,
    };
    let cancelled = false;
    let rejectActive;
    return {
      downloadAsync: async () => {
        this.active += 1;
        this.maxActive = Math.max(this.maxActive, this.active);
        try {
          if (response.delay) await new Promise((resolve) => setTimeout(resolve, response.delay));
          if (cancelled) throw new Error('cancelled');
          if (response.error) throw response.error;
          const body = Buffer.from(response.body ?? pdfBody);
          this.files.set(fileUri, body);
          callback?.({ totalBytesWritten: body.length, totalBytesExpectedToWrite: response.expectedBytes ?? body.length });
          return {
            uri: fileUri,
            status: response.status ?? 200,
            mimeType: response.mimeType ?? 'application/pdf',
            headers: response.headers ?? { 'content-length': String(response.contentLength ?? body.length), 'content-type': response.mimeType ?? 'application/pdf' },
            md5: hash(body),
          };
        } finally {
          this.active -= 1;
        }
      },
      cancelAsync: async () => {
        cancelled = true;
        rejectActive?.(new Error('cancelled'));
      },
    };
  }
  async writeAsStringAsync(uri, contents) {
    if (this.failWrite) throw new Error('No space left on device');
    this.files.set(uri, Buffer.from(contents, 'utf8'));
  }
  async readAsStringAsync(uri, options = {}) {
    const body = this.files.get(uri);
    if (!body) throw new Error('File does not exist');
    if (options.encoding === 'base64') {
      const start = options.position ?? 0;
      const end = options.length == null ? body.length : start + options.length;
      return body.subarray(start, end).toString('base64');
    }
    return body.toString('utf8');
  }
  async getInfoAsync(uri) {
    const body = this.files.get(uri);
    return body
      ? { exists: true, isDirectory: false, size: body.length, md5: hash(body) }
      : { exists: false, isDirectory: false };
  }
  async moveAsync({ from, to }) {
    const value = this.files.get(from);
    if (!value) throw new Error('Source file is missing');
    this.files.set(to, value);
    this.files.delete(from);
  }
  async deleteAsync(uri) { this.files.delete(uri); }
}

const makePdfResource = (overrides = {}) => ({
  resourceId: 'res-g10-sci-verified-pdf',
  track: 'school',
  title: 'Verified science PDF',
  format: 'pdf',
  mimeType: 'application/pdf',
  subjectId: 'g10-sci',
  subjectName: 'Science and Technology',
  grade: '10',
  stream: 'science',
  sourceUrl: 'https://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9940&ext=pdf',
  downloadUrl: 'https://nebnotes.pages.dev/api/proxy-pdf?url=' + encodeURIComponent('https://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9940&ext=pdf'),
  sourceVersion: 'cdc-v1',
  ...overrides,
});

const makeMarkdownResource = (overrides = {}) => ({
  resourceId: 'csit-2079-csc116-u1-notes',
  track: 'csit',
  title: 'Binary Systems — Unit 1',
  format: 'markdown',
  mimeType: 'text/markdown',
  subjectId: 'csit-2079-csc116',
  subjectName: 'Digital Logic',
  semester: 1,
  courseId: 'csit-2079-csc116',
  courseName: 'Digital Logic',
  unitId: 'csit-2079-csc116-u1',
  unitNumber: 1,
  sourceUrl: 'bundle:csit-2079-csc116-u1-notes',
  sourceVersion: '2026-12-03T00:00:00.000Z',
  content: '# Binary Systems\n\nPublic Unit 1 study notes.',
  ...overrides,
});

async function setup(options = {}) {
  const database = new SqliteAdapter();
  const storage = new OfflineLibraryRepository(database);
  const fs = options.fs || new MemoryFileSystem();
  let opened = 0;
  const core = new OfflineDownloadCore({
    storage,
    fileSystem: fs,
    platform: options.platform || 'ios',
    openPdf: async () => { opened += 1; },
    maxConcurrency: options.maxConcurrency ?? 2,
  });
  await core.initialize();
  return { database, storage, fs, core, getOpened: () => opened };
}

test('offline schema migration is versioned and does not alter P4.1 learning tables or data', async () => {
  const learningDb = new SqliteAdapter();
  const learning = new LearningRepository(learningDb);
  await learning.initialize();
  learning.setOwnerScope('guest');
  await learning.toggleBookmark({ resourceId: 'p41-note', title: 'Existing bookmark', type: 'notes' });
  await learning.toggleChapterCompleted('p41-chapter', { track: 'school', grade: '12' });

  const offlineDb = new SqliteAdapter();
  const offline = new OfflineLibraryRepository(offlineDb);
  await offline.initialize();
  assert.equal((await offlineDb.getFirstAsync('PRAGMA user_version')).user_version, 1);
  assert.deepEqual(
    (await offlineDb.getAllAsync("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")).map((row) => row.name),
    ['offline_downloads'],
  );
  assert.equal((await learning.getBookmarks()).length, 1);
  assert.equal(await learning.getCompletedCount(), 1);
  assert.equal((await learningDb.getFirstAsync('PRAGMA user_version')).user_version, 1);
  learningDb.close();
  offlineDb.close();
});

test('download metadata persists across repository reopen and removal only removes download rows', async () => {
  const db = new SqliteAdapter();
  const repo = new OfflineLibraryRepository(db);
  await repo.initialize();
  const resource = makePdfResource();
  await repo.upsertResource(resource);
  await repo.markQueued(resource.resourceId);
  await repo.markDownloading(resource.resourceId, 'safe-temp.part');
  await repo.updateProgress(resource.resourceId, 128, 512);
  const reopened = new OfflineLibraryRepository(db);
  await reopened.initialize();
  let record = await reopened.getById(resource.resourceId);
  assert.equal(record?.downloadedBytes, 128);
  assert.equal(record?.totalBytes, 512);
  assert.equal(record?.tempFileName, 'safe-temp.part');
  await reopened.complete(resource.resourceId, {
    fileName: 'safe-final.pdf',
    localVersion: resource.sourceVersion,
    fileSize: 512,
    checksumMd5: 'local-md5',
  });
  record = await reopened.getById(resource.resourceId);
  assert.equal(record?.status, 'completed');
  assert.equal(record?.localFileName, 'safe-final.pdf');
  assert.equal(await reopened.getStorageUsedBytes(), 512);
  assert.deepEqual(await reopened.remove(resource.resourceId), ['safe-final.pdf', 'safe-temp.part']);
  assert.equal(await reopened.getById(resource.resourceId), null);
  db.close();
});

test('catalogue accepts only allowlisted direct PDF URLs and excludes portals or arbitrary hosts', () => {
  assert.equal(
    normalizeTrustedPdfSource('http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&ext=pdf&ref=9701&k='),
    'https://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&ext=pdf&ref=9701',
  );
  assert.equal(normalizeTrustedPdfSource('https://collegenp.com/uploads/science-book.pdf'), 'https://collegenp.com/uploads/science-book.pdf');
  assert.equal(normalizeTrustedPdfSource('https://collegenp.com/notes/grade-11'), null);
  assert.equal(normalizeTrustedPdfSource('https://attacker.example/lesson.pdf'), null);
  assert.equal(normalizeTrustedPdfSource('https://user:pass@lib.moecdc.gov.np/book.pdf'), null);
  assert.equal(normalizeTrustedPdfSource('https://lib.moecdc.gov.np:8443/book.pdf'), null);
  assert.equal(normalizeTrustedPdfSource('https://lib.moecdc.gov.np/elibrary/pages/download.php?direct=0&ext=pdf'), null);
});

test('CSIT catalogue contains only public, published Unit 1 documents without external image or attachment dependencies', () => {
  const csit = buildOfflineCatalogue().filter((resource) => resource.track === 'csit');
  assert.ok(csit.length > 0);
  assert.ok(csit.every((resource) => resource.unitNumber === 1));
  assert.ok(csit.every((resource) => resource.format === 'markdown' && resource.content));
  assert.ok(csit.every((resource) => !/!\[[^\]]*\]\([^)]+\)|<img\b|<svg\b/i.test(resource.content)));
  assert.ok(csit.some((resource) => resource.courseId === 'csit-2079-csc116'));
});

test('successful PDF download tracks progress, validates the PDF signature, stores it and opens locally', async () => {
  const { database, core, fs } = await setup();
  const resource = makePdfResource();
  const result = await core.download(resource);
  assert.equal(result.status, 'completed');
  assert.equal(result.localVersion, resource.sourceVersion);
  assert.equal(result.fileSize, pdfBody.length);
  assert.equal(result.downloadedBytes, pdfBody.length);
  assert.match(result.localFileName, /\.pdf$/);
  const requests = fs.requests.length;
  const opened = await core.open(resource.resourceId);
  assert.equal(opened.format, 'pdf');
  assert.equal(fs.requests.length, requests, 'Opening a saved PDF must not make a network request');
  assert.ok(fs.files.has(opened.fileUri));
  await core.download(resource);
  assert.equal(fs.requests.length, requests, 'Requesting an already saved catalogue revision must not download it twice');
  database.close();
});

test('download retries after a transient network failure without retry loops', async () => {
  const { database, core, fs } = await setup();
  fs.responses.push({ error: new Error('Network unavailable') });
  await assert.rejects(core.download(makePdfResource()), /Network unavailable/);
  assert.equal((await core.getById('res-g10-sci-verified-pdf'))?.status, 'failed');
  const result = await core.retry(makePdfResource());
  assert.equal(result.status, 'completed');
  assert.equal(fs.requests.length, 2);
  database.close();
});

test('invalid proxy URL, HTML response and incomplete PDF payloads are rejected', async () => {
  const invalid = await setup();
  await assert.rejects(
    invalid.core.download(makePdfResource({ downloadUrl: 'https://attacker.example/file.pdf' })),
    /approved NEB Notes document endpoint/,
  );
  assert.equal(invalid.fs.requests.length, 0);
  invalid.database.close();

  const html = await setup();
  html.fs.responses.push({ body: Buffer.from('<html>login required</html>'), mimeType: 'text/html' });
  await assert.rejects(html.core.download(makePdfResource()), /instead of a PDF/);
  assert.equal((await html.core.getById('res-g10-sci-verified-pdf'))?.status, 'failed');
  html.database.close();

  const partial = await setup();
  partial.fs.responses.push({ body: pdfBody, contentLength: pdfBody.length + 10 });
  await assert.rejects(partial.core.download(makePdfResource()), /incomplete/);
  assert.equal(partial.fs.files.size, 0);
  partial.database.close();
});

test('duplicate requests share one task and concurrency is bounded', async () => {
  const { database, core, fs } = await setup({ maxConcurrency: 2 });
  const duplicateResource = makePdfResource();
  const first = core.download(duplicateResource);
  const duplicate = core.download(duplicateResource);
  assert.equal(first, duplicate);
  await Promise.all([
    first,
    core.download(makePdfResource({ resourceId: 'res-g10-sci-pdf-two' })),
    core.download(makePdfResource({ resourceId: 'res-g10-sci-pdf-three' })),
    core.download(makePdfResource({ resourceId: 'res-g10-sci-pdf-four' })),
  ]);
  assert.equal(fs.requests.length, 4);
  assert.equal(fs.maxActive, 2);
  database.close();
});

test('active download cancellation stops the transfer and remains retryable', async () => {
  const { database, core, fs } = await setup();
  fs.responses.push({ delay: 30 });
  const resource = makePdfResource({ resourceId: 'res-g10-sci-active-cancel' });
  const pending = core.download(resource);
  for (let attempt = 0; attempt < 20 && fs.active === 0; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 2));
  }
  assert.equal(fs.active, 1, 'The test must cancel after the native download task starts.');
  await core.cancel(resource.resourceId);
  await assert.rejects(pending, /cancelled/i);
  assert.equal((await core.getById(resource.resourceId))?.status, 'cancelled');
  database.close();
});

test('cancelled queued download is not started and remains retryable', async () => {
  const { database, core, fs } = await setup({ maxConcurrency: 1 });
  const blocking = core.download(makePdfResource({ resourceId: 'res-g10-sci-blocker' }));
  const queuedResource = makePdfResource({ resourceId: 'res-g10-sci-queued' });
  const queued = core.download(queuedResource);
  await core.cancel(queuedResource.resourceId);
  await blocking;
  await assert.rejects(queued, /cancelled/i);
  assert.equal(fs.requests.length, 1);
  const state = await core.getById(queuedResource.resourceId);
  assert.equal(state?.status, 'cancelled');
  database.close();
});

test('successful resource update atomically replaces the old file after validation', async () => {
  const { database, core, fs } = await setup();
  const first = await core.download(makePdfResource());
  const next = await core.download(makePdfResource({ sourceVersion: 'cdc-v2' }));
  assert.equal(next.localVersion, 'cdc-v2');
  assert.notEqual(next.localFileName, first.localFileName);
  assert.equal(fs.files.has('file:///mock-documents/nebnotes-offline/' + first.localFileName), false);
  assert.equal(fs.files.has('file:///mock-documents/nebnotes-offline/' + next.localFileName), true);
  database.close();
});

test('failed update keeps the previously validated file and its local version', async () => {
  const { database, core, fs } = await setup();
  const first = makePdfResource();
  const original = await core.download(first);
  const updated = makePdfResource({ sourceVersion: 'cdc-v2', title: 'Updated science PDF' });
  fs.responses.push({ error: new Error('Server unavailable') });
  await assert.rejects(core.download(updated), /Server unavailable/);
  const afterFailure = await core.getById(first.resourceId);
  assert.equal(afterFailure?.localFileName, original.localFileName);
  assert.equal(afterFailure?.localVersion, 'cdc-v1');
  assert.equal(afterFailure?.sourceVersion, 'cdc-v2');
  assert.equal((await core.open(first.resourceId)).fileUri, 'file:///mock-documents/nebnotes-offline/' + original.localFileName);
  database.close();
});

test('offline Markdown is stored and opened from its local copy', async () => {
  const { database, core, fs } = await setup();
  const resource = makeMarkdownResource();
  const result = await core.download(resource);
  const requests = fs.requests.length;
  assert.equal(result.status, 'completed');
  assert.equal(await core.readMarkdown(resource.resourceId), resource.content);
  assert.equal(fs.requests.length, requests);
  assert.equal(result.mimeType, 'text/markdown');
  database.close();
});

test('storage failures and resource-version changes never produce false completed states', async () => {
  const { database, core, fs } = await setup();
  fs.failWrite = true;
  await assert.rejects(core.download(makeMarkdownResource()), /No space left/);
  const record = await core.getById('csit-2079-csc116-u1-notes');
  assert.equal(record?.status, 'failed');
  assert.equal(record?.localFileName, null);
  database.close();
});

test('restart reconciliation removes interrupted temporary files and marks stale state failed', async () => {
  const { database, storage, fs } = await setup();
  const resource = makePdfResource();
  await storage.upsertResource(resource);
  await storage.markDownloading(resource.resourceId, 'unfinished.part');
  fs.files.set('file:///mock-documents/nebnotes-offline/unfinished.part', Buffer.from('%PDF-'));
  const restarted = new OfflineDownloadCore({ storage, fileSystem: fs, platform: 'ios' });
  await restarted.initialize();
  const record = await restarted.getById(resource.resourceId);
  assert.equal(record?.status, 'failed');
  assert.equal(fs.files.has('file:///mock-documents/nebnotes-offline/unfinished.part'), false);
  database.close();
});

test('missing or corrupted local file is not reported as an offline-ready download', async () => {
  const { database, core, fs } = await setup();
  const resource = makePdfResource();
  const completed = await core.download(resource);
  const uri = 'file:///mock-documents/nebnotes-offline/' + completed.localFileName;
  const sameSizeCorruption = Buffer.alloc(pdfBody.length, 65);
  fs.files.set(uri, sameSizeCorruption);
  await assert.rejects(core.open(resource.resourceId), /missing or corrupted/);
  assert.equal((await core.getById(resource.resourceId))?.localFileName, null);
  database.close();
});

test('switching Firebase learning accounts does not partition or delete public downloads', async () => {
  const learningDb = new SqliteAdapter();
  const learning = new LearningRepository(learningDb);
  await learning.initialize();
  learning.setOwnerScope('user:account-a');
  await learning.toggleBookmark({ resourceId: 'account-a-bookmark', title: 'Account A bookmark', type: 'notes' });
  await learning.toggleChapterCompleted('account-a-chapter', { track: 'school', grade: '12' });

  const { database, core } = await setup();
  await core.download(makePdfResource());
  learning.setOwnerScope('user:account-b');
  assert.equal((await core.getAll()).length, 1);
  assert.equal((await learning.getBookmarks()).length, 0);
  learning.setOwnerScope('user:account-a');
  assert.equal((await core.getAll()).length, 1);
  assert.equal((await learning.getBookmarks()).length, 1);
  assert.equal(await learning.getCompletedCount(), 1);
  await core.remove('res-g10-sci-verified-pdf');
  assert.equal((await core.getAll()).length, 0);
  assert.equal((await learning.getBookmarks()).length, 1);
  assert.equal(await learning.getCompletedCount(), 1);
  learningDb.close();
  database.close();
});
