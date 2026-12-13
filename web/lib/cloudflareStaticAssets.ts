type StaticAssetFetcher = {
  fetch(request: Request): Promise<Response>;
};

type RuntimeEnv = {
  ASSETS?: StaticAssetFetcher;
};

/**
 * Fetch a public file from the deployed Cloudflare Pages asset store.
 * The URL fallback keeps this usable with the regular Next.js dev server and
 * Node-based repository tests, where the Pages-only package is not available
 * through Node's package exports.
 */
export async function fetchStaticAsset(requestUrl: string, assetPath: string): Promise<Response> {
  const assetUrl = new URL(assetPath, requestUrl);
  let assets: StaticAssetFetcher | undefined;

  try {
    // Load the Pages adapter only when a request actually needs its runtime context.
    const { getOptionalRequestContext } = await import('@cloudflare/next-on-pages');
    const context = getOptionalRequestContext();
    assets = (context?.env as unknown as RuntimeEnv | undefined)?.ASSETS;
  } catch {
    // Standard Next.js development and Node-based tests may not have a Pages context.
  }

  const request = new Request(assetUrl.toString(), {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  return assets?.fetch ? assets.fetch(request) : fetch(request);
}
