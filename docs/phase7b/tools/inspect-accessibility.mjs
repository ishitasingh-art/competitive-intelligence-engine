/* global process, document, getComputedStyle */
import { chromium } from 'playwright';
import fs from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/usr/bin/chromium',
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  reducedMotion: 'reduce',
});
const page = await context.newPage();
const rows = [];
for (const route of [
  'overview',
  'benchmarking',
  'positioning',
  'opportunities',
  'battlecards',
  'recommendations',
  'ai-workspace',
]) {
  await page.goto('http://127.0.0.1:3018/competitive-intelligence-engine/#/' + route);
  if (route === 'ai-workspace') await page.getByLabel('Product name', { exact: true }).waitFor();
  else {
    await page.locator('.research-meta').waitFor();
    await page
      .getByRole('combobox', { name: 'Select project', exact: true })
      .selectOption('research');
  }
  const controls = await page.locator('body').evaluate((root) =>
    [...root.querySelectorAll('button,a[href],input:not([type="hidden"]),select,textarea,summary')]
      .filter((e) => {
        const s = getComputedStyle(e);
        return (
          e.getClientRects().length &&
          s.visibility !== 'hidden' &&
          !e.closest('[inert]') &&
          !e.disabled
        );
      })
      .map((e) => {
        const r = e.getBoundingClientRect();
        return {
          tag: e.tagName,
          name: (e.getAttribute('aria-label') || e.textContent || e.getAttribute('name') || '')
            .trim()
            .slice(0, 100),
          width: r.width,
          height: r.height,
        };
      }),
  );
  const row = { route, controls, below44: controls.filter((c) => c.width < 44 || c.height < 44) };
  const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  row.axe = {
    violations: scan.violations.map((v) => v.id),
    incomplete: scan.incomplete.map((v) => v.id),
  };
  if (route === 'overview') {
    await page.getByRole('button', { name: 'Evidence library', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Evidence library', exact: true });
    await dialog.waitFor();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Accessibility.enable');
    const tree = await cdp.send('Accessibility.getFullAXTree');
    row.dialogAx = tree.nodes
      .filter((n) => n.role?.value === 'dialog')
      .map((n) => ({ role: n.role.value, name: n.name?.value, properties: n.properties }));
    const modalScan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    row.modalAxe = {
      violations: modalScan.violations.map((v) => v.id),
      incomplete: modalScan.incomplete.map((v) => v.id),
    };
    row.modal = await dialog.evaluate((e) => e.matches(':modal'));
    row.focus = await page.evaluate(() => document.activeElement.getAttribute('aria-label'));
    await page.keyboard.press('Escape');
    row.restoredFocus = await page
      .getByRole('button', { name: 'Evidence library', exact: true })
      .evaluate((e) => document.activeElement === e);
    await cdp.detach();
  }
  rows.push(row);
}
fs.writeFileSync(
  'docs/phase7b/results/accessibility-inspection.json',
  JSON.stringify(
    {
      method:
        'Chromium 390x844 reduced-motion DOM target measurements and browser AX semantics; not actual screen-reader speech or physical-device testing.',
      rows,
    },
    null,
    2,
  ),
);
await context.close();
await browser.close();
