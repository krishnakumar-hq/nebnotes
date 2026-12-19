import { defineConfig, devices } from '@playwright/test';
import path from 'node:path';

const localServerCommand = process.env.NEB_E2E_SERVER === 'node'
  ? 'node web/.next/standalone/web/server.js'
  : 'npm --prefix web run e2e:start';

export default defineConfig({
  testDir: './tests/browser',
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
    // Preserve Wrangler startup diagnostics when the Worker fails its URL probe in CI.
    stdout: 'pipe',
    // Treat Wrangler's listening message as process readiness so HTTP 500 responses
    // reach the real route assertions instead of timing out before Playwright starts.
    wait: { stdout: /Ready on http:\/\/localhost:3000/ },
    env: {
      XDG_CONFIG_HOME: process.env.XDG_CONFIG_HOME || path.resolve('.wrangler-home'),
    },
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
