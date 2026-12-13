import { getOptionalRequestContext } from '@cloudflare/next-on-pages';

type StaticAssetFetcher = {
  fetch(request: Request): Promise<Response>;
};

type RuntimeEnv = {
  ASSETS?: StaticAssetFetcher;
};

/**
 * Fetch a public file from the deployed Cloudflare Pages asset store.
 * The URL fallback keeps this usable with the regular Next.js dev server.
 */
export async function fetchStaticAsset(requestUrl: string, assetPath: string): Promise<Response> {
  const assetUrl = new URL(assetPath, requestUrl);
  let assets: StaticAssetFetcher | undefined;

  try {
    const context = getOptionalRequestContext();
    assets = (context?.env as unknown as RuntimeEnv | undefined)?.ASSETS;
  } catch {
    // Standard Next.js development does not always provide a Pages request context.
  }

  const request = new Request(assetUrl.toString(), {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  return assets?.fetch ? assets.fetch(request) : fetch(request);
}
