import { expect, test } from '@playwright/test';

const AFFECTED_LESSON = '/subjects/g11-eng/chapters/g11-eng-u10-l01';
const OTHER_G11_LESSON = '/subjects/g11-eng/chapters/g11-eng-u03-l01';

type Theme = 'light' | 'dark';

async function openLessonInTheme(page: import('@playwright/test').Page, path: string, theme: Theme) {
  await page.goto('/');
  await page.evaluate((value) => {
    window.localStorage.setItem('nebnotes-theme', value);
  }, theme);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

  await page.goto(path);
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
  await expect(page.locator('.g11-english')).toBeVisible();
  const navigation = page.getByRole('navigation', { name: 'Lesson section navigation' });
  await expect(navigation).toBeVisible({ timeout: 20_000 });
  return navigation;
}

async function readNavigationContrast(navigation: import('@playwright/test').Locator) {
  return navigation.getByRole('link').evaluateAll((links) => {
    type Color = { r: number; g: number; b: number; a: number };
    const parseColor = (value: string): Color | null => {
      const values = value.match(/[\d.]+/g)?.map(Number) ?? [];
      if (values.length < 3) return null;
      return { r: values[0], g: values[1], b: values[2], a: values.length > 3 ? values[3] : 1 };
    };
    const composite = (front: Color, back: Color): Color => ({
      r: front.r * front.a + back.r * (1 - front.a),
      g: front.g * front.a + back.g * (1 - front.a),
      b: front.b * front.a + back.b * (1 - front.a),
      a: 1,
    });
    const luminance = (color: Color) => {
      const channels = [color.r, color.g, color.b].map((channel) => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };

    return links.map((link) => {
      const style = getComputedStyle(link);
      const foreground = parseColor(style.color) ?? { r: 0, g: 0, b: 0, a: 1 };
      const chain: Element[] = [];
      let ancestor: Element | null = link;
      while (ancestor) {
        chain.unshift(ancestor);
        ancestor = ancestor.parentElement;
      }
      let background: Color = { r: 255, g: 255, b: 255, a: 1 };
      for (const node of chain) {
        const layer = parseColor(getComputedStyle(node).backgroundColor);
        if (layer && layer.a > 0) background = composite(layer, background);
      }
      const visibleForeground = foreground.a < 1 ? composite(foreground, background) : foreground;
      const light = Math.max(luminance(visibleForeground), luminance(background));
      const dark = Math.min(luminance(visibleForeground), luminance(background));
      const rect = link.getBoundingClientRect();
      return {
        text: (link.textContent ?? '').trim(),
        href: (link as HTMLAnchorElement).getAttribute('href') ?? '',
        foreground: style.color,
        background: `rgb(${Math.round(background.r)}, ${Math.round(background.g)}, ${Math.round(background.b)})`,
        ratio: (light + 0.05) / (dark + 0.05),
        hidden: style.display === 'none' || style.visibility === 'hidden' || rect.width < 1 || rect.height < 1,
      };
    });
  });
}

test('Grade 11 English lesson navigation meets WCAG AA and keeps table scrolling scoped in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const theme of ['light', 'dark'] as const) {
    const navigation = await openLessonInTheme(page, AFFECTED_LESSON, theme);
    const links = navigation.getByRole('link');
    expect(await links.count()).toBeGreaterThanOrEqual(5);

    const contrast = await readNavigationContrast(navigation);
    const failures = contrast.filter((link) => !link.text || link.hidden || link.ratio < 4.5);
    expect(
      failures,
      `Grade 11 English lesson navigation must maintain 4.5:1 contrast in ${theme} mode: ${JSON.stringify(failures)}`,
    ).toEqual([]);

    const neutralLink = contrast.find((link) => link.href === '#vocabulary');
    expect(neutralLink, 'The affected lesson must retain its Vocabulary section link').toBeTruthy();
    expect(neutralLink!.background).toBe(
      theme === 'dark' ? 'rgb(16, 26, 20)' : 'rgb(250, 248, 248)',
    );

    const scrollState = await navigation.evaluate((element) => ({
      overflowX: getComputedStyle(element).overflowX,
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    }));
    expect(scrollState.overflowX).toBe('auto');
    expect(scrollState.scrollWidth).toBeGreaterThan(scrollState.clientWidth);
    await navigation.evaluate((element) => { element.scrollLeft = element.scrollWidth; });
    expect(await navigation.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

    const firstLink = links.first();
    await firstLink.focus();
    await page.keyboard.press('Tab');
    await expect(links.nth(1)).toBeFocused();
    const focusStyle = await links.nth(1).evaluate((element) => {
      const style = getComputedStyle(element);
      return { outlineStyle: style.outlineStyle, outlineWidth: Number.parseFloat(style.outlineWidth) };
    });
    expect(focusStyle.outlineStyle).not.toBe('none');
    expect(focusStyle.outlineWidth).toBeGreaterThanOrEqual(2);

    // Exercise the same semantic class emitted by MathRenderer for real table
    // wrappers. The wide child table proves the wrapper still scrolls internally.
    const tableStyles = await page.locator('.g11-english').evaluate((root) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'math-renderer-table-scroll overflow-x-auto my-4 rounded-xl border border-[#9aaeb5] bg-white shadow-xs';
      wrapper.style.width = '100%';
      const table = document.createElement('table');
      table.style.minWidth = '600px';
      table.innerHTML = '<tbody><tr><td>Grade 11 English table wrapper</td></tr></tbody>';
      wrapper.append(table);
      root.append(wrapper);
      const style = getComputedStyle(wrapper);
      const result = {
        backgroundColor: style.backgroundColor,
        borderColor: style.borderTopColor,
        borderWidth: style.borderTopWidth,
        borderRadius: style.borderTopLeftRadius,
        overflowX: style.overflowX,
        clientWidth: wrapper.clientWidth,
        scrollWidth: wrapper.scrollWidth,
      };
      wrapper.remove();
      return result;
    });
    expect(tableStyles.backgroundColor).toBe(
      theme === 'dark' ? 'rgb(24, 37, 28)' : 'rgb(255, 255, 255)',
    );
    expect(tableStyles.borderRadius).not.toBe('0px');
    expect(Number.parseFloat(tableStyles.borderWidth)).toBeGreaterThan(0);
    expect(tableStyles.overflowX).toBe('auto');
    expect(tableStyles.scrollWidth).toBeGreaterThan(tableStyles.clientWidth);
  }

  // The same navigation treatment must remain valid on another Grade 11 English lesson.
  for (const theme of ['light', 'dark'] as const) {
    const navigation = await openLessonInTheme(page, OTHER_G11_LESSON, theme);
    const contrast = await readNavigationContrast(navigation);
    const failures = contrast.filter((link) => !link.text || link.hidden || link.ratio < 4.5);
    expect(
      failures,
      `Other Grade 11 English lessons must maintain 4.5:1 navigation contrast in ${theme} mode: ${JSON.stringify(failures)}`,
    ).toEqual([]);
  }
});
