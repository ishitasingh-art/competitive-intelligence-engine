/* global console */
import { firefox } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const rows = [];
for (const label of ['before', 'after']) {
  const browser = await firefox.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 1000 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  let crashed = false;
  page.on('crash', () => {
    crashed = true;
  });
  const row = { label, engine: await browser.version(), route: 'ai-workspace' };
  try {
    await page.goto(
      `http://127.0.0.1:${label === 'before' ? 3014 : 3016}/competitive-intelligence-engine/#/ai-workspace`,
    );
    await page
      .getByLabel('Product name', { exact: true })
      .fill('Clearly synthetic Firefox scan probe');
    row.interactionBeforeScan = await page.getByLabel('Product name', { exact: true }).inputValue();
    await page.screenshot({ path: `docs/phase7/captures/${label}-firefox-workspace-390.png` });
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    row.violations = result.violations.map((v) => v.id);
  } catch (error) {
    row.error = String(error).split('\n')[0];
  }
  row.pageCrashed = crashed;
  rows.push(row);
  await context.close().catch(() => {});
  await browser.close().catch(() => {});
}
fs.writeFileSync(
  'docs/phase7/results/firefox-axe-probe.json',
  JSON.stringify(rows, null, 2) + '\n',
);
console.log(JSON.stringify(rows, null, 2));
