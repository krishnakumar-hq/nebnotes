import { defineCloudflareConfig } from '@opennextjs/cloudflare';

// The site does not use Next ISR or route revalidation. Student and editorial
// data remains authoritative in Firestore/D1, not in a deployment cache.
export default defineCloudflareConfig();
