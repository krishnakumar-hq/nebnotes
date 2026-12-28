import { defineConfig, devices } from '@playwright/test';
import path from 'node:path';

const serverMode = process.env.NEB_E2E_SERVER || 'worker';
const priority4Matrix = process.env.NEB_E2E_PRIORITY4_MATRIX === '1';
const rawPort = process.env.NEB_E2E_PORT || '3000';
const e2ePort = Number(rawPort);
const rawPersistPath = process.env.NEB_E2E_PERSIST_TO || '.wrangler/e2e-state';
const persistPathParts = rawPersistPath.replace(/\\/g, '/').split('/');

if (!Number.isInteger(e2ePort) || e2ePort < 1 || e2ePort > 65535) {
  throw new Error(`Invalid NEB_E2E_PORT: ${rawPort}`);
}
if (!['worker', 'node', 'dev'].includes(serverMode)) {
  throw new Error(`Unsupported NEB_E2E_SERVER: ${serverMode}`);
}
if (serverMode === 'worker' && e2ePort !== 3000) {
  throw new Error('The Cloudflare Worker preview uses port 3000; use NEB_E2E_SERVER=node or dev for a custom port.');
}
if (
  path.isAbsolute(rawPersistPath) ||
  persistPathParts[0] !== '.wrangler' ||
  persistPathParts.some((part) => !/^[a-zA-Z0-9._-]+$/.test(part))
) {
  throw new Error('NEB_E2E_PERSIST_TO must be a safe relative path inside web/.wrangler.');
}

const e2eBaseUrl = `http://127.0.0.1:${e2ePort}`;
const localServerCommand =
  serverMode === 'node'
    ? 'node web/.next/standalone/web/server.js'
    : serverMode === 'dev'
      ? `npm --prefix web run dev -- --hostname 127.0.0.1 --port ${e2ePort}`
      : `npm --prefix web run cloudflare:preview -- --env preview --port ${e2ePort} --persist-to "${path.join(...persistPathParts)}"`;

export default defineConfig({
  testDir: './tests/browser',
  ...(priority4Matrix
    ? {
        testMatch: [
          '**/priority4-quality.spec.ts',
          '**/website-wide-responsive-ui.spec.ts',
        ],
        projects: [
          { name: 'chromium', use: { ...devices['Desktop Chrome'], browserName: 'chromium' } },
          { name: 'firefox', use: { ...devices['Desktop Firefox'], browserName: 'firefox' } },
          { name: 'webkit', use: { ...devices['Desktop Safari'], browserName: 'webkit' } },
        ],
      }
    : {
        testIgnore: serverMode === 'dev' ? [] : ['**/editor-preview.spec.ts'],
      }),
  fullyParallel: false,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: e2eBaseUrl,
    trace: 'retain-on-failure',
    ...devices['Desktop Chrome'],
    launchOptions: process.env.CI || priority4Matrix
      ? {}
      : {
          executablePath:
            process.env.CHROME_PATH ||
            'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        },
  },
  webServer: {
    command: localServerCommand,
    url: e2eBaseUrl,
    ...(serverMode === 'worker'
      ? { wait: { stdout: /Ready on http:\/\/(?:localhost|127\.0\.0\.1):3000/ } }
      : {}),
    stdout: 'pipe',
    stderr: 'pipe',
    env: {
      XDG_CONFIG_HOME: process.env.XDG_CONFIG_HOME || path.resolve('.wrangler-home'),
      NEB_E2E_PORT: String(e2ePort),
      NEB_RUNTIME_DIAGNOSTICS: '1',
      PORT: String(e2ePort),
      HOSTNAME: '127.0.0.1',
    },
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
