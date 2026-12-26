import assert from 'node:assert/strict';
import {
  createMaintenanceResponse,
  isMaintenanceExemptPath,
  isMaintenanceStaticPath,
  readMaintenanceMode,
  type MaintenanceD1Binding,
} from '../web/lib/maintenanceMode';

function createMockDb(valueJson: string | null, shouldFail = false): MaintenanceD1Binding {
  return {
    prepare(query: string) {
      assert.match(query, /platform_settings/);
      return {
        bind(...values: unknown[]) {
          assert.deepEqual(values, ['general']);
          return {
            async first<T>() {
              if (shouldFail) throw new Error('settings table unavailable');
              if (valueJson === null) return null;
              return { value_json: valueJson } as unknown as T;
            },
          };
        },
      };
    },
  };
}

async function run() {
  assert.equal(await readMaintenanceMode(createMockDb('{"maintenanceMode":true}')), true);
  assert.equal(await readMaintenanceMode(createMockDb('{"maintenanceMode":false}')), false);
  assert.equal(await readMaintenanceMode(createMockDb('{"maintenanceMode":"true"}')), false);
  assert.equal(await readMaintenanceMode(createMockDb('not-json')), false);
  assert.equal(await readMaintenanceMode(createMockDb(null)), false);
  assert.equal(await readMaintenanceMode(createMockDb(null, true)), false);
  assert.equal(await readMaintenanceMode(null), false);

  for (const path of ['/admin', '/admin/', '/admin/login', '/admin/settings', '/api/admin', '/api/admin/settings', '/api/admin/reauth/verify', '/api/analytics/admin', '/api/analytics/admin/export', '/api/admin/verify-turnstile']) {
    assert.equal(isMaintenanceExemptPath(path), true, path + ' must preserve the Admin Portal.');
  }
  for (const path of ['/admin-evil', '/administrator', '/api/administer', '/dashboard', '/auth/login', '/api/auth/login', '/api/auth/register', '/api/auth/verify-turnstile', '/api/public-content', '/api/analytics/events']) {
    assert.equal(isMaintenanceExemptPath(path), false, path + ' must not receive the admin bypass.');
  }

  assert.equal(isMaintenanceStaticPath('/_next/static/chunks/app.js'), true);
  assert.equal(isMaintenanceStaticPath('/neb-notes-logo.png'), true);
  assert.equal(isMaintenanceStaticPath('/favicon.ico'), true);
  assert.equal(isMaintenanceStaticPath('/uploads/private-notes.pdf'), false);

  const pageResponse = createMaintenanceResponse(new Request('https://nebnotes.pages.dev/grades/12'));
  assert.equal(pageResponse.status, 503);
  assert.equal(pageResponse.headers.get('cache-control')?.includes('no-store'), true);
  assert.equal(pageResponse.headers.get('x-robots-tag'), 'noindex, nofollow, noarchive');
  const page = await pageResponse.text();
  for (const expected of [
    "We’ll Be Back Shortly",
    'NEB Notes Nepal',
    '/neb-notes-logo.png',
    'nebnotes1@gmail.com',
    'https://www.facebook.com/share/14oKZmyumpr/',
    'https://www.instagram.com/nebnotesnepal/',
    'https://www.tiktok.com/@nebnotesnepal',
    'Follow @nebnotesnepal on Instagram and TikTok',
  ]) assert.ok(page.includes(expected), 'Maintenance page must contain ' + expected);

  const apiResponse = createMaintenanceResponse(new Request('https://nebnotes.pages.dev/api/public-content'));
  assert.equal(apiResponse.status, 503);
  assert.match(apiResponse.headers.get('content-type') || '', /application\/json/);
  const apiBody = await apiResponse.json() as { code?: string };
  assert.equal(apiBody.code, 'MAINTENANCE_MODE');

  const headResponse = createMaintenanceResponse(new Request('https://nebnotes.pages.dev/grades/12', { method: 'HEAD' }));
  assert.equal(headResponse.status, 503);
  assert.equal(headResponse.body, null);

  console.log('PASS: Maintenance state parsing, fail-open recovery, strict Admin Portal bypass, static assets, branded 503 page, public API block and HEAD responses.');
}

void run();
