/* global process, console, document, performance, requestAnimationFrame, getComputedStyle */
import { chromium } from 'playwright';
import fs from 'node:fs';
import zlib from 'node:zlib';
const label = process.env.TRACE_LABEL || 'before';
const url = process.env.TRACE_URL || 'http://127.0.0.1:3017/competitive-intelligence-engine/';
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/usr/bin/chromium',
});
const rows = [];
for (const width of [390, 1440])
  for (let run = 1; run <= 3; run++) {
    const ctx = await browser.newContext({
      viewport: { width, height: 1000 },
      reducedMotion: 'reduce',
    });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Network.clearBrowserCache');
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 150,
      downloadThroughput: 200000,
      uploadThroughput: 93750,
    });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await cdp.send('Tracing.start', {
      categories: 'devtools.timeline,v8,blink.user_timing,disabled-by-default-v8.cpu_profiler',
      transferMode: 'ReturnAsStream',
    });
    const ready = async () =>
      page.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
      );
    const mark = async (name) => page.evaluate((n) => performance.mark(n), name);
    await page.goto(url);
    await page.locator('.research-meta').waitFor();
    await ready();
    await mark('initial-ready');
    const row = { label, width, run };
    await mark('evidence-start');
    await page.getByRole('button', { name: 'Evidence library', exact: true }).click();
    await ready();
    await mark('evidence-painted');
    await page.keyboard.press('Escape');
    await page
      .getByRole('dialog', { name: 'Evidence library', exact: true })
      .waitFor({ state: 'hidden' });
    await mark('presentation-start');
    await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
    await page.locator('#presentation-chapter-title').waitFor();
    await ready();
    await mark('presentation-painted');
    row.hiddenWorkspace = await page.locator('.app-shell').evaluate((e) => ({
      hidden: e.hidden,
      inert: e.inert,
      display: getComputedStyle(e).display,
      rects: e.getClientRects().length,
    }));
    await mark('chapter-start');
    const jump = page.getByRole('combobox', { name: 'Jump to chapter', exact: true });
    if (await jump.isVisible()) await jump.selectOption('4');
    else await page.locator('.presentation-chapters button').nth(4).click();
    await ready();
    await mark('chapter-painted');
    await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
    await page.locator('.presentation-root').waitFor({ state: 'detached' });
    await mark('route-start');
    await page.evaluate(() => document.querySelector('a[href="#/opportunities"]').click());
    await page.locator('#strategy-story-title').waitFor();
    await ready();
    await mark('route-painted');
    row.measures = await page.evaluate(() => {
      const result = {};
      for (const name of ['evidence', 'presentation', 'chapter', 'route'])
        result[name] =
          performance.getEntriesByName(name + '-painted')[0].startTime -
          performance.getEntriesByName(name + '-start')[0].startTime;
      return result;
    });
    const complete = new Promise((r) => cdp.once('Tracing.tracingComplete', r));
    await cdp.send('Tracing.end');
    const { stream } = await complete;
    let chunks = '';
    for (;;) {
      const c = await cdp.send('IO.read', { handle: stream });
      chunks += c.data;
      if (c.eof) break;
    }
    await cdp.send('IO.close', { handle: stream });
    const trace = JSON.parse(chunks);
    const events = trace.traceEvents;
    const marks = Object.fromEntries(
      events
        .filter(
          (e) =>
            e.cat?.includes('user_timing') &&
            [
              'evidence-start',
              'evidence-painted',
              'presentation-start',
              'presentation-painted',
              'chapter-start',
              'chapter-painted',
              'route-start',
              'route-painted',
              'initial-ready',
            ].includes(e.name),
        )
        .map((e) => [e.name, e.ts]),
    );
    row.traceBreakdown = {};
    for (const interval of ['initial', 'evidence', 'presentation', 'chapter', 'route']) {
      const start = interval === 'initial' ? 0 : marks[interval + '-start'];
      const end = marks[interval === 'initial' ? 'initial-ready' : interval + '-painted'];
      const selected = events.filter((e) => e.ph === 'X' && e.ts >= start && e.ts < end && e.dur);
      const totals = {};
      for (const e of selected)
        if (
          [
            'Layout',
            'UpdateLayoutTree',
            'FunctionCall',
            'EvaluateScript',
            'ParseHTML',
            'Paint',
            'RunTask',
            'CompileScript',
            'V8.CompileCode',
          ].includes(e.name)
        )
          totals[e.name] = (totals[e.name] || 0) + e.dur / 1000;
      row.traceBreakdown[interval] = totals;
    }
    row.topCpuSamples = [];
    const nodes = new Map();
    const counts = new Map();
    for (const e of events)
      if (e.name === 'ProfileChunk') {
        for (const n of e.args?.data?.cpuProfile?.nodes || []) nodes.set(n.id, n.callFrame);
        for (const id of e.args?.data?.cpuProfile?.samples || [])
          counts.set(id, (counts.get(id) || 0) + 1);
      }
    row.topCpuSamples = [...counts]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([id, count]) => ({ samples: count, frame: nodes.get(id) }));
    const name = `trace-${label}-${width}-${run}.json.gz`;
    fs.writeFileSync('docs/phase7b/results/' + name, zlib.gzipSync(chunks, { level: 9 }));
    row.traceFile = name;
    rows.push(row);
    fs.writeFileSync(
      `docs/phase7b/results/traces-${label}.json`,
      JSON.stringify(
        {
          conditions: {
            cpu: 4,
            latencyMs: 150,
            downloadBps: 200000,
            uploadBps: 93750,
            reducedMotion: true,
            cache: 'disabled, fresh context',
            browser: browser.version(),
            note: 'Tracing enabled in all samples; event totals may overlap and are diagnostic, not TBT/INP.',
          },
          rows,
        },
        null,
        2,
      ),
    );
    await ctx.close();
  }
await browser.close();
console.log(JSON.stringify(rows, null, 2));
