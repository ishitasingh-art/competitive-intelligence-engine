/* global process, console, document, location, innerWidth, URL */
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
fs.mkdirSync('work/phase6a', { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const out = 'docs/phase6a/baseline';
const results = [];
for (const mobile of [false, true]) {
  const context = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const errors = [];
  const external = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    if (!['127.0.0.1', 'localhost'].includes(new URL(r.url()).hostname)) external.push(r.url());
  });
  await page.goto('http://127.0.0.1:3001/competitive-intelligence-engine/');
  await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
  for (const route of [
    'overview',
    'benchmarking',
    'positioning',
    'opportunities',
    'battlecards',
    'recommendations',
    'ai-workspace',
  ]) {
    await page.evaluate((r) => (location.hash = '/' + r), route);
    await page.waitForTimeout(160);
    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    const dimensions = await page.evaluate(() => ({
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      fullHeight: document.documentElement.scrollHeight,
      h1: document.querySelector('h1')?.textContent,
      wordCount: document.querySelector('main')?.innerText.split(/\s+/).length,
    }));
    const file = `${route}-${mobile ? 'mobile' : 'desktop'}.png`;
    await page.screenshot({ path: out + '/' + file, fullPage: true });
    results.push({
      route,
      mobile,
      file,
      ...dimensions,
      violations: axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
      })),
      incompleteChecks: axe.incomplete.length,
    });
  }
  await page.evaluate(() => (location.hash = '/benchmarking'));
  await page.getByRole('button', { name: 'SF-02', exact: true }).first().click();
  await page.getByRole('dialog').waitFor();
  await page.screenshot({
    path: `${out}/evidence-${mobile ? 'mobile' : 'desktop'}.png`,
    fullPage: true,
  });
  const focused = await page.evaluate(() => ({
    tag: document.activeElement?.tagName,
    label: document.activeElement?.getAttribute('aria-label'),
  }));
  await page.keyboard.press('Escape');
  const afterClose = await page.evaluate(() => ({
    tag: document.activeElement?.tagName,
    text: document.activeElement?.textContent,
  }));
  results.push({
    state: 'evidence-modal',
    mobile,
    focusOnOpen: focused,
    focusAfterClose: afterClose,
  });
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('empty');
  await page.screenshot({
    path: `${out}/empty-${mobile ? 'mobile' : 'desktop'}.png`,
    fullPage: true,
  });
  if (!mobile) {
    await page.getByRole('combobox', { name: 'Select project' }).selectOption('demo');
    await page.evaluate(() => (location.hash = '/benchmarking'));
    await page.screenshot({ path: out + '/synthetic-conflict-desktop.png', fullPage: true });
  }
  results.push({ mobile, errors, externalRequests: external });
  await context.close();
}
await browser.close();
fs.writeFileSync('work/phase6a/baseline-results.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results));
