#!/usr/bin/env node
/**
 * Post-deployment IndexNow URL submission script for NEB Notes Nepal.
 * Submits only public, indexable URLs to https://api.indexnow.org/indexnow.
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs https://nebnotes.pages.dev/ https://nebnotes.pages.dev/guides
 *   node scripts/submit-indexnow.mjs --dry-run https://nebnotes.pages.dev/guides
 */

const HOST = 'nebnotes.pages.dev';
const INDEXNOW_KEY = 'ab4cd55849586c84f4d828730ffc2fb2';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const PRIVATE_PREFIXES = ['/admin', '/developer', '/api/', '/auth/', '/profile', '/dashboard'];

function isAllowedPublicUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.hostname !== HOST || parsed.protocol !== 'https:') return false;
    return !PRIVATE_PREFIXES.some((prefix) => parsed.pathname.startsWith(prefix));
  } catch {
    return false;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const candidateUrls = args.filter((arg) => arg !== '--dry-run');

  const urls = candidateUrls.filter(isAllowedPublicUrl);
  if (urls.length === 0) {
    console.error('No valid public https://nebnotes.pages.dev URLs supplied.');
    process.exit(1);
  }

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  if (dryRun) {
    console.log('IndexNow dry-run payload:');
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    console.error(`IndexNow submission failed (${res.status}): ${body}`);
    process.exit(1);
  }

  console.log(`IndexNow accepted ${urls.length} URL(s) with HTTP ${res.status}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
