import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const modules = [
  'overview',
  'benchmarking',
  'positioning',
  'opportunities',
  'battlecards',
  'recommendations',
];
async function selectResearch(page: import('@playwright/test').Page) {
  await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
  await expect(
    page.getByText('Public-source research · Independent portfolio case study', { exact: true }),
  ).toBeVisible();
}

test('researched project renders every module with no synthetic content or runtime source requests', async ({
  page,
}) => {
  const external: string[] = [];
  const errors: string[] = [];
  page.on('request', (r) => {
    if (!['localhost', '127.0.0.1'].includes(new URL(r.url()).hostname)) external.push(r.url());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await selectResearch(page);
  for (const route of modules) {
    await page.evaluate((route) => {
      window.location.hash = `/${route}`;
    }, route);
    await expect(
      page.getByRole('button', { name: 'Export case study', exact: true }),
    ).toBeEnabled();
    await expect(page.getByText('Synthetic demonstration', { exact: true })).not.toBeVisible();
    await expect(page.getByText(/Northstar|Cartwise|Meridian|Openlane/)).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

test('real evidence shows metadata, public links and explicit non-human verification', async ({
  page,
}) => {
  await page.goto('/#/benchmarking');
  await selectResearch(page);
  await page.getByRole('button', { name: 'SF-02', exact: true }).first().click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  await expect(dialog.getByRole('link')).toHaveAttribute(
    'href',
    'https://www.salesforce.com/commerce/b2b-ecommerce/pricing/',
  );
  await expect(
    dialog.getByText('Public source · Not human-verified', { exact: true }),
  ).toBeVisible();
  await expect(dialog.getByText(/Retrieval date: 9 Dec 2026/)).toBeVisible();
  await expect(
    dialog.getByText('source-reviewed · No human review', { exact: false }),
  ).toBeVisible();
  await expect(dialog.getByText(/The public page lists Growth/)).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Evidence library', exact: true }).click();
  await dialog.getByRole('textbox', { name: 'Search researched evidence' }).fill('Brooklinen');
  await expect(dialog.getByText('1 SOURCE RECORDS', { exact: true })).toBeVisible();
});

test('project switching resets battlecard and evidence state without leaking sources', async ({
  page,
}) => {
  await page.goto('/#/battlecards');
  await page.getByRole('button', { name: 'Openlane Commerce', exact: true }).click();
  await selectResearch(page);
  await page.getByRole('button', { name: 'Adobe Commerce', exact: true }).click();
  await expect(
    page.getByText('Which Adobe package are we comparing?', { exact: true }),
  ).toBeVisible();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('demo');
  await expect(page.getByRole('button', { name: 'Cartwise', exact: true })).toBeVisible();
  await expect(page.getByText(/SF-02|AC-01/)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Cartwise', exact: true })).toBeVisible();
});

test('researched export contains sources, limitations, proposals and no synthetic facts', async ({
  page,
}) => {
  await page.goto('/');
  await selectResearch(page);
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export case study', exact: true }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe('marketlens-commerce-case-study.md');
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  const report = Buffer.concat(chunks).toString();
  for (const expected of [
    'No human verification has occurred',
    'SF-02',
    'https://www.salesforce.com/commerce/b2b-ecommerce/pricing/',
    'Retrieval date: 2026-12-09',
    'Research limitations',
    'Positioning methodology',
    '₹175,000',
    'Target audience:',
  ])
    expect(report).toContain(expected);
  for (const forbidden of ['Northstar', 'Cartwise', '.example', 'Fictional snapshot'])
    expect(report).not.toContain(forbidden);
});

test('researched comparison exposes unknowns and AI capabilities', async ({ page }) => {
  await page.goto('/#/benchmarking');
  await selectResearch(page);
  await page.getByRole('button', { name: 'Capabilities', exact: true }).click();
  await expect(page.getByRole('rowheader', { name: 'AI capabilities', exact: true })).toBeVisible();
  await expect(
    page.getByText('Buyer-defined approval support requires verification', { exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Pricing & ICP', exact: true }).click();
  await page.getByRole('checkbox', { name: 'Show evidence gaps' }).check();
  await expect(
    page.getByRole('rowheader', { name: 'Implementation cost', exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole('rowheader', { name: 'Starting price', exact: true }),
  ).not.toBeVisible();
});

test('researched modules and evidence viewer pass configured accessibility checks', async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto('/');
  await selectResearch(page);
  for (const route of modules) {
    await page.evaluate((route) => {
      window.location.hash = `/${route}`;
    }, route);
    await expect(page.locator('.module-nav a[aria-current="page"]')).toHaveAttribute(
      'href',
      `#/${route}`,
    );
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(
      result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
    ).toEqual([]);
  }
  await page.getByRole('button', { name: 'Evidence library', exact: true }).click();
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
    [],
  );
});
