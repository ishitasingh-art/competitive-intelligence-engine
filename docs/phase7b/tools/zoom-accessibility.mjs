/* global process, console, chrome, document, innerWidth, innerHeight, devicePixelRatio, getComputedStyle */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { expect } from '@playwright/test';
const context = await chromium.launchPersistentContext(`work/phase7b/zoom-${Date.now()}`, {
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/usr/bin/chromium',
  viewport: null,
  reducedMotion: 'reduce',
  headless: true,
  args: ['--window-size=1440,1000'],
});
const rows = [];
const url = 'http://127.0.0.1:3018/competitive-intelligence-engine/';
try {
  const settings = await context.newPage();
  await settings.goto('chrome://settings/appearance');
  const page = await context.newPage();
  for (const factor of [2, 4]) {
    await settings.evaluate(
      (f) => new Promise((r) => chrome.settingsPrivate.setDefaultZoom(f, r)),
      factor,
    );
    const confirmed = await settings.evaluate(
      () => new Promise((r) => chrome.settingsPrivate.getDefaultZoom(r)),
    );
    // Chromium stores zoom logarithmically; 400% can round to 3.9999999999999996.
    expect(confirmed).toBeCloseTo(factor, 10);
    for (const route of [
      'overview',
      'benchmarking',
      'positioning',
      'opportunities',
      'battlecards',
      'recommendations',
      'ai-workspace',
    ]) {
      await page.goto(url + '#/' + route);
      if (route === 'ai-workspace')
        await page.getByLabel('Product name', { exact: true }).waitFor();
      else await page.locator('.research-meta').waitFor();
      const stats = await page.evaluate(() => ({
        width: innerWidth,
        height: innerHeight,
        dpr: devicePixelRatio,
        overflow: document.documentElement.scrollWidth - innerWidth,
      }));
      expect(stats.overflow).toBe(0);
      rows.push({ factor, confirmedZoom: confirmed, route, ...stats });
      await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
      await expect(page.locator('.module-nav a[aria-current]')).toBeFocused();
      await expect(page.locator('.app-body')).toHaveAttribute('inert', '');
      await page.keyboard.press('Escape');
      await expect(
        page.getByRole('button', { name: 'Open navigation', exact: true }),
      ).toBeFocused();
    }
    await page.goto(url + '#/overview');
    await page.locator('.research-meta').waitFor();
    await page
      .getByRole('combobox', { name: 'Select project', exact: true })
      .selectOption('research');
    await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
    await page.locator('#presentation-chapter-title').waitFor();
    for (let chapter = 0; chapter < 6; chapter++) {
      if (chapter > 0) {
        const jump = page.getByRole('combobox', { name: 'Jump to chapter', exact: true });
        if (await jump.isVisible()) await jump.selectOption(String(chapter));
        else await page.locator('.presentation-chapters button').nth(chapter).click();
      }
      const title = page.locator('#presentation-chapter-title');
      await expect(title).toBeFocused();
      const rect = await title.boundingBox();
      expect(rect.y).toBeGreaterThanOrEqual(-1);
      expect(rect.y + rect.height).toBeLessThanOrEqual(
        (await page.evaluate(() => innerHeight)) + 1,
      );
      rows.push({
        factor,
        chapter: chapter + 1,
        title: await title.textContent(),
        rect,
        overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      });
      await page
        .locator('.presentation-chapter-content .source-button')
        .filter({ visible: true })
        .first()
        .click();
      const dialog = page.getByRole('dialog', { name: 'Evidence library', exact: true });
      await expect(dialog).toBeVisible();
      expect(await dialog.evaluate((e) => e.matches(':modal'))).toBe(true);
      await expect(
        dialog.getByRole('button', { name: 'Close evidence viewer', exact: true }),
      ).toBeFocused();
      rows.push({
        factor,
        chapter: chapter + 1,
        sourceModal: true,
        name: await dialog.getAttribute('aria-labelledby'),
        motion: await page
          .locator('.presentation-main')
          .evaluate((e) => getComputedStyle(e).transitionDuration),
      });
      await page.keyboard.press('Escape');
      await expect(dialog).not.toBeVisible();
    }
    await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
    await expect(
      page.getByRole('button', { name: 'Present intelligence', exact: true }),
    ).toBeFocused();
  }
  fs.writeFileSync(
    'docs/phase7b/results/native-zoom-accessibility.json',
    JSON.stringify(
      {
        browser: context.browser()?.version(),
        method:
          'Native browser zoom in an isolated profile, reduced motion; assertions on overflow, navigation, modal semantics, focused visible titles and restored exits. No screenshot or screen-reader/device certification.',
        rows,
      },
      null,
      2,
    ),
  );
  console.log({ rows: rows.length });
} finally {
  await context.close();
}
