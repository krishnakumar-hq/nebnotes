import { defineConfig, devices } from '@playwright/test';

const e2ePort = process.env.NEB_E2E_PORT || '3000';
const e2eBaseUrl = `http://127.0.0.1:${e2ePort}`;

const localServerCommand = process.env.NEB_E2E_SERVER === 'node'
  ? `npm --prefix web run start -- --hostname 127.0.0.1 --port ${e2ePort}`
  : `npm --prefix web run e2e:start -- --port ${e2ePort}`;

export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL: e2eBaseUrl,
    trace: 'retain-on-failure',
    ...devices['Desktop Chrome'],
    launchOptions: process.env.CI
      ? {}
      : { executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' },
  },
  webServer: {
    command: localServerCommand,
    url: e2eBaseUrl,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
