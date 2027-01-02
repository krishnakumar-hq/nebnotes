import { expect, test } from '@playwright/test';

test('every public sitemap route loads in dark mode and meets text contrast thresholds', async ({ page }) => {
  test.setTimeout(900_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  const sitemapResponse = await page.goto('/sitemap.xml', { waitUntil: 'domcontentloaded' });
  expect(sitemapResponse?.status() ?? 500, 'The generated public sitemap must load').toBe(200);
  const sitemapXml = await sitemapResponse!.text();
  const sitemapPaths = [...sitemapXml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)]
    .map((match) => {
      try {
        return new URL(match[1].trim()).pathname;
      } catch {
        return '';
      }
    })
    .filter((route) => Boolean(route) && route !== '/sitemap.xml')
    .filter((route) => !route.startsWith('/admin') && !route.startsWith('/developer'));
  const routes = [...new Set(sitemapPaths)];
  expect(routes.length, 'The sitemap must contain a substantial public route inventory').toBeGreaterThan(200);

  // Keep at most two live route scanners. The sitemap contains hundreds of
  // routes with several heavy lesson bundles; four simultaneous tabs can exhaust
  // Firefox's CI worker memory before the final representative route assertions.
  const scanPages = [
    page,
    await page.context().newPage(),
  ];
  const failures: Array<{ route: string; reason: string; contrast?: unknown[] }> = [];

  const readContrastIssues = async (scanPage: typeof page) => scanPage.evaluate(() => {
    type ParsedColor = { r: number; g: number; b: number; a: number };
    const parseColor = (value: string): ParsedColor | null => {
      const match = value.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/);
      if (!match) return null;
      return {
        r: Number(match[1]),
        g: Number(match[2]),
        b: Number(match[3]),
        a: match[4] === undefined ? 1 : Number(match[4]),
      };
    };
    const composite = (front: ParsedColor, back: ParsedColor): ParsedColor => ({
      r: front.r * front.a + back.r * (1 - front.a),
      g: front.g * front.a + back.g * (1 - front.a),
      b: front.b * front.a + back.b * (1 - front.a),
      a: 1,
    });
    const luminance = (color: ParsedColor) => {
      const channels = [color.r, color.g, color.b].map((channel) => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };
    const issues: Array<{
      tag: string;
      className: string;
      text: string;
      foreground: string;
      background: string;
      ratio: number;
      required: number;
    }> = [];
    const candidates = Array.from(document.querySelectorAll(
      'h1,h2,h3,h4,h5,h6,p,li,a,button,label,td,th,small,strong,span,code,blockquote',
    ));
    const rootColor = parseColor(getComputedStyle(document.documentElement).backgroundColor)
      || { r: 16, g: 26, b: 20, a: 1 };

    for (const element of candidates) {
      if (element.closest('[aria-hidden="true"],svg,script,style')) continue;
      const directText = Array.from(element.childNodes)
        .filter((child) => child.nodeType === Node.TEXT_NODE)
        .map((child) => child.textContent || '')
        .join(' ')
        .trim();
      if (!directText) continue;
      const style = getComputedStyle(element);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) < 0.5) continue;
      const rect = element.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) continue;
      const foreground = parseColor(style.color);
      if (!foreground) continue;

      const chain: Element[] = [];
      let ancestor: Element | null = element;
      while (ancestor) {
        chain.unshift(ancestor);
        ancestor = ancestor.parentElement;
      }
      let background = rootColor;
      for (const node of chain) {
        const layer = parseColor(getComputedStyle(node).backgroundColor);
        if (layer && layer.a > 0) background = composite(layer, background);
      }
      const visibleForeground = foreground.a < 1 ? composite(foreground, background) : foreground;
      const high = Math.max(luminance(visibleForeground), luminance(background));
      const low = Math.min(luminance(visibleForeground), luminance(background));
      const ratio = (high + 0.05) / (low + 0.05);
      const fontSize = Number.parseFloat(style.fontSize);
      const bold = Number.parseInt(style.fontWeight, 10) >= 700;
      const required = fontSize >= 24 || (fontSize >= 18.66 && bold) ? 3 : 4.5;
      if (ratio + 0.01 < required) {
        issues.push({
          tag: element.tagName.toLowerCase(),
          className: typeof element.className === 'string' ? element.className.slice(0, 120) : '',
          text: directText.slice(0, 90),
          foreground: style.color,
          background: 'rgb(' + Math.round(background.r) + ', ' + Math.round(background.g) + ', ' + Math.round(background.b) + ')',
          ratio: Math.round(ratio * 100) / 100,
          required,
        });
      }
      if (issues.length >= 25) break;
    }
    return issues;
  });

  await Promise.all(scanPages.map(async (scanPage, workerIndex) => {
    for (let index = workerIndex; index < routes.length; index += scanPages.length) {
      const route = routes[index];
      try {
        const response = await scanPage.goto(route, {
          waitUntil: 'domcontentloaded',
          timeout: 30_000,
        });
        if (!response || response.status() >= 400) {
          failures.push({ route, reason: 'HTTP ' + (response?.status() ?? 'no response') });
          continue;
        }
        // A 1,162-route scan can leave Firefox's streamed App Router shell
        // behind the DOMContentLoaded event under Worker CI load. Keep a
        // bounded readiness check without weakening the required landmark.
        await scanPage.locator('#main-content').waitFor({ state: 'visible', timeout: 30_000 });
        const theme = await scanPage.locator('html').getAttribute('data-theme');
        if (theme !== 'dark') {
          failures.push({ route, reason: 'Dark theme was not retained after navigation (data-theme=' + theme + ')' });
          continue;
        }
        const contrastIssues = await readContrastIssues(scanPage);
        if (contrastIssues.length > 0) {
          failures.push({
            route,
            reason: 'Text does not meet WCAG contrast thresholds.',
            contrast: contrastIssues.slice(0, 5),
          });
        }
      } catch (error) {
        failures.push({
          route,
          reason: error instanceof Error ? error.message.slice(0, 300) : String(error).slice(0, 300),
        });
      }
    }
  }));

  await page.goto('/subjects/g11-sci-chem/chapters/g11-chem-c02');
  const chemistryHub = page.locator('.chemistry-unit3-hub');
  await expect(chemistryHub).toBeVisible();
  await expect(chemistryHub).toHaveCSS('background-color', 'rgb(16, 26, 20)');
  await expect(chemistryHub.getByRole('heading', { name: 'Atomic Structure' })).toHaveCSS('color', 'rgb(230, 238, 232)');
  await expect(chemistryHub.locator('header')).toHaveCSS('background-color', 'rgb(24, 37, 28)');
  await expect(chemistryHub.getByRole('link', { name: 'Back to Chemistry units' })).toHaveCSS('color', 'rgb(183, 231, 196)');

  await Promise.all(scanPages.slice(1).map((scanPage) => scanPage.close()));
  expect(
    failures.slice(0, 30),
    routes.length + ' public sitemap routes were audited; failures: ' + JSON.stringify(failures.slice(0, 15)),
  ).toEqual([]);
});

test('Grade 11 Nepali lesson summary panels maintain WCAG AA contrast in dark mode', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const ensureDarkTheme = async () => {
    const html = page.locator('html');
    // Playwright repeatEach can reuse browser storage between repetitions.
    // Do not toggle a preference that is already dark.
    if (await html.getAttribute('data-theme') !== 'dark') {
      await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    }
    await expect(html).toHaveAttribute('data-theme', 'dark');
  };

  await page.goto('/');
  await ensureDarkTheme();

  for (const route of [
    '/subjects/g11-nep/chapters/g11-nep-p08',
    '/subjects/g11-nep/chapters/g11-nep-p10',
  ]) {
    await page.goto(route);
    await ensureDarkTheme();

    const summaryPanel = page.locator('#sec-summary > div').nth(1);
    const summaryText = summaryPanel.locator('p');
    await expect(summaryPanel).toBeVisible();
    await expect(summaryPanel).toHaveCSS('background-color', 'rgb(51, 43, 29)');
    await expect(summaryText).toHaveCSS('color', 'rgb(230, 238, 232)');

    const contrastRatio = await summaryText.evaluate((element) => {
      const parseRgb = (value: string) => {
        const parts = value.match(/[\d.]+/g)?.map(Number) || [];
        if (parts.length < 3) throw new Error('Expected an opaque RGB colour.');
        return parts.slice(0, 3);
      };
      const luminance = (rgb: number[]) => {
        const channels = rgb.map((value) => {
          const channel = value / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
      };
      const foreground = luminance(parseRgb(getComputedStyle(element).color));
      const background = luminance(parseRgb(getComputedStyle(element.parentElement!).backgroundColor));
      const lighter = Math.max(foreground, background);
      const darker = Math.min(foreground, background);
      return (lighter + 0.05) / (darker + 0.05);
    });
    expect(contrastRatio).toBeGreaterThanOrEqual(4.5);
  }
});

