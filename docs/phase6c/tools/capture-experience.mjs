/* global process, console, window, document, innerWidth */
import { chromium } from 'playwright';
import fs from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
const label = process.env.REVIEW_LABEL || 'after';
const syntheticOnly = process.env.REVIEW_SYNTHETIC_ONLY === '1';
const url = process.env.REVIEW_URL || 'http://127.0.0.1:3013/competitive-intelligence-engine/';
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const rows = [];
const scans = [];
async function audit(page, width, chapter, state) {
  if (process.env.REVIEW_AUDIT !== '1' || label !== 'after') return;
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  scans.push({
    width,
    chapter: chapter + 1,
    state,
    violations: result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
    incomplete: result.incomplete.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
  });
}
try {
  for (const width of syntheticOnly ? [1440, 390] : [1440, 768, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 1000 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto(url + '#/overview');
    await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
    await page
      .getByRole('combobox', { name: 'Select project', exact: true })
      .selectOption('research');
    if (label === 'after') {
      await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
      await page.locator('#presentation-chapter-title').waitFor();
    }
    for (let chapter = 0; chapter < 6; chapter++) {
      if (syntheticOnly) break;
      if (label === 'before') {
        const route = [
          'overview',
          'positioning',
          'positioning',
          'opportunities',
          'recommendations',
          'benchmarking',
        ][chapter];
        await page.goto(url + '#/' + route);
        await page.locator('.research-meta').waitFor();
      } else {
        const compact = page.getByRole('combobox', { name: 'Jump to chapter', exact: true });
        if (await compact.isVisible()) await compact.selectOption(String(chapter));
        else await page.locator('.presentation-chapters button').nth(chapter).click();
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      for (const fullPage of [false, true])
        await page.screenshot({
          path: `docs/phase6c/captures/${label}-chapter-${chapter + 1}-${width}${fullPage ? '' : '-viewport'}.png`,
          fullPage,
        });
      rows.push({
        label,
        width,
        chapter: chapter + 1,
        overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      });
      if (label === 'after') {
        await audit(page, width, chapter, 'chapter');
        await page
          .locator('.presentation-chapter-content .source-button')
          .filter({ visible: true })
          .first()
          .click();
        await page.screenshot({
          path: `docs/phase6c/captures/after-evidence-${chapter + 1}-${width}.png`,
        });
        await audit(page, width, chapter, 'source inspector');
        await page.keyboard.press('Escape');
      }
    }
    if (label === 'after' && [1440, 390].includes(width)) {
      await page
        .getByRole('combobox', { name: 'Presentation project', exact: true })
        .selectOption('demo');
      const compact = page.getByRole('combobox', { name: 'Jump to chapter', exact: true });
      if (await compact.isVisible()) await compact.selectOption('5');
      else await page.locator('.presentation-chapters button').nth(5).click();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: `docs/phase6c/captures/after-synthetic-boundaries-${width}.png`,
        fullPage: true,
      });
      await audit(page, width, 5, 'synthetic boundaries');
      await page
        .locator('.presentation-gaps > li')
        .filter({ hasText: 'Conflicting availability statements' })
        .getByRole('button')
        .click();
      await page.screenshot({
        path: `docs/phase6c/captures/after-synthetic-conflict-${width}.png`,
      });
      await audit(page, width, 5, 'synthetic conflict source');
    }
    await context.close();
  }
  if (rows.length)
    fs.writeFileSync(`work/phase6c/${label}-captures.json`, JSON.stringify(rows, null, 2));
  if (scans.length) {
    fs.writeFileSync(
      `work/phase6c/production-accessibility${syntheticOnly ? '-synthetic' : ''}.json`,
      JSON.stringify(scans, null, 2),
    );
    if (scans.some((r) => r.violations.length || r.incomplete.length)) process.exitCode = 1;
  }
  console.log(JSON.stringify(rows));
} finally {
  await browser.close();
}
