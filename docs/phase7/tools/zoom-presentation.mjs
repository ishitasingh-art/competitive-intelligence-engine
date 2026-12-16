/* global process, console, chrome, document, innerWidth, innerHeight, devicePixelRatio */
import { chromium } from 'playwright';
import { Buffer } from 'node:buffer';
import { expect } from '@playwright/test';
import fs from 'node:fs';
const context = await chromium.launchPersistentContext(`work/phase7/zoom-${Date.now()}`, {
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
  viewport: null,
  reducedMotion: 'reduce',
  args: ['--window-size=1440,1000'],
  headless: true,
});
const url = process.env.REVIEW_URL || 'http://127.0.0.1:3016/competitive-intelligence-engine/';
const rows = [];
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
    await page.goto(url + '#/overview');
    await page
      .getByRole('combobox', { name: 'Select project', exact: true })
      .selectOption('research');
    await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
    await page.locator('#presentation-chapter-title').waitFor();
    for (let chapter = 0; chapter < 6; chapter++) {
      const compact = page.getByRole('combobox', { name: 'Jump to chapter', exact: true });
      if (chapter > 0) {
        if (await compact.isVisible()) await compact.selectOption(String(chapter));
        else await page.locator('.presentation-chapters button').nth(chapter).click();
      }
      await expect(page.locator('#presentation-chapter-title')).toBeFocused();
      rows.push({
        factor,
        confirmed,
        chapter: chapter + 1,
        ...(await page.locator('#presentation-chapter-title').evaluate((e) => {
          const b = e.getBoundingClientRect();
          return {
            cssWidth: innerWidth,
            cssHeight: innerHeight,
            dpr: devicePixelRatio,
            focus: document.activeElement === e,
            headingTop: b.top,
            headingBottom: b.bottom,
            overflow: document.documentElement.scrollWidth - innerWidth,
          };
        })),
      });
      const cdp = await context.newCDPSession(page);
      const shot = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: false,
        fromSurface: true,
      });
      fs.writeFileSync(
        `docs/phase7/captures/zoom-${factor}-chapter-${chapter + 1}.png`,
        Buffer.from(shot.data, 'base64'),
      );
      await cdp.detach();
      await page
        .locator('.presentation-chapter-content .source-button')
        .filter({ visible: true })
        .first()
        .click();
      const dialog = page.getByRole('dialog', { name: 'Evidence library', exact: true });
      rows.push({
        factor,
        chapter: chapter + 1,
        state: 'source',
        visible: await dialog.isVisible(),
        overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      });
      await page.keyboard.press('Escape');
    }
    await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
    rows.push({
      factor,
      state: 'exit',
      focused: await page
        .getByRole('button', { name: 'Present intelligence', exact: true })
        .evaluate((e) => document.activeElement === e),
    });
  }
  fs.writeFileSync(
    'docs/phase7/results/zoom-presentation.json',
    JSON.stringify(
      {
        method:
          'Native Chromium settings zoom in an isolated profile; physical content viewport 1440x913, zoom2 gives720x456/DPR2, zoom4 gives360x228/DPR4. Compositor screenshots, not CSS zoom or DPR substitution.',
        rows,
      },
      null,
      2,
    ),
  );
  console.log(JSON.stringify(rows, null, 2));
  if (
    rows.some(
      (r) =>
        r.overflow > 0 ||
        ('headingBottom' in r &&
          (!r.focus || r.headingTop < -1 || r.headingBottom > r.cssHeight + 1)),
    )
  )
    process.exitCode = 1;
} finally {
  await context.close();
}
