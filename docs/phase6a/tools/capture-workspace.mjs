/* global process, console */
import { chromium } from 'playwright';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: 'reduce',
});
const p = await context.newPage();
await p.goto('http://127.0.0.1:3001/competitive-intelligence-engine/#/ai-workspace');
await p.getByLabel('Product name', { exact: true }).fill('AsterDesk');
await p.getByLabel('Product website', { exact: true }).fill('https://example.com/aster');
await p
  .getByLabel(/^Product description/)
  .fill('SYNTHETIC audit project: a fictional operations tool.');
await p.getByRole('button', { name: 'Add competitor', exact: true }).click();
await p.getByLabel('Competitor 1 name', { exact: true }).fill('RivalWorks');
await p.getByLabel('Competitor 1 website', { exact: true }).fill('https://example.com/rival');
await p.getByLabel('Target customer', { exact: true }).fill('Fictional operations teams');
await p
  .getByLabel('Research objective', { exact: true })
  .fill('SYNTHETIC audit: inspect the evidence-to-simulation workflow.');
await p.getByRole('button', { name: 'Create research project', exact: true }).click();
await p.getByRole('heading', { name: 'Add source evidence', exact: true }).waitFor();
await p.screenshot({
  path: 'docs/phase6a/baseline/workspace-evidence-desktop.png',
  fullPage: true,
});
await p.getByLabel('Source title', { exact: true }).fill('SYNTHETIC product note');
await p.getByLabel(/^Exact source URL/).fill('https://example.com/aster/source');
await p
  .getByLabel(/^Supporting excerpt/)
  .fill(
    'SYNTHETIC TEST: AsterDesk describes organization workspaces and role settings. This is invented demonstration content.',
  );
await p.getByRole('button', { name: 'Add evidence record', exact: true }).click();
await p.getByRole('button', { name: 'Run simulated analysis', exact: true }).click();
await p
  .getByText('Simulated analysis complete. No AI model ran and no facts were verified.', {
    exact: true,
  })
  .waitFor();
await p.screenshot({ path: 'docs/phase6a/baseline/workspace-results-desktop.png', fullPage: true });
await context.close();
await browser.close();
console.log('Captured isolated synthetic evidence/results states; no live model.');
