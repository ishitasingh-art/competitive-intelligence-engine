/* global process, console, document, innerWidth, window */
import { chromium } from 'playwright';
import fs from 'node:fs';
const label = process.env.REVIEW_LABEL || 'after';
const url = process.env.REVIEW_URL || 'http://127.0.0.1:3009/competitive-intelligence-engine/';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const observations = [];
try {
  for (const width of [1440, 768, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 1440 ? 1000 : 1000 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    for (const [route, project] of [
      ['opportunities', 'research'],
      ['recommendations', 'research'],
    ]) {
      await page.goto(url + '#/' + route);
      await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
      await page.getByRole('combobox', { name: 'Select project' }).selectOption(project);
      await page.screenshot({
        path: `docs/phase6b3/captures/${label}-${route}-${width}-viewport.png`,
      });
      await page.screenshot({
        path: `docs/phase6b3/captures/${label}-${route}-${width}.png`,
        fullPage: true,
      });
      if (label === 'after') {
        await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
        await page.locator('.story-picker select').selectOption({ index: 1 });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({
          path: `docs/phase6b3/captures/reading-${route}-${width}.png`,
          fullPage: true,
        });
        await page.getByRole('button', { name: 'Exit reading mode', exact: true }).click();
      }
      observations.push({
        label,
        route,
        project,
        width,
        overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      });
    }
    await context.close();
  }
  fs.mkdirSync('work/phase6b3', { recursive: true });
  fs.writeFileSync(`work/phase6b3/${label}-captures.json`, JSON.stringify(observations, null, 2));
  console.log(JSON.stringify(observations));
} finally {
  await browser.close();
}
