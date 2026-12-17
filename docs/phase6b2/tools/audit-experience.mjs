/* global process, console, document, innerWidth, URL */
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const result = [];
const url = process.env.REVIEW_URL || 'http://127.0.0.1:3007/competitive-intelligence-engine/';
try {
  for (const width of [1440, 768, 390, 320]) {
    for (const project of ['research', 'demo']) {
      const context = await browser.newContext({
        viewport: { width, height: 1000 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      const errors = [];
      const external = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('request', (r) => {
        if (!['localhost', '127.0.0.1'].includes(new URL(r.url()).hostname)) external.push(r.url());
      });
      async function inspect(state) {
        const audit = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
          .analyze();
        result.push({
          width,
          project,
          state,
          overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
          violations: audit.violations.map((v) => ({
            id: v.id,
            nodes: v.nodes.map((n) => n.target),
          })),
          incomplete: audit.incomplete.map((v) => ({
            id: v.id,
            nodes: v.nodes.map((n) => n.target),
          })),
          errors: [...errors],
          externalRequests: [...external],
        });
      }
      await page.goto(url + '#/positioning');
      await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
      await page.getByRole('combobox', { name: 'Select project' }).selectOption(project);
      await page.locator('.landscape-company-list button').nth(1).click();
      await page.locator('.dna-limitations summary').click();
      await inspect('selected DNA and expanded limitations');
      await page.locator('.dna-evidence .source-button').click();
      await inspect('selected company source inspector');
      if (width === 1440 || width === 390)
        await page.screenshot({
          path: `docs/phase6b2/captures/after-${project}-source-${width}.png`,
        });
      await page.keyboard.press('Escape');
      await page.goto(url + '#/benchmarking');
      await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
      await page.getByRole('combobox', { name: 'Select project' }).selectOption(project);
      await page.locator('.gap-record details summary').first().click();
      await page.locator('.gap-trust summary').click();
      await inspect('gaps with expanded context and state definitions');
      await context.close();
    }
  }
  fs.mkdirSync('work/phase6b2', { recursive: true });
  fs.writeFileSync(
    'work/phase6b2/accessibility.json',
    JSON.stringify(
      {
        notice:
          'Configured axe rules and scripted layout checks only; not human usability or accessibility certification.',
        scans: result,
      },
      null,
      2,
    ),
  );
  console.log(
    JSON.stringify(
      result.map(
        ({
          width,
          project,
          state,
          overflow,
          violations,
          incomplete,
          errors,
          externalRequests,
        }) => ({
          width,
          project,
          state,
          overflow,
          violations,
          incomplete,
          errors,
          externalRequests,
        }),
      ),
      null,
      2,
    ),
  );
  if (
    result.some(
      (r) => r.violations.length || r.overflow > 0 || r.errors.length || r.externalRequests.length,
    )
  )
    process.exitCode = 1;
} finally {
  await browser.close();
}
