import { test, expect } from '@playwright/test';

test('calendar event loading stays inside its own section while calendar controls remain usable', async ({ page }) => {
  let releaseFeed!: () => void;
  const feedGate = new Promise<void>((resolve) => {
    releaseFeed = resolve;
  });

  await page.route('**/api/public-calendar-events*', async (route) => {
    await feedGate;
    await route.continue();
  });

  try {
    await page.goto('/calendar');
    const eventSkeleton = page.getByRole('status', { name: 'Loading published academic events' });

    await expect(eventSkeleton).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Academic calendar' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('button', { name: 'नेपाली' })).toBeEnabled();
  } finally {
    releaseFeed();
  }

  await expect(page.getByRole('status', { name: 'Loading published academic events' })).toHaveCount(0, { timeout: 15000 });
});
