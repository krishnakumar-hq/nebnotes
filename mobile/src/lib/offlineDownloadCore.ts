import type {
  OfflineDownloadRecord,
  OfflineFileSystem,
  OfflineLibraryStore,
  OfflineResource,
} from './offlineLibraryTypes';
import { hasDownloadedVersion } from './offlineLibraryTypes';
import { isSafeProxyDownloadUrl, normalizeTrustedPdfSource } from './offlineLibraryCatalog';

const MAX_PDF_BYTES = 25 * 1024 * 1024;
const MAX_MARKDOWN_BYTES = 1024 * 1024;

export class OfflineDownloadCancelledError extends Error {
  constructor() {
    super('Download cancelled.');
    this.name = 'OfflineDownloadCancelledError';
  }
}

export interface OfflineDownloadCoreOptions {
  storage: OfflineLibraryStore;
  fileSystem: OfflineFileSystem;
  platform: 'android' | 'ios' | 'web' | 'other';
  openPdf?: (fileUri: string) => Promise<void>;
  maxConcurrency?: number;
}

interface QueuedJob {
  resource: OfflineResource;
  resolve: (record: OfflineDownloadRecord) => void;
  reject: (error: unknown) => void;
}

function safeName(resource: OfflineResource): string {
  const normalized = (resource.resourceId + '-' + resource.sourceVersion)
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 72);
  let hash = 2166136261;
  const input = resource.resourceId + '|' + resource.sourceVersion;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return normalized + '-' + (hash >>> 0).toString(16);
}

function headerValue(headers: Record<string, string>, name: string): string | undefined {
  const key = Object.keys(headers).find((item) => item.toLowerCase() === name.toLowerCase());
  return key ? headers[key] : undefined;
}

function safeError(error: unknown): string {
  const candidate = error as { message?: string; code?: string };
  const message = (candidate?.message || candidate?.code || 'The download could not be completed.').toString();
  return message.slice(0, 500);
}

export class OfflineDownloadCore {
  private readonly storage: OfflineLibraryStore;
  private readonly fs: OfflineFileSystem;
  private readonly platform: OfflineDownloadCoreOptions['platform'];
  private readonly openPdfHandler?: (fileUri: string) => Promise<void>;
  private readonly limit: number;
  private initialized: Promise<void> | null = null;
  private activeCount = 0;
  private queue: QueuedJob[] = [];
  private jobs = new Map<string, Promise<OfflineDownloadRecord>>();
  private tasks = new Map<string, { cancelAsync(): Promise<void> }>();
  private cancellation = new Set<string>();
  private listeners = new Set<() => void>();
  private counter = 0;

  constructor(options: OfflineDownloadCoreOptions) {
    this.storage = options.storage;
    this.fs = options.fileSystem;
    this.platform = options.platform;
    this.openPdfHandler = options.openPdf;
    this.limit = Math.max(1, Math.min(3, options.maxConcurrency ?? 2));
  }

  async initialize(): Promise<void> {
    if (this.initialized) return this.initialized;
    this.initialized = (async () => {
      await this.storage.initialize();
      await this.reconcile();
      this.emit();
    })().catch((error) => {
      this.initialized = null;
      throw error;
    });
    return this.initialized;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    let unsubscribeStorage: (() => void) | undefined;
    let active = true;
    void this.initialize().then(() => {
      if (active) unsubscribeStorage = this.storage.subscribe(listener);
    }).catch(() => undefined);
    return () => {
      active = false;
      this.listeners.delete(listener);
      unsubscribeStorage?.();
    };
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }

  async getAll(): Promise<OfflineDownloadRecord[]> {
    await this.initialize();
    return this.storage.getAll();
  }

  async getById(resourceId: string): Promise<OfflineDownloadRecord | null> {
    await this.initialize();
    return this.storage.getById(resourceId);
  }

  async getStorageUsedBytes(): Promise<number> {
    await this.initialize();
    return this.storage.getStorageUsedBytes();
  }

  download(resource: OfflineResource): Promise<OfflineDownloadRecord> {
    const current = this.jobs.get(resource.resourceId);
    if (current) return current;

    let resolveJob!: (record: OfflineDownloadRecord) => void;
    let rejectJob!: (error: unknown) => void;
    const promise = new Promise<OfflineDownloadRecord>((resolve, reject) => {
      resolveJob = resolve;
      rejectJob = reject;
    });
    this.jobs.set(resource.resourceId, promise);

    void (async () => {
      await this.initialize();
      this.assertResourceSafe(resource);
      const priorRecord = await this.storage.getById(resource.resourceId);
      await this.storage.upsertResource(resource);
      const currentRecord = await this.storage.getById(resource.resourceId);
      if (priorRecord?.format === resource.format && priorRecord.mimeType === resource.mimeType && currentRecord?.localVersion === resource.sourceVersion && currentRecord.localFileName) {
        const existingUri = this.fileUri(currentRecord.localFileName);
        const existingInfo = await this.fs.getInfoAsync(existingUri, { md5: true });
        let stillValid = existingInfo.exists && !existingInfo.isDirectory && existingInfo.size === currentRecord.fileSize;
        if (stillValid && currentRecord.checksumMd5 && existingInfo.md5) {
          stillValid = existingInfo.md5.toLowerCase() === currentRecord.checksumMd5.toLowerCase();
        }
        if (stillValid && resource.format === 'pdf') {
          const existingSignature = await this.fs.readAsStringAsync(existingUri, { encoding: 'base64', position: 0, length: 8 }).catch(() => '');
          stillValid = existingSignature.startsWith('JVBERi0');
        }
        if (stillValid) {
          this.jobs.delete(resource.resourceId);
          resolveJob(currentRecord);
          return;
        }
      }
      await this.storage.markQueued(resource.resourceId);
      this.queue.push({ resource, resolve: resolveJob, reject: rejectJob });
      this.pump();
    })().catch((error) => {
      this.jobs.delete(resource.resourceId);
      rejectJob(error);
    });
    return promise;
  }

  retry(resource: OfflineResource): Promise<OfflineDownloadRecord> {
    this.cancellation.delete(resource.resourceId);
    return this.download(resource);
  }

  async cancel(resourceId: string): Promise<void> {
    this.cancellation.add(resourceId);
    const task = this.tasks.get(resourceId);
    if (task) await task.cancelAsync().catch(() => undefined);
  }

  async remove(resourceId: string): Promise<void> {
    await this.initialize();
    if (this.jobs.has(resourceId)) {
      await this.cancel(resourceId);
      await this.jobs.get(resourceId)?.catch(() => undefined);
    }
    const names = await this.storage.remove(resourceId);
    await Promise.all(names.map((name) => this.deleteNamedFile(name)));
    this.emit();
  }

  async removeAll(): Promise<void> {
    await this.initialize();
    const active = Array.from(this.jobs.keys());
    await Promise.all(active.map((id) => this.cancel(id)));
    await Promise.all(active.map((id) => this.jobs.get(id)?.catch(() => undefined)));
    const names = await this.storage.removeAll();
    await Promise.all(names.map((name) => this.deleteNamedFile(name)));
    this.emit();
  }

  private pump(): void {
    while (this.activeCount < this.limit && this.queue.length > 0) {
      const job = this.queue.shift();
      if (!job) return;
      this.activeCount += 1;
      void this.perform(job.resource)
        .then((record) => {
          this.jobs.delete(job.resource.resourceId);
          job.resolve(record);
        })
        .catch((error) => {
          this.jobs.delete(job.resource.resourceId);
          job.reject(error);
        })
        .finally(() => {
          this.activeCount -= 1;
          this.jobs.delete(job.resource.resourceId);
          this.emit();
          this.pump();
        });
    }
  }

  private assertResourceSafe(resource: OfflineResource): void {
    if (!resource.resourceId || !/^[a-zA-Z0-9][a-zA-Z0-9._:-]{1,160}$/.test(resource.resourceId)) {
      throw new Error('This resource has an invalid stable identifier.');
    }
    if (!resource.title.trim() || !resource.subjectId || !resource.sourceVersion) {
      throw new Error('This resource is missing required catalogue metadata.');
    }
    if (resource.format === 'pdf') {
      if (resource.mimeType !== 'application/pdf' || !isSafeProxyDownloadUrl(resource.downloadUrl)) {
        throw new Error('This PDF source is not an approved NEB Notes document endpoint.');
      }
      const proxy = new URL(resource.downloadUrl as string);
      const normalizedSource = normalizeTrustedPdfSource(resource.sourceUrl);
      if (!normalizedSource || proxy.searchParams.get('url') !== normalizedSource) {
        throw new Error('The PDF URL does not match its allowlisted source metadata.');
      }
    } else if (resource.format === 'markdown') {
      if (!resource.content?.trim() || !resource.sourceUrl.startsWith('bundle:')) {
        throw new Error('This offline text resource is not present in the public bundled catalogue.');
      }
      if (/!\[[^\]]*\]\([^)]+\)|<img\b|<svg\b/i.test(resource.content)) {
        throw new Error('This text resource depends on remote images or embedded assets and is not eligible for offline saving.');
      }
      if (resource.content.length > MAX_MARKDOWN_BYTES) {
        throw new Error('This learning resource is too large to save for offline reading.');
      }
    } else {
      throw new Error('This learning resource format is not supported for offline use.');
    }
  }

  private directoryUri(): string {
    if (!this.fs.documentDirectory) throw new Error('Persistent application storage is unavailable on this device.');
    return this.fs.documentDirectory.replace(/\/?$/, '/') + 'nebnotes-offline/';
  }

  private fileUri(name: string): string {
    if (!/^[a-z0-9_-]{1,110}\.(pdf|md|part)$/i.test(name)) {
      throw new Error('Offline file metadata contains an unsafe file name.');
    }
    return this.directoryUri() + name;
  }

  private async deleteNamedFile(name: string | null): Promise<void> {
    if (!name) return;
    await this.fs.deleteAsync(this.fileUri(name), { idempotent: true }).catch(() => undefined);
  }

  private checkCancelled(resourceId: string): void {
    if (this.cancellation.has(resourceId)) throw new OfflineDownloadCancelledError();
  }

  private async perform(resource: OfflineResource): Promise<OfflineDownloadRecord> {
    let tempName: string | null = null;
    let finalName: string | null = null;
    let moved = false;
    try {
      this.checkCancelled(resource.resourceId);
      this.assertResourceSafe(resource);
      await this.storage.upsertResource(resource);
      await this.fs.makeDirectoryAsync(this.directoryUri(), { intermediates: true });
      const baseName = safeName(resource);
      this.counter += 1;
      tempName = baseName + '-' + this.counter.toString(36) + '.part';
      await this.storage.markDownloading(resource.resourceId, tempName);
      const tempUri = this.fileUri(tempName);
      let checksumMd5: string | null = null;
      let expectedBytes: number | null = null;

      if (resource.format === 'markdown') {
        const text = resource.content || '';
        if (text.length > MAX_MARKDOWN_BYTES) throw new Error('Offline text resource exceeds the size limit.');
        await this.fs.writeAsStringAsync(tempUri, text);
      } else {
        const task = this.fs.createDownloadResumable(
          resource.downloadUrl as string,
          tempUri,
          { md5: true },
          (progress) => {
            const expected = progress.totalBytesExpectedToWrite > 0
              ? progress.totalBytesExpectedToWrite
              : null;
            void this.storage.updateProgress(
              resource.resourceId,
              progress.totalBytesWritten,
              expected,
            ).catch(() => undefined);
          },
        );
        this.tasks.set(resource.resourceId, task);
        let result;
        try {
          result = await task.downloadAsync();
        } finally {
          this.tasks.delete(resource.resourceId);
        }
        this.checkCancelled(resource.resourceId);
        if (!result) throw new Error('The document download returned no file.');
        if (result.status !== 200) throw new Error('The document server returned HTTP ' + result.status + '.');
        const contentType = (result.mimeType || headerValue(result.headers, 'content-type') || '').split(';')[0].trim().toLowerCase();
        if (!['application/pdf', 'application/x-pdf', 'application/octet-stream'].includes(contentType)) {
          throw new Error('The source returned ' + (contentType || 'an unknown content type') + ' instead of a PDF.');
        }
        const headerLength = headerValue(result.headers, 'content-length');
        expectedBytes = headerLength && /^\d+$/.test(headerLength) ? Number(headerLength) : null;
      }

      this.checkCancelled(resource.resourceId);
      const info = await this.fs.getInfoAsync(tempUri, { md5: true });
      if (!info.exists || info.isDirectory || !Number.isFinite(info.size) || (info.size || 0) <= 0) {
        throw new Error('The downloaded file is missing or empty.');
      }
      const maxBytes = resource.format === 'pdf' ? MAX_PDF_BYTES : MAX_MARKDOWN_BYTES;
      if ((info.size || 0) > maxBytes) throw new Error('The document exceeds the offline file size limit.');
      if (expectedBytes !== null && info.size !== expectedBytes) {
        throw new Error('The downloaded file is incomplete: expected ' + expectedBytes + ' bytes but received ' + info.size + '.');
      }
      if (resource.expectedFileSize && info.size !== resource.expectedFileSize) {
        throw new Error('The downloaded file size does not match the published resource metadata.');
      }
      if (resource.format === 'pdf') {
        const signature = await this.fs.readAsStringAsync(tempUri, {
          encoding: 'base64',
          position: 0,
          length: 8,
        });
        if (!signature.startsWith('JVBERi0')) {
          throw new Error('The server response is not a valid PDF document.');
        }
      }
      checksumMd5 = info.md5 || null;

      this.checkCancelled(resource.resourceId);
      const extension = resource.format === 'pdf' ? '.pdf' : '.md';
      finalName = baseName + extension;
      const finalUri = this.fileUri(finalName);
      await this.fs.deleteAsync(finalUri, { idempotent: true });
      await this.fs.moveAsync({ from: tempUri, to: finalUri });
      moved = true;

      let oldFileName: string | null;
      try {
        oldFileName = await this.storage.complete(resource.resourceId, {
          fileName: finalName,
          localVersion: resource.sourceVersion,
          fileSize: info.size || 0,
          checksumMd5,
        });
        moved = false;
      } catch (error) {
        await this.fs.deleteAsync(finalUri, { idempotent: true });
        moved = false;
        throw error;
      }
      if (oldFileName) await this.deleteNamedFile(oldFileName);
      const completed = await this.storage.getById(resource.resourceId);
      if (!completed || !hasDownloadedVersion(completed)) {
        throw new Error('The local file was saved but its completed metadata could not be verified.');
      }
      this.cancellation.delete(resource.resourceId);
      this.emit();
      return completed;
    } catch (error) {
      if (tempName) await this.deleteNamedFile(tempName);
      if (moved && finalName) await this.deleteNamedFile(finalName);
      if (error instanceof OfflineDownloadCancelledError || this.cancellation.has(resource.resourceId)) {
        await this.storage.markCancelled(resource.resourceId, 'Download cancelled. The previous saved version, if present, was kept.');
        this.cancellation.delete(resource.resourceId);
        throw new OfflineDownloadCancelledError();
      }
      await this.storage.markFailed(resource.resourceId, safeError(error));
      throw error;
    }
  }

  async reconcile(): Promise<void> {
    await this.fs.makeDirectoryAsync(this.directoryUri(), { intermediates: true });
    const records = await this.storage.getAll();
    for (const record of records) {
      if (record.status === 'queued' || record.status === 'downloading') {
        await this.deleteNamedFile(record.tempFileName);
        await this.storage.markFailed(
          record.resourceId,
          'An earlier download was interrupted. Retry to download the resource again.',
        );
      }
      if (record.localFileName) {
        const uri = this.fileUri(record.localFileName);
        const info = await this.fs.getInfoAsync(uri, { md5: true });
        let valid = info.exists && !info.isDirectory && info.size === record.fileSize;
        if (valid && record.checksumMd5 && info.md5) {
          valid = info.md5.toLowerCase() === record.checksumMd5.toLowerCase();
        }
        if (valid && record.format === 'pdf') {
          const signature = await this.fs.readAsStringAsync(uri, {
            encoding: 'base64',
            position: 0,
            length: 8,
          }).catch(() => '');
          valid = signature.startsWith('JVBERi0');
        }
        if (!valid) {
          await this.deleteNamedFile(record.localFileName);
          await this.storage.markMissing(record.resourceId, 'The saved file is missing or failed local integrity validation. Download it again.');
        }
      }
    }

    const referenced = new Set(await this.storage.getReferencedFileNames());
    const entries = await this.fs.readDirectoryAsync(this.directoryUri()).catch(() => []);
    for (const name of entries) {
      if (!/^[a-z0-9_-]{1,110}\.(pdf|md|part)$/i.test(name)) continue;
      if (!referenced.has(name)) await this.deleteNamedFile(name);
    }
  }

  async open(resourceId: string): Promise<{ format: 'pdf' | 'markdown'; fileUri: string }> {
    await this.initialize();
    const record = await this.storage.getById(resourceId);
    if (!record?.localFileName) throw new Error('This resource has not been downloaded to this device.');
    const uri = this.fileUri(record.localFileName);
    const info = await this.fs.getInfoAsync(uri, { md5: true });
    let valid = info.exists && !info.isDirectory && info.size === record.fileSize;
    if (valid && record.checksumMd5 && info.md5) {
      valid = info.md5.toLowerCase() === record.checksumMd5.toLowerCase();
    }
    if (valid && record.format === 'pdf') {
      const signature = await this.fs.readAsStringAsync(uri, {
        encoding: 'base64',
        position: 0,
        length: 8,
      }).catch(() => '');
      valid = signature.startsWith('JVBERi0');
    }
    if (!valid) {
      await this.storage.markMissing(resourceId, 'The local file is missing or corrupted. Download it again while online.');
      throw new Error('The saved file is missing or corrupted. Download it again while online.');
    }
    if (record.format === 'pdf' && this.platform === 'android') {
      if (!this.openPdfHandler) throw new Error('A PDF viewer could not be opened on this Android device.');
      await this.openPdfHandler(uri);
    }
    return { format: record.format, fileUri: uri };
  }

  async readMarkdown(resourceId: string): Promise<string> {
    await this.initialize();
    const record = await this.storage.getById(resourceId);
    if (!record || record.format !== 'markdown' || !record.localFileName) {
      throw new Error('This offline text resource is not available on this device.');
    }
    const opened = await this.open(resourceId);
    if (opened.format !== 'markdown') throw new Error('This resource is not an offline text document.');
    return this.fs.readAsStringAsync(opened.fileUri, { encoding: 'utf8' });
  }
}
