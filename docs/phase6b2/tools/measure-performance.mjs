/* global process, console, window, PerformanceObserver, performance, requestAnimationFrame, document, innerWidth */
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
        ? process.env.BASELINE_URL || 'http://127.0.0.1:3006/competitive-intelligence-engine/'
        : process.env.AFTER_URL || 'http://127.0.0.1:3007/competitive-intelligence-engine/';
    await page.goto(url + (process.env.REVIEW_ROUTE ? '#/' + process.env.REVIEW_ROUTE : ''), {
      waitUntil: 'networkidle',
    });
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
    await page.keyboard.press('Escape');
    let companySelectionPaintMs = null;
    let selectionLayout = null;
    if (process.env.REVIEW_ROUTE === 'positioning' && label === 'after') {
      const beforeBox = await page.locator('.messaging-dna').boundingBox();
      companySelectionPaintMs = await page.evaluate(async () => {
        const button = document.querySelector('.landscape-company-list button:nth-child(2)');
        const start = performance.now();
        button.click();
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        if (document.querySelector('#dna-company').textContent !== 'Cartwise')
          throw Error('Selection did not update before paint observation');
        return performance.now() - start;
      });
      const afterBox = await page.locator('.messaging-dna').boundingBox();
      selectionLayout = {
        before: beforeBox,
        after: afterBox,
        documentOverflow: await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
      };
    }
    runs.push({
      iteration,
      label,
      ...metrics,
      sourcePaintMs,
      companySelectionPaintMs,
      selectionLayout,
    });
    await context.close();
  }
  fs.mkdirSync('work/phase6b2', { recursive: true });
  fs.writeFileSync(
    `work/phase6b2/performance-${process.env.REVIEW_ROUTE || 'overview'}.json`,
    JSON.stringify(
      {
        profile: {
          route: process.env.REVIEW_ROUTE || 'overview',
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
