import { defineConfig, devices } from '@playwright/test';

const serverMode = process.env.NEB_E2E_SERVER || 'pages';
const rawPort = process.env.NEB_E2E_PORT || '3000';
const e2ePort = Number(rawPort);

if (!Number.isInteger(e2ePort) || e2ePort < 1 || e2ePort > 65535) {
  throw new Error(`Invalid NEB_E2E_PORT: ${rawPort}`);
}

const e2eBaseUrl = `http://127.0.0.1:${e2ePort}`;

const localServerCommand =
  serverMode === 'node'
    ? `npm --prefix web run start -- --hostname 127.0.0.1 --port ${e2ePort}`
    : serverMode === 'dev'
      ? `npm --prefix web run dev -- --hostname 127.0.0.1 --port ${e2ePort}`
      : `npm --prefix web run e2e:start -- --ip 127.0.0.1 --port ${e2ePort}`;

export default defineConfig({
  testDir: './tests/browser',

  // Python Studio's local preview test requires the real Next.js
  // development server and its dynamically written preview fixture.
  testIgnore:
    serverMode === 'dev'
      ? []
      : ['**/editor-preview.spec.ts'],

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

    launchOptions: process.env.CI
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
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
