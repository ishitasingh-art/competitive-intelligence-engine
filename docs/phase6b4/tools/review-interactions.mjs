/* global process, console, document, window, innerWidth, getComputedStyle */
import { chromium } from 'playwright';
import fs from 'node:fs';
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const rows = [];
try {
  for (const [label, port] of [
    ['before', 3010],
    ['after', 3011],
  ]) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${port}/competitive-intelligence-engine/#/recommendations`);
    await page.locator('.research-meta').waitFor();
    await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
    await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
    const copy = page.locator('.story-chapters .story-deck').first();
    await copy.evaluate((e) =>
      window.scrollTo(0, window.scrollY + e.getBoundingClientRect().top - 30),
    );
    await page.screenshot({ path: `docs/phase6b4/captures/${label}-toolbar-overlap-1440.png` });
    rows.push({
      label,
      state: 'scrolled narrative',
      ...(await copy.evaluate((e) => {
        const b = e.getBoundingClientRect();
        return {
          top: b.top,
          toolbarAtText: document
            .elementsFromPoint(b.left + 5, b.top + 5)
            .some((n) => n.closest('.reading-toolbar')),
        };
      })),
    });
    await page.keyboard.press('Escape');
    for (const width of [768, 390, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      if (!(await page.getByRole('button', { name: 'Open navigation', exact: true }).isVisible())) {
        rows.push({ label, width, state: 'persistent navigation' });
        continue;
      }
      await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
      const current = page.locator('.module-nav a[aria-current]');
      rows.push({
        label,
        width,
        state: 'drawer',
        focused: await current.evaluate((e) => document.activeElement === e),
        transition: await page
          .locator('.sidebar')
          .evaluate((e) => getComputedStyle(e).transitionDuration),
        overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      });
      if (label === 'after')
        await page.screenshot({ path: `docs/phase6b4/captures/after-navigation-${width}.png` });
      await page.keyboard.press('Tab');
      rows.push({
        label,
        width,
        state: 'next keyboard target',
        focus: await page.evaluate(() => document.activeElement.textContent?.trim()),
      });
      await page.keyboard.press('Escape');
      rows.push({
        label,
        width,
        state: 'escape',
        focus: await page.evaluate(() => document.activeElement.getAttribute('aria-label')),
      });
    }
    await context.close();
  }
  fs.writeFileSync('work/phase6b4/interactions.json', JSON.stringify(rows, null, 2));
  console.log(JSON.stringify(rows, null, 2));
} finally {
  await browser.close();
}
