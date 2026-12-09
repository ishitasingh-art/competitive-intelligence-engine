import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { blankDraft, exportDraft, DRAFT_STORAGE_KEY } from '../../src/lib/ai/draft';
import { liveRequest, liveResult } from '../helpers/live-fixture';
const base = '/competitive-intelligence-engine/';
const modules = [
  ['overview', 'Market Overview'],
  ['benchmarking', 'Competitor Benchmarking'],
  ['positioning', 'Positioning & Messaging'],
  ['opportunities', 'Opportunity Intelligence'],
  ['battlecards', 'Sales Battlecards'],
  ['recommendations', 'GTM Recommendations'],
];
function track(page: Page) {
  const bad: string[] = [];
  page.on('request', (r) => {
    if (/^(blob:|data:)/.test(r.url())) return;
    const u = new URL(r.url());
    if (
      !['127.0.0.1', 'localhost'].includes(u.hostname) ||
      /\/api\//.test(u.pathname) ||
      !u.pathname.startsWith(base)
    )
      bad.push(r.url());
  });
  page.on('pageerror', (e) => bad.push(e.message));
  page.on('response', (r) => {
    if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`);
  });
  return bad;
}
async function importedProject(page: Page) {
  await page.goto(`${base}#/ai-workspace`);
  await page.getByText('Local draft saving and complete backup', { exact: true }).click();
  const r = liveRequest();
  await page.getByLabel('Import complete draft JSON', { exact: true }).setInputFiles({
    name: 'synthetic-draft.json',
    mimeType: 'application/json',
    buffer: Buffer.from(
      exportDraft({ ...blankDraft(), project: r.project, evidence: r.evidence, step: 1 }),
    ),
  });
  await expect(page.getByRole('button', { name: 'Review EV-001', exact: true })).toBeVisible();
}
test('prefixed assets, all direct module links and refresh work without a backend', async ({
  page,
}) => {
  test.setTimeout(90000);
  const bad = track(page);
  for (const [route, title] of modules) {
    await page.goto(`${base}#/${route}`);
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
    await expect(page.getByText('Synthetic demonstration', { exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
  const paths = await page
    .locator('script[src],link[href]')
    .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('src') ?? n.getAttribute('href')));
  expect(paths.every((p) => p?.startsWith(base))).toBe(true);
  expect(bad).toEqual([]);
});
test('curated project switching, evidence and Markdown export work under the project path', async ({
  page,
}) => {
  test.setTimeout(90000);
  const bad = track(page);
  await page.goto(`${base}#/overview`);
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
  await expect(page.getByRole('heading', { name: 'Shopify Plus', exact: true })).toBeVisible();
  for (const [route, title] of modules) {
    await page.evaluate((hash) => {
      window.location.hash = hash;
    }, `#/${route}`);
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
    await expect(
      page.getByText('Public-source research · Independent portfolio case study', { exact: true }),
    ).toBeVisible();
  }
  await page.getByRole('button', { name: 'Evidence library', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('SF-01');
  await page.keyboard.press('Escape');
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export case study', exact: true }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toMatch(/\.md$/);
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('demo');
  await expect(page.getByText('Synthetic demonstration', { exact: true })).toBeVisible();
  expect(bad).toEqual([]);
});
test('public simulation restores locally and exports Markdown, JSON and complete drafts', async ({
  page,
}) => {
  test.setTimeout(90000);
  const bad = track(page);
  await importedProject(page);
  await expect(
    page.getByRole('heading', { name: 'Free portfolio simulation', exact: true }),
  ).toBeVisible();
  await expect(
    page
      .getByRole('combobox', { name: 'Current analysis mode' })
      .locator('option[value="ai-generated"]'),
  ).toBeDisabled();
  await expect(
    page.getByRole('button', { name: 'Check backend & usage', exact: true }),
  ).toHaveCount(0);
  await page.getByRole('button', { name: 'Run simulated analysis', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
  for (const name of ['Export simulated Markdown', 'Export simulated JSON']) {
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name, exact: true }).click();
    expect((await pending).suggestedFilename()).toMatch(
      /marketlens-simulated-analysis\.(md|json)$/,
    );
  }
  await page.getByText('Local draft saving and complete backup', { exact: true }).click();
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export complete draft JSON', exact: true }).click();
  expect((await pending).suggestedFilename()).toBe('marketlens-complete-draft.json');
  await page.getByRole('button', { name: 'Inspect EV-001', exact: true }).first().click();
  await expect(page.getByRole('dialog')).toContainText('Not human-reviewed');
  expect(bad).toEqual([]);
});
test('an imported or restored live-mode draft cannot enable AI or keep its model output', async ({
  page,
}) => {
  const bad = track(page);
  const r = liveRequest();
  const imported = {
    ...blankDraft(),
    project: r.project,
    evidence: r.evidence,
    result: await liveResult(),
    mode: 'ai-generated' as const,
    step: 2,
  };
  await page.addInitScript(({ key, raw }) => localStorage.setItem(key, raw), {
    key: DRAFT_STORAGE_KEY,
    raw: exportDraft(imported),
  });
  await page.goto(`${base}#/ai-workspace`);
  await expect(page.getByRole('combobox', { name: 'Current analysis mode' })).toHaveValue(
    'simulated',
  );
  await expect(
    page.getByRole('heading', { name: 'No simulation result yet', exact: true }),
  ).toBeVisible();
  await page.getByText('Local draft saving and complete backup', { exact: true }).click();
  await page.getByLabel('Import complete draft JSON', { exact: true }).setInputFiles({
    name: 'legacy-ai.json',
    mimeType: 'application/json',
    buffer: Buffer.from(exportDraft(imported)),
  });
  await expect(page.getByText(/Imported AI output was cleared/)).toBeVisible();
  expect(
    JSON.parse((await page.evaluate((key) => localStorage.getItem(key), DRAFT_STORAGE_KEY))!)
      .result,
  ).toBeNull();
  await page.getByRole('button', { name: 'Run simulated analysis', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
  expect(bad).toEqual([]);
});
test('public workspace and source dialog pass accessibility and responsive checks', async ({
  page,
}) => {
  test.setTimeout(120000);
  const bad = track(page);
  await importedProject(page);
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
  await page.getByRole('button', { name: 'Run simulated analysis', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
  let a = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(a.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual([]);
  await page.getByRole('button', { name: 'Inspect EV-001', exact: true }).first().click();
  a = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(a.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual([]);
  expect(bad).toEqual([]);
});
