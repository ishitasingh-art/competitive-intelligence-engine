/* global process, console, document, performance, requestAnimationFrame */
import { chromium } from 'playwright';
import fs from 'node:fs';
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const rows = [];
try {
  for (const width of [1440, 390])
    for (const label of ['before', 'after']) {
      const context = await browser.newContext({
        viewport: { width, height: 1000 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 150,
        downloadThroughput: 200000,
        uploadThroughput: 93750,
        connectionType: 'cellular3g',
      });
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      const port = label === 'before' ? 3012 : 3013;
      await page.goto(
        `http://127.0.0.1:${port}/competitive-intelligence-engine/#/recommendations`,
        { waitUntil: 'networkidle' },
      );
      await page.locator('.research-meta').waitFor();
      const resourcesBefore = await page.evaluate(() =>
        performance.getEntriesByType('resource').map((r) => r.name),
      );
      for (let iteration = 1; iteration <= 9; iteration++) {
        const ms = await page.evaluate(async () => {
          const start = performance.now();
          Array.from(document.querySelectorAll('.page-actions button'))
            .find((b) => b.textContent.trim() === 'Evidence library')
            .click();
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          if (!document.querySelector('dialog.evidence-dialog[open]'))
            throw Error('Source did not open');
          return performance.now() - start;
        });
        rows.push({ width, label, iteration, sourcePaintMs: ms });
        await page.keyboard.press('Escape');
      }
      const optionalLoaded = resourcesBefore.some((u) => u.includes('PresentationMode-'));
      if (optionalLoaded) throw Error('Presentation should not be loaded for this source probe');
      await context.close();
    }
  fs.writeFileSync(
    'work/phase6c/source-interaction-probe.json',
    JSON.stringify(
      {
        method:
          'GTM source dispatch to two animation frames; nine consecutive toggles per fresh build/viewport context. Same 4x CPU/network/reduced-motion settings as cold comparison. No presentation asset loaded. This probe is warm interaction behavior, not startup, INP or an independence test.',
        rows,
      },
      null,
      2,
    ),
  );
  console.log(JSON.stringify(rows));
} finally {
  await browser.close();
}
