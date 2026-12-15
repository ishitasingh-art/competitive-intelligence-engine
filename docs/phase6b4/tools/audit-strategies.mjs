/* global process, console, URL, document, innerWidth */
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const scans = [];
const label = process.env.REVIEW_LABEL || 'after';
const url = process.env.REVIEW_URL || 'http://127.0.0.1:3011/competitive-intelligence-engine/';
try {
  for (const width of [1440, 768, 390, 320])
    for (const project of ['research', 'demo']) {
      const context = await browser.newContext({
        viewport: { width, height: 1000 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      const errors = [];
      const external = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('request', (request) => {
        if (!['localhost', '127.0.0.1'].includes(new URL(request.url()).hostname))
          external.push(request.url());
      });
      for (const route of ['opportunities', 'recommendations']) {
        await page.goto(url + '#/' + route);
        await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
        await page.getByRole('combobox', { name: 'Select project' }).selectOption(project);
        await page.locator('.source-context summary').click();
        if (route === 'recommendations') await page.locator('.action-validation summary').click();
        if (project === 'research')
          await page.getByText('Read the original research limitations', { exact: true }).click();
        for (const state of ['expanded strategy', 'reading strategy', 'reading source inspector']) {
          if (state === 'reading strategy')
            await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
          if (state === 'reading source inspector')
            await page
              .getByRole('button', { name: 'Inspect this strategy’s evidence', exact: true })
              .click();
          const result = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
            .analyze();
          scans.push({
            width,
            project,
            route,
            state,
            overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
            violations: result.violations.map((v) => ({
              id: v.id,
              nodes: v.nodes.map((n) => n.target),
            })),
            incomplete: result.incomplete.map((v) => ({
              id: v.id,
              nodes: v.nodes.map((n) => ({
                target: n.target,
                summary: n.failureSummary,
                reasons: n.any.map((check) => check.data?.messageKey || check.message),
              })),
            })),
            errors: [...errors],
            externalRequests: [...external],
          });
          if (
            state === 'reading source inspector' &&
            project === 'research' &&
            [1440, 390].includes(width)
          )
            await page.screenshot({
              path: `docs/phase6b4/captures/${label}-source-${route}-${width}.png`,
            });
        }
      }
      console.log(`${scans.length} expanded/reading/source states audited`);
      await context.close();
    }
  fs.mkdirSync('work/phase6b4', { recursive: true });
  fs.writeFileSync(
    `work/phase6b4/${label}-accessibility.json`,
    JSON.stringify(
      {
        notice:
          'Configured automated checks and scripted layout observations; not human usability or full accessibility certification.',
        scans,
      },
      null,
      2,
    ),
  );
  if (
    scans.some(
      (s) => s.violations.length || s.overflow > 0 || s.errors.length || s.externalRequests.length,
    )
  )
    process.exitCode = 1;
} finally {
  await browser.close();
}
