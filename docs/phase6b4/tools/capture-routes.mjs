/* global process, console, document, innerWidth, window */
import { chromium } from 'playwright';
import fs from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
const label = process.env.REVIEW_LABEL || 'after';
const url = process.env.REVIEW_URL || 'http://127.0.0.1:3011/competitive-intelligence-engine/';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const observations = [];
const accessibility = [];
async function audit(page, route, width, state) {
  if (label !== 'after' || process.env.REVIEW_AUDIT === '0') return;
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  accessibility.push({
    route,
    width,
    state,
    overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    violations: result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
    incomplete: result.incomplete.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
    })),
  });
}
try {
  for (const width of [1440, 768, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 1000 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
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
      if (route !== 'ai-workspace')
        await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
      if (route !== 'ai-workspace')
        await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
      if (route === 'ai-workspace')
        await page.getByLabel('Product name', { exact: true }).waitFor();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: `docs/phase6b4/captures/${label}-${route}-${width}-viewport.png`,
      });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: `docs/phase6b4/captures/${label}-${route}-${width}.png`,
        fullPage: true,
      });
      await audit(page, route, width, 'default');
      observations.push({
        route,
        width,
        overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
        headings: await page
          .locator('main h1,main h2')
          .evaluateAll((nodes) =>
            nodes.filter((n) => n.checkVisibility()).map((n) => n.textContent),
          ),
      });
    }
    await page.getByLabel('Product name', { exact: true }).fill('Fieldnote Test Product');
    await page.getByLabel('Product website', { exact: true }).fill('https://example.com/fieldnote');
    await page
      .getByLabel(/^Product description/)
      .fill('Clearly labelled synthetic context for UI review.');
    await page.getByRole('button', { name: 'Add competitor', exact: true }).click();
    await page.getByLabel('Competitor 1 name', { exact: true }).fill('Synthetic Rival');
    await page
      .getByLabel('Competitor 1 website', { exact: true })
      .fill('https://example.com/rival');
    await page
      .getByLabel('Target customer', { exact: true })
      .fill('Synthetic product marketing teams');
    await page
      .getByLabel('Research objective', { exact: true })
      .fill('Test the interface using clearly labelled synthetic evidence.');
    await page.getByRole('button', { name: 'Create research project', exact: true }).click();
    await page.getByLabel('Source title', { exact: true }).fill('Synthetic product note');
    await page.getByLabel(/^Exact source URL/).fill('https://example.com/fieldnote/source');
    await page
      .getByLabel(/^Supporting excerpt/)
      .fill(
        'Synthetic evidence: this fictional product describes role controls for organization workspaces.',
      );
    await page.getByRole('button', { name: 'Add evidence record', exact: true }).click();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: `docs/phase6b4/captures/${label}-ai-evidence-${width}.png`,
      fullPage: true,
    });
    await audit(page, 'ai-workspace', width, 'evidence');
    await page.getByRole('button', { name: 'Run simulated analysis', exact: true }).click();
    await page.getByRole('heading', { name: 'Competitive observations', exact: true }).waitFor();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: `docs/phase6b4/captures/${label}-ai-results-${width}.png`,
      fullPage: true,
    });
    await audit(page, 'ai-workspace', width, 'results');
    await page.getByRole('button', { name: 'Inspect EV-001', exact: true }).first().click();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `docs/phase6b4/captures/${label}-ai-inspector-${width}.png` });
    await audit(page, 'ai-workspace', width, 'source inspector');
    await context.close();
  }
  fs.mkdirSync('work/phase6b4', { recursive: true });
  fs.writeFileSync(`work/phase6b4/${label}-captures.json`, JSON.stringify(observations, null, 2));
  if (accessibility.length)
    fs.writeFileSync(
      `work/phase6b4/${label}-routes-accessibility.json`,
      JSON.stringify(accessibility, null, 2),
    );
  if (accessibility.some((s) => s.violations.length || s.overflow > 0)) process.exitCode = 1;
  console.log(JSON.stringify(observations));
} finally {
  await browser.close();
}
