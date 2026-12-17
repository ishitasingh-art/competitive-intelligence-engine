/* global process, console, chrome, innerWidth, innerHeight, devicePixelRatio, document */
import { chromium } from 'playwright';
import { Buffer } from 'node:buffer';
import fs from 'node:fs';
const label = process.env.REVIEW_LABEL || 'after';
const url = process.env.REVIEW_URL || 'http://127.0.0.1:3011/competitive-intelligence-engine/';
const context = await chromium.launchPersistentContext(
  `work/phase6b4/zoom-${label}-${Date.now()}`,
  {
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
    viewport: null,
    reducedMotion: 'reduce',
    args: ['--window-size=1440,1000'],
  },
);
const rows = [];
try {
  const settings = await context.newPage();
  await settings.goto('chrome://settings/appearance');
  const page = await context.newPage();
  for (const factor of [2, 4]) {
    await settings.evaluate(
      (factor) => new Promise((resolve) => chrome.settingsPrivate.setDefaultZoom(factor, resolve)),
      factor,
    );
    const confirmed = await settings.evaluate(
      () => new Promise((resolve) => chrome.settingsPrivate.getDefaultZoom(resolve)),
    );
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
      else {
        await page.locator('.research-meta').waitFor();
        await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
      }
      const stats = await page.evaluate(() => ({
        cssWidth: innerWidth,
        cssHeight: innerHeight,
        dpr: devicePixelRatio,
        overflow: document.documentElement.scrollWidth - innerWidth,
      }));
      rows.push({ route, factor, confirmed, ...stats });
      const menu = page.getByRole('button', { name: 'Open navigation', exact: true });
      if (await menu.isVisible()) {
        await menu.click();
        const nav = await page.locator('.module-nav a[aria-current]').evaluate((e) => {
          const b = e.getBoundingClientRect();
          return {
            focused: document.activeElement === e,
            top: b.top,
            bottom: b.bottom,
            viewportHeight: innerHeight,
          };
        });
        rows.push({ route, factor, state: 'navigation focus', ...nav });
        await page.keyboard.press('Escape');
      }
      if (route === 'ai-workspace') await page.getByLabel('Product name', { exact: true }).focus();
      if (route === 'battlecards')
        await page.locator('.battlecard-summary h2').scrollIntoViewIfNeeded();
      if (route === 'recommendations') {
        await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
        await page.locator('.action-validation summary').focus();
        rows.push({
          route,
          factor,
          state: 'reading focus',
          ...(await page.evaluate(() => {
            const e = document.activeElement;
            const b = e.getBoundingClientRect();
            return {
              focus: e.textContent,
              top: b.top,
              bottom: b.bottom,
              viewportHeight: innerHeight,
              overflow: document.documentElement.scrollWidth - innerWidth,
            };
          })),
        });
      }
      if (['battlecards', 'ai-workspace', 'recommendations'].includes(route)) {
        const cdp = await context.newCDPSession(page);
        const shot = await cdp.send('Page.captureScreenshot', {
          format: 'png',
          captureBeyondViewport: false,
          fromSurface: true,
        });
        fs.writeFileSync(
          `docs/phase6b4/captures/${label}-zoom-${factor}-${route}.png`,
          Buffer.from(shot.data, 'base64'),
        );
        await cdp.detach();
      }
    }
  }
  fs.writeFileSync(
    `work/phase6b4/${label}-zoom.json`,
    JSON.stringify(
      {
        method:
          'Isolated Chromium profile; chrome.settingsPrivate native browser zoom, not CSS zoom, pinch scale or deviceScaleFactor substitution. Physical window 1440x1000; recorded CSS viewport and DPR confirm reflow.',
        rows,
      },
      null,
      2,
    ),
  );
  console.log(JSON.stringify(rows, null, 2));
} finally {
  await context.close();
}
