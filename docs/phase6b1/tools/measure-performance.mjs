/* global process, console, window, PerformanceObserver, performance, requestAnimationFrame, document */
import { chromium } from 'playwright';
import fs from 'node:fs';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const runs = [];
try {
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
    await page.addInitScript(() => {
      window.reviewMetrics = { lcp: 0, cls: 0, longTasks: [] };
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.reviewMetrics.lcp = entry.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries())
          if (!entry.hadRecentInput) window.reviewMetrics.cls += entry.value;
      }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.reviewMetrics.longTasks.push(entry.duration);
      }).observe({ type: 'longtask', buffered: true });
    });
    const url =
      label === 'before'
        ? process.env.BASELINE_URL || 'http://127.0.0.1:3004/competitive-intelligence-engine/'
        : process.env.AFTER_URL || 'http://127.0.0.1:3005/competitive-intelligence-engine/';
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.locator('.research-meta').waitFor();
    await page.waitForTimeout(600);
    const metrics = await page.evaluate(() => ({
      ...window.reviewMetrics,
      fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0,
    }));
    const sourcePaintMs = await page.evaluate(async () => {
      const trigger = Array.from(document.querySelectorAll('button')).find(
        (button) => button.textContent?.trim() === 'Evidence library',
      );
      const start = performance.now();
      trigger.click();
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      if (!document.querySelector('dialog.evidence-dialog[open]'))
        throw Error('Evidence did not open before paint observation');
      return performance.now() - start;
    });
    runs.push({ iteration, label, ...metrics, sourcePaintMs });
    await context.close();
  }
  fs.mkdirSync('work/phase6b1', { recursive: true });
  fs.writeFileSync(
    'work/phase6b1/performance-runs.json',
    JSON.stringify(
      {
        profile: {
          viewport: '1440x1000',
          cpuThrottle: 4,
          latencyMs: 150,
          downloadBytesPerSecond: 200000,
          uploadBytesPerSecond: 93750,
          compression: 'gzip level 9, identical local Python servers',
          cache: 'fresh contexts, HTTP cache disabled',
          runs: 3,
          reducedMotion: true,
        },
        runs,
      },
      null,
      2,
    ),
  );
  console.log(JSON.stringify(runs, null, 2));
} finally {
  await browser.close();
}
