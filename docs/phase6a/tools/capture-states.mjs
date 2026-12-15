/* global process, console, document, innerWidth */
import { chromium } from 'playwright';
import fs from 'node:fs';
fs.mkdirSync('work/phase6a', { recursive: true });
const b = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const results = [];
for (const width of [320, 390, 768, 1440]) {
  const c = await b.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  const p = await c.newPage();
  await p.goto('http://127.0.0.1:3001/competitive-intelligence-engine/');
  await p.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
  await p.getByRole('combobox', { name: 'Select project' }).selectOption('research');
  results.push({
    width,
    firstInsightTop: await p
      .getByText('Procurement features are a shared competitive territory', { exact: true })
      .evaluate((e) => e.getBoundingClientRect().top),
    overflow: await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  });
  if (width === 390) {
    await p.getByRole('button', { name: 'Open navigation' }).click();
    await p.screenshot({ path: 'docs/phase6a/baseline/navigation-mobile.png', fullPage: true });
    await p.keyboard.press('Escape');
    await p.getByRole('button', { name: 'Evidence library', exact: true }).click();
    await p.getByRole('textbox', { name: 'Search researched evidence' }).fill('no-such-source-999');
    await p.screenshot({ path: 'docs/phase6a/baseline/evidence-empty-mobile.png', fullPage: true });
  }
  await c.close();
}
for (const fail of [false, true]) {
  const c = await b.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
  });
  const p = await c.newPage();
  let release;
  const gate = new Promise((r) => (release = r));
  await p.route('**/assets/demo-*.js', async (r) => {
    if (fail) await r.abort();
    else {
      await gate;
      await r.continue();
    }
  });
  await p.goto('http://127.0.0.1:3001/competitive-intelligence-engine/', {
    waitUntil: 'domcontentloaded',
  });
  if (!fail) {
    await p.getByRole('heading', { name: 'Preparing your demo workspace…' }).waitFor();
    await p.screenshot({ path: 'docs/phase6a/baseline/loading-desktop.png', fullPage: true });
    release();
  } else {
    await p.getByRole('button', { name: 'Retry loading' }).waitFor();
    await p.screenshot({ path: 'docs/phase6a/baseline/loading-error-desktop.png', fullPage: true });
  }
  await c.close();
}
fs.writeFileSync('work/phase6a/additional-baseline.json', JSON.stringify(results, null, 2));
await b.close();
console.log(results);
