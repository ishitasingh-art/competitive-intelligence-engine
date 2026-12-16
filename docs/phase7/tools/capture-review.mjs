/* global process, console, document, innerWidth */
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
});
const rows = [];
try {
  for (const label of ['before', 'after'])
    for (const width of [1440, 768, 390]) {
      const context = await browser.newContext({
        viewport: { width, height: 1000 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      const url = `http://127.0.0.1:${label === 'before' ? 3014 : 3016}/competitive-intelligence-engine/`;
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
          await page
            .getByRole('combobox', { name: 'Select project', exact: true })
            .selectOption('research');
          await page.locator('.research-meta').waitFor();
        }
        await page.screenshot({
          path: `docs/phase7/captures/${label}-${route}-${width}.png`,
          fullPage: false,
        });
        if (label === 'after') {
          const result = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
            .analyze();
          rows.push({
            label,
            width,
            route,
            overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
            violations: result.violations.map((v) => ({
              id: v.id,
              targets: v.nodes.map((n) => n.target),
            })),
            incomplete: result.incomplete.map((v) => ({
              id: v.id,
              targets: v.nodes.map((n) => n.target),
            })),
          });
        }
      }
      await page.goto(url + '#/overview');
      await page.locator('.research-meta').waitFor();
      await page
        .getByRole('combobox', { name: 'Select project', exact: true })
        .selectOption('research');
      await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
      await page.locator('#presentation-chapter-title').waitFor();
      await page.screenshot({ path: `docs/phase7/captures/${label}-presentation-${width}.png` });
      await page.getByRole('button', { name: 'All project sources', exact: true }).click();
      await page.screenshot({
        path: `docs/phase7/captures/${label}-presentation-evidence-${width}.png`,
      });
      await page.keyboard.press('Escape');
      await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
      if (width < 1100) {
        await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
        await page.screenshot({ path: `docs/phase7/captures/${label}-navigation-${width}.png` });
      }
      await context.close();
    }
  fs.writeFileSync(
    'docs/phase7/results/visual-accessibility.json',
    JSON.stringify({ engine: await browser.version(), rows }, null, 2),
  );
  console.log(
    JSON.stringify({
      scans: rows.length,
      violations: rows.filter((r) => r.violations.length),
      overflow: rows.filter((r) => r.overflow),
    }),
  );
} finally {
  await browser.close();
}
