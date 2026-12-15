/* global process, console, window, document, PerformanceObserver, performance, requestAnimationFrame */
import { chromium } from 'playwright';
import fs from 'node:fs';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const runs = [];
try {
  for (const route of ['overview', 'recommendations'])
    for (const [iteration, label] of [
      [1, 'before'],
      [1, 'after'],
      [2, 'after'],
      [2, 'before'],
      [3, 'before'],
      [3, 'after'],
    ]) {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        deviceScaleFactor: 1,
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      const session = await context.newCDPSession(page);
      await session.send('Network.enable');
      await session.send('Network.clearBrowserCache');
      await session.send('Network.setCacheDisabled', { cacheDisabled: true });
      await session.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 150,
        downloadThroughput: 200000,
        uploadThroughput: 93750,
        connectionType: 'cellular3g',
      });
      await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await session.send('Performance.enable');
      await page.addInitScript(() => {
        window.sourceReviewShifts = [];
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries())
            if (!entry.hadRecentInput)
              window.sourceReviewShifts.push({
                value: entry.value,
                sources: entry.sources.map((source) => ({
                  tag: source.node?.tagName,
                  className: source.node?.className,
                  id: source.node?.id,
                  previousRect: source.previousRect,
                  currentRect: source.currentRect,
                })),
              });
        }).observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto(
        `http://127.0.0.1:${label === 'before' ? 3008 : 3009}/competitive-intelligence-engine/#/${route}`,
        { waitUntil: 'networkidle' },
      );
      await page.locator('.research-meta').waitFor();
      await page.waitForTimeout(600);
      const shifts = await page.evaluate(() => window.sourceReviewShifts);
      const before = await session.send('Performance.getMetrics');
      const paintMs = await page.evaluate(async () => {
        const button = Array.from(document.querySelectorAll('button')).find(
          (element) => element.textContent?.trim() === 'Evidence library',
        );
        const start = performance.now();
        button.click();
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        if (!document.querySelector('dialog.evidence-dialog[open]'))
          throw Error('Source did not open');
        return performance.now() - start;
      });
      const after = await session.send('Performance.getMetrics');
      const metricDelta = {};
      for (const key of [
        'LayoutDuration',
        'RecalcStyleDuration',
        'ScriptDuration',
        'TaskDuration',
        'LayoutCount',
        'RecalcStyleCount',
      ]) {
        metricDelta[key] =
          (after.metrics.find((m) => m.name === key)?.value || 0) -
          (before.metrics.find((m) => m.name === key)?.value || 0);
      }
      runs.push({ route, iteration, label, paintMs, metricDelta, startupShifts: shifts });
      await context.close();
    }
  fs.mkdirSync('work/phase6b3', { recursive: true });
  fs.writeFileSync(
    'work/phase6b3/source-opening-profile.json',
    JSON.stringify(
      {
        notice:
          'Read-only follow-up to investigate source-opening/CLS observations; same cold profile, three runs/version. Duration metrics are CDP counters in seconds, not INP or field results.',
        runs,
      },
      null,
      2,
    ),
  );
  console.log(
    JSON.stringify(
      runs.map((r) => ({
        route: r.route,
        label: r.label,
        paintMs: r.paintMs,
        delta: r.metricDelta,
        cls: r.startupShifts.reduce((n, s) => n + s.value, 0),
      })),
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
