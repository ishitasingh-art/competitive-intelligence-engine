/* global process, console, document, window */
import { firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const accepted =
  process.env.ACCEPTED_URL || 'http://127.0.0.1:3017/competitive-intelligence-engine/';
const candidate =
  process.env.CANDIDATE_URL || 'http://127.0.0.1:3018/competitive-intelligence-engine/';
const rows = [];
let snapshot;
const tags = ['wcag2a', 'wcag2aa', 'wcag21aa'];
const read = (path) => {
  try {
    return fs.readFileSync(path, 'utf8').trim();
  } catch {
    return 'unavailable';
  }
};
const resourcesBefore = {
  memoryLimit: read('/sys/fs/cgroup/memory.max'),
  memoryEvents: read('/sys/fs/cgroup/memory.events'),
};
for (const kind of [
  'accepted',
  'candidate',
  'plain',
  'static',
  'static-filled',
  'root-clone',
  'direct-axe',
]) {
  const browser = await firefox.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 1000 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const r = { kind, browser: browser.version() };
  let crashed = false;
  page.on('crash', () => {
    crashed = true;
  });
  try {
    if (['accepted', 'candidate', 'root-clone', 'direct-axe'].includes(kind)) {
      await page.goto((kind === 'candidate' ? candidate : accepted) + '#/ai-workspace');
      await page.getByLabel('Product name', { exact: true }).waitFor();
      if (kind === 'accepted') snapshot = await page.content();
      if (kind === 'root-clone')
        await page.evaluate(() => {
          const root = document.getElementById('root');
          root.replaceWith(root.cloneNode(true));
        });
    } else if (kind === 'plain') {
      await page.setContent(
        '<html lang="en"><title>Control</title><main><label>Product name<input required maxlength="80"></label><label>Mode<select><option>Simulation</option><option disabled>Unavailable</option></select></label><label>Note<textarea></textarea></label></main></html>',
      );
      await page.getByLabel('Product name', { exact: true }).fill('Synthetic');
    } else {
      const html = snapshot
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace('<head>', `<head><base href="${accepted}">`);
      await page.setContent(html);
      if (kind === 'static-filled')
        await page.getByLabel('Product name', { exact: true }).fill('Synthetic');
    }
    let a;
    if (kind === 'direct-axe') {
      await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
      a = await page.evaluate(
        async (t) => window.axe.run(document, { runOnly: { type: 'tag', values: t } }),
        tags,
      );
    } else a = await new AxeBuilder({ page }).withTags(tags).analyze();
    r.violations = a.violations.map((v) => v.id);
    r.incomplete = a.incomplete.map((v) => v.id);
  } catch (error) {
    r.error = String(error).split('\n')[0];
  }
  r.crashed = crashed;
  rows.push(r);
  await browser.close();
}
try {
  const b = await webkit.launch();
  rows.push({ kind: 'webkit-start', available: true, browser: b.version() });
  await b.close();
} catch (error) {
  rows.push({ kind: 'webkit-start', available: false, error: String(error) });
}
const result = {
  rules: tags,
  resourcesBefore,
  resourcesAfter: { memoryEvents: read('/sys/fs/cgroup/memory.events') },
  note: 'Diagnostic controls, not replacement acceptance tests. No rule/security suppression. Run sequentially; native process stderr retained separately.',
  rows,
};
fs.writeFileSync(
  'docs/phase7b/results/final-browser-controls.json',
  JSON.stringify(result, null, 2),
);
console.log(JSON.stringify(result, null, 2));
