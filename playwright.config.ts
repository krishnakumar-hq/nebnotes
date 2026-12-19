import { defineConfig, devices } from '@playwright/test';

const localServerCommand = process.env.NEB_E2E_SERVER === 'node'
  ? 'npm --prefix web run start -- --hostname 127.0.0.1'
  : process.env.NEB_E2E_SERVER === 'dev'
    ? 'npm --prefix web run dev -- --hostname 127.0.0.1 --port 3000'
    : 'npm --prefix web run e2e:start';

export default defineConfig({
  testDir: './tests/browser',
  testIgnore: process.env.NEB_E2E_SERVER === 'dev' ? [] : ['**/editor-preview.spec.ts'],
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:3000',
    trace: 'retain-on-failure',
    ...devices['Desktop Chrome'],
    launchOptions: process.env.CI
      ? {}
      : { executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' },
  },
  webServer: {
    command: localServerCommand,
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
