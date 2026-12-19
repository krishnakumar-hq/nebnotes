import { getCloudflareContext } from '@opennextjs/cloudflare';

/** Return the current Worker environment, or undefined outside a request. */
export function getCloudflareEnv(): Record<string, unknown> | undefined {
  try {
    return getCloudflareContext().env as unknown as Record<string, unknown>;
  } catch {
    // Next static generation, ordinary Node scripts and local tests have no Worker request.
    return undefined;
  }
}
