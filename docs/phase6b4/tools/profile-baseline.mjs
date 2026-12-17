/* global process, console, window, document, PerformanceObserver, performance */
import { chromium } from 'playwright';
import fs from 'node:fs';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const runs = [];
try {
  for (const route of ['overview', 'recommendations'])
    for (let iteration = 1; iteration <= 3; iteration++) {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.clearBrowserCache');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 150,
        downloadThroughput: 200000,
        uploadThroughput: 93750,
        connectionType: 'cellular3g',
      });
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await page.addInitScript(() => {
        window.auditMetrics = { lcp: 0, cls: 0, shifts: [] };
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) window.auditMetrics.lcp = e.startTime;
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((list) => {
          for (const e of list.getEntries())
            if (!e.hadRecentInput) {
              window.auditMetrics.cls += e.value;
              window.auditMetrics.shifts.push({
                value: e.value,
                sources: e.sources.map((s) => ({
                  tag: s.node?.tagName,
                  className: s.node?.className,
                  previousRect: s.previousRect,
                  currentRect: s.currentRect,
                })),
              });
            }
        }).observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto('http://127.0.0.1:3010/competitive-intelligence-engine/#/' + route, {
        waitUntil: 'networkidle',
      });
      await page.locator('.research-meta').waitFor();
      await page.waitForTimeout(600);
      runs.push({
        route,
        iteration,
        ...(await page.evaluate(() => ({
          ...window.auditMetrics,
          fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
          hiddenWorkspaceNodes:
            document.querySelector('.ai-workspace[hidden]')?.querySelectorAll('*').length || 0,
        }))),
      });
      await context.close();
    }
  fs.writeFileSync(
    'work/phase6b4/baseline-profile.json',
    JSON.stringify(
      {
        baseline: '4808fe8',
        profile:
          '1440x1000, 4x CPU, 150ms latency, 200000B/s download, 93750B/s upload, cold contexts, cache disabled, reduced motion',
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
        fcp: r.fcp,
        lcp: r.lcp,
        cls: r.cls,
        hiddenWorkspaceNodes: r.hiddenWorkspaceNodes,
      })),
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
