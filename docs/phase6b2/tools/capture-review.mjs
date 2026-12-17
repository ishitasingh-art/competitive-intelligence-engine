/* global process, console, document, innerWidth */
import { chromium } from 'playwright';
import fs from 'node:fs';
const label = process.env.REVIEW_LABEL || 'after';
const url = process.env.REVIEW_URL || 'http://127.0.0.1:3007/competitive-intelligence-engine/';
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
      ['positioning', 'research'],
      ['benchmarking', 'demo'],
    ]) {
      await page.goto(url + '#/' + route);
      await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
      await page.getByRole('combobox', { name: 'Select project' }).selectOption(project);
      if (route === 'benchmarking')
        await page.getByRole('checkbox', { name: 'Show evidence gaps' }).check();
      await page.screenshot({
        path: `docs/phase6b2/captures/${label}-${route}-${width}-viewport.png`,
      });
      await page.screenshot({
        path: `docs/phase6b2/captures/${label}-${route}-${width}.png`,
        fullPage: true,
      });
      if (label === 'after' && route === 'positioning') {
        await page
          .getByRole('group', { name: 'Competitor list alternative' })
          .getByRole('button', { name: 'Shopify Plus', exact: true })
          .click();
        await page
          .locator('.messaging-dna')
          .evaluate((element) => element.scrollIntoView({ block: 'start' }));
        await page
          .locator('.messaging-dna')
          .screenshot({ path: `docs/phase6b2/captures/after-dna-${width}.png` });
      }
      if (label === 'after' && route === 'benchmarking') {
        await page.getByLabel('Gap state', { exact: true }).selectOption('conflicting');
        await page
          .locator('.gap-explorer')
          .evaluate((element) => element.scrollIntoView({ block: 'start' }));
        await page
          .locator('.gap-explorer')
          .screenshot({ path: `docs/phase6b2/captures/after-conflict-${width}.png` });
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
  fs.mkdirSync('work/phase6b2', { recursive: true });
  fs.writeFileSync(`work/phase6b2/${label}-captures.json`, JSON.stringify(observations, null, 2));
  console.log(JSON.stringify(observations));
} finally {
  await browser.close();
}
