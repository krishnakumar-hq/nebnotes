import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

// The public curriculum and information routes are pre-rendered at build time.
// Use the read-only Workers Static Assets cache for those generated pages and
// intercept cache hits before NextServer so static requests do not spend the
// Workers Free 10 ms CPU budget on repeated React server rendering.
//
// This does not cache runtime D1/Firestore API responses and does not enable
// ISR or on-demand revalidation. Student and editorial data remains
// authoritative in Firestore/D1; dynamic API and admin routes remain dynamic.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
