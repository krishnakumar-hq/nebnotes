import { getCloudflareEnv } from './cloudflareContext';

type StaticAssetFetcher = {
  fetch(request: Request): Promise<Response>;
};

type RuntimeEnv = {
  ASSETS?: StaticAssetFetcher;
};

/**
 * Fetch a public file from the deployed Cloudflare Worker asset binding.
 * The URL fallback keeps this usable with the regular Next.js dev server and
 * Node-based repository tests, where no Worker request context is available.
 */
export async function fetchStaticAsset(requestUrl: string, assetPath: string): Promise<Response> {
  const assetUrl = new URL(assetPath, requestUrl);
  let assets: StaticAssetFetcher | undefined;

  assets = getCloudflareEnv()?.ASSETS as StaticAssetFetcher | undefined;

  const request = new Request(assetUrl.toString(), {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  return assets?.fetch ? assets.fetch(request) : fetch(request);
}
