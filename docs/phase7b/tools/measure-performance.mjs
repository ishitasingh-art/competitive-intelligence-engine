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
      viewport: { width: Number(process.env.MEASURE_WIDTH || 1440), height: 1000 },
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
        ? process.env.BASELINE_URL || 'http://127.0.0.1:3017/competitive-intelligence-engine/'
        : process.env.AFTER_URL || 'http://127.0.0.1:3018/competitive-intelligence-engine/';
    await page.goto(url + (process.env.REVIEW_ROUTE ? '#/' + process.env.REVIEW_ROUTE : ''), {
      waitUntil: 'networkidle',
    });
    if (process.env.REVIEW_ROUTE === 'ai-workspace')
      await page.getByLabel('Product name', { exact: true }).waitFor();
    else await page.locator('.research-meta').waitFor();
    await page.waitForTimeout(600);
    const metrics = await page.evaluate(() => ({
      ...window.reviewMetrics,
      fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0,
    }));
    const sourcePaintMs =
      process.env.REVIEW_ROUTE === 'ai-workspace'
        ? null
        : await page.evaluate(async () => {
            const trigger = Array.from(document.querySelectorAll('button')).find(
              (button) => button.textContent?.trim() === 'Evidence library',
            );
            const start = performance.now();
            trigger.click();
            await new Promise((resolve) =>
              requestAnimationFrame(() => requestAnimationFrame(resolve)),
            );
            if (!document.querySelector('dialog.evidence-dialog[open]'))
              throw Error('Evidence did not open before paint observation');
            return performance.now() - start;
          });
    await page.keyboard.press('Escape');
    let interaction = null;
    if (
      ['opportunities', 'recommendations'].includes(process.env.REVIEW_ROUTE) &&
      Number(process.env.MEASURE_WIDTH || 1440) >= 700
    ) {
      const before = await page.locator('.strategic-story').boundingBox();
      const selectionPaintMs = await page.evaluate(async () => {
        const button = document.querySelectorAll('.story-buttons button')[1];
        const expected = button.querySelector('span').textContent;
        const start = performance.now();
        button.click();
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        if (document.querySelector('#strategy-story-title').textContent !== expected)
          throw Error('Story selection not committed');
        return performance.now() - start;
      });
      const after = await page.locator('.strategic-story').boundingBox();
      const readingEntryPaintMs = await page.evaluate(async () => {
        const start = performance.now();
        document.querySelector('.reading-toolbar button').click();
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        if (document.querySelector('.reading-frame').dataset.reading !== 'true')
          throw Error('Reading did not enter');
        return performance.now() - start;
      });
      const readingExitPaintMs = await page.evaluate(async () => {
        const start = performance.now();
        document.querySelector('.reading-toolbar button').click();
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        if (document.querySelector('.reading-frame').dataset.reading !== 'false')
          throw Error('Reading did not exit');
        return performance.now() - start;
      });
      interaction = {
        selectionPaintMs,
        readingEntryPaintMs,
        readingExitPaintMs,
        before,
        after,
        documentOverflow: await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
      };
    }
    let competitorSelectionPaintMs = null;
    if (process.env.REVIEW_ROUTE === 'positioning')
      competitorSelectionPaintMs = await page.evaluate(async () => {
        const start = performance.now();
        const company = document.querySelectorAll('.landscape-company-list button')[1];
        const expected = company.getAttribute('aria-label');
        company.click();
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        if (document.querySelector('#dna-company').textContent !== expected)
          throw Error('Company selection not committed');
        return performance.now() - start;
      });
    let presentation = null;
    if (!process.env.REVIEW_ROUTE || process.env.REVIEW_ROUTE === 'overview') {
      await page.evaluate(() => {
        window.presentationStart = performance.now();
        document.querySelector('.presentation-entry').click();
      });
      await page.locator('#presentation-chapter-title').waitFor();
      const entryMs = await page.evaluate(async () => {
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        return performance.now() - window.presentationStart;
      });
      const chapterMs = await page.evaluate(async () => {
        const start = performance.now();
        document.querySelectorAll('.presentation-chapters button')[1].click();
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        if (
          document.querySelector('#presentation-chapter-title').textContent !==
          'Competitive Landscape'
        )
          throw Error('Chapter did not commit');
        return performance.now() - start;
      });
      const exitMs = await page.evaluate(async () => {
        const start = performance.now();
        document.querySelector('.presentation-exit').click();
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        if (document.querySelector('.presentation-root')) throw Error('Presentation did not exit');
        return performance.now() - start;
      });
      presentation = { entryMs, chapterMs, exitMs };
    }
    let strategicNavigationMs = null;
    if (!process.env.REVIEW_ROUTE || process.env.REVIEW_ROUTE === 'overview') {
      await page.evaluate(() => {
        window.navigationStart = performance.now();
        document.querySelector('a[href="#/opportunities"]').click();
      });
      await page.locator('#strategy-story-title').waitFor();
      strategicNavigationMs = await page.evaluate(async () => {
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        return performance.now() - window.navigationStart;
      });
    }
    runs.push({
      iteration,
      label,
      ...metrics,
      sourcePaintMs,
      interaction,
      strategicNavigationMs,
      competitorSelectionPaintMs,
      presentation,
    });
    await context.close();
  }
  fs.mkdirSync('work/phase7b', { recursive: true });
  fs.writeFileSync(
    `work/phase7b/performance-${process.env.REVIEW_ROUTE || 'overview'}-${process.env.MEASURE_WIDTH || '1440'}.json`,
    JSON.stringify(
      {
        profile: {
          route: process.env.REVIEW_ROUTE || 'overview',
          viewport: `${process.env.MEASURE_WIDTH || '1440'}x1000`,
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
