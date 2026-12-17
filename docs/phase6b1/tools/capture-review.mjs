/* global process, console, document, innerWidth */
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const b = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const result = [];
for (const width of [1440, 390, 320, 768]) {
  const c = await b.newContext({
    viewport: { width, height: width === 1440 ? 1000 : 844 },
    reducedMotion: 'reduce',
  });
  const p = await c.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('http://127.0.0.1:3005/competitive-intelligence-engine/');
  await p.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
  await p.getByRole('combobox', { name: 'Select project' }).selectOption('research');
  const mainAxe = await new AxeBuilder({ page: p })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  const metrics = await p.locator('.briefing-headline').evaluate((e) => ({
    top: e.getBoundingClientRect().top,
    bottom: e.getBoundingClientRect().bottom,
    overflow: document.documentElement.scrollWidth - innerWidth,
  }));
  if ([1440, 390].includes(width)) {
    await p.screenshot({ path: `docs/phase6b1/captures/briefing-viewport-${width}.png` });
    await p.screenshot({ path: `docs/phase6b1/captures/briefing-${width}.png`, fullPage: true });
  }
  await p.locator('.briefing-proof .source-button').click();
  await p.getByRole('dialog', { name: 'Evidence library' }).waitFor();
  const sourceAxe = await new AxeBuilder({ page: p })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  if ([1440, 390].includes(width)) {
    await p.screenshot({ path: `docs/phase6b1/captures/evidence-viewport-${width}.png` });
    await p.screenshot({ path: `docs/phase6b1/captures/evidence-${width}.png`, fullPage: true });
  }
  result.push({
    width,
    ...metrics,
    errors,
    pageIncomplete: mainAxe.incomplete.map((v) => v.id),
    sourceIncomplete: sourceAxe.incomplete.map((v) => v.id),
    pageViolations: mainAxe.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
    })),
    sourceViolations: sourceAxe.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
    })),
    modal: await p.locator('dialog.evidence-explorer').evaluate((e) => e.matches(':modal')),
    sourceOverflow: await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  });
  await c.close();
}
await b.close();
fs.writeFileSync('work/phase6b1/inspection.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
