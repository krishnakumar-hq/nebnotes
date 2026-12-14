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

export interface MediaBucketLike {
  put(
    key: string,
    value: ReadableStream<Uint8Array> | ArrayBuffer | Uint8Array,
    options?: {
      httpMetadata?: { contentType?: string; contentDisposition?: string; cacheControl?: string };
      customMetadata?: Record<string, string>;
    }
  ): Promise<{ key: string; size: number; etag?: string }>;
  get(key: string, options?: { range?: { offset: number; length?: number } }): Promise<MediaObjectBody | null>;
  head(key: string): Promise<MediaObjectMetadata | null>;
  delete(key: string): Promise<void>;
  list(options?: { prefix?: string; limit?: number; cursor?: string }): Promise<{
    objects: MediaObjectMetadata[];
    truncated: boolean;
    cursor?: string;
  }>;
}

/**
 * Pages exposes bindings through the same request context used by the D1 client.
 * Missing R2 configuration is reported as an actionable 503 by media APIs.
 */
export function getMediaBucket(): MediaBucketLike | null {
  try {
    const context = (globalThis as unknown as Record<symbol, { env?: Record<string, unknown> } | undefined>)[
      Symbol.for('__cloudflare-request-context__')
    ];
    const bucket = context?.env?.MEDIA_BUCKET as MediaBucketLike | undefined;
    if (bucket && typeof bucket.put === 'function' && typeof bucket.get === 'function' &&
      typeof bucket.head === 'function' && typeof bucket.delete === 'function' && typeof bucket.list === 'function') return bucket;
  } catch {
    // Cloudflare bindings are unavailable outside a Pages request.
  }
  return null;
}
