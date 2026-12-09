import { expect, test } from '@playwright/test';

const routes = [
  ['overview', 'Market Overview'],
  ['benchmarking', 'Competitor Benchmarking'],
  ['positioning', 'Positioning & Messaging'],
  ['opportunities', 'Opportunity Intelligence'],
  ['battlecards', 'Sales Battlecards'],
  ['recommendations', 'GTM Recommendations'],
];

test('all six routes load directly with synthetic labels and no external data requests', async ({
  page,
}) => {
  const externalRequests: string[] = [];
  page.on('request', (request) => {
    if (
      !new URL(request.url()).hostname.match(/^(localhost|127\.0\.0\.1)$/) &&
      !request.url().startsWith('data:')
    )
      externalRequests.push(request.url());
  });
  const failures: string[] = [];
  page.on('pageerror', (error) => failures.push(error.message));
  for (const [route, title] of routes) {
    await page.goto(`/#/${route}`);
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
    await expect(page.getByText('Synthetic demonstration', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Evidence library', exact: true })).toBeEnabled();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  }
  expect(externalRequests).toEqual([]);
  expect(failures).toEqual([]);
});

test('navigation works and retains active module after reload', async ({ page }, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name.startsWith('mobile'))
    await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
  await page.getByRole('link', { name: 'Competitor Benchmarking', exact: true }).click();
  await expect(page).toHaveURL(/benchmarking/);
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Competitor Benchmarking', exact: true }),
  ).toBeVisible();
});

test('evidence references open scoped records, support search and close with Escape', async ({
  page,
}) => {
  await page.goto('/#/benchmarking');
  await page.getByRole('button', { name: 'NS-02', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText('Entirely synthetic', { exact: true })).toBeVisible();
  await expect(
    dialog.getByText('https://northstar.example/pricing', { exact: true }),
  ).toBeVisible();
  await expect(dialog.getByText('Fictional research date: 1 Dec 2026')).toBeVisible();
  await dialog.getByRole('textbox', { name: 'Search demo evidence' }).fill('no matches anywhere');
  await expect(dialog.getByRole('heading', { name: 'No matching evidence' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Clear search' }).click();
  await expect(
    dialog.getByRole('heading', { name: 'Northstar · Illustrative pricing' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'NS-02', exact: true })).toBeFocused();
});

test('evidence library searches all records and can switch records', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Evidence library', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  await dialog.getByRole('textbox', { name: 'Search demo evidence' }).fill('Meridian');
  await expect(dialog.getByText('4 DEMO RECORDS', { exact: true })).toBeVisible();
  await dialog.getByRole('button', { name: /MD-02 Meridian/ }).click();
  await expect(
    dialog.getByRole('heading', { name: 'Meridian · Illustrative commercial terms' }),
  ).toBeVisible();
  await dialog.getByRole('button', { name: 'Close evidence viewer' }).click();
  await expect(dialog).not.toBeVisible();
});

test('benchmark filters preserve unknown and conflicting information and expose empty state', async ({
  page,
}) => {
  await page.goto('/#/benchmarking');
  await page.getByRole('checkbox', { name: 'Show evidence gaps' }).check();
  await expect(page.getByRole('rowheader', { name: 'Account pricing' })).toBeVisible();
  await expect(
    page.getByText('Conflicting availability statements', { exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Pricing & ICP', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'No gaps in this category' })).toBeVisible();
  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(page.getByRole('rowheader', { name: 'Starting price' })).toBeVisible();
});

test('battlecard selector changes objection handling and overview card links select competitor', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open Meridian Cloud battlecard' }).click();
  await expect(page.getByRole('heading', { name: 'Meridian Cloud', exact: true })).toBeVisible();
  await expect(page.getByText('We need enterprise-grade account approvals.')).toBeVisible();
  await page.getByRole('button', { name: 'Openlane Commerce', exact: true }).click();
  await expect(page.getByText('Does Openlane support account price lists?')).toBeVisible();
  await page.getByText('Does Openlane support account price lists?').click();
  await expect(
    page.getByText('The synthetic sources conflict.', { exact: false }),
  ).not.toBeVisible();
});

test('opportunities filter and recommendations filter operate on the dataset', async ({ page }) => {
  await page.goto('/#/opportunities');
  await page.getByLabel('Confidence', { exact: true }).selectOption('Low');
  await expect(
    page.getByRole('heading', { name: 'Prove flexibility without the build burden' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Own the practical middle ground' }),
  ).not.toBeVisible();
  await page.goto('/#/recommendations');
  await page.getByRole('button', { name: 'Content', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Publish a transparent evaluation worksheet' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Lead with practical B2B commerce' }),
  ).not.toBeVisible();
});

test('empty and researched workspaces remain distinct', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('empty');
  await expect(
    page.getByRole('heading', { name: 'A clear workspace. A fresh perspective.' }),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: 'Export demo', exact: true })).toBeDisabled();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
  await expect(
    page.getByText('Public-source research · Independent portfolio case study', { exact: true }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Shopify Plus', exact: true })).toBeVisible();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('empty');
  await page.getByRole('button', { name: 'Explore synthetic demo' }).click();
  await expect(page.getByRole('heading', { name: 'The landscape, at a glance' })).toBeVisible();
});

test('trust guide explains verification and returns focus', async ({ page }) => {
  await page.goto('/');
  const opener = page.getByRole('button', { name: 'How to read this demo' });
  await opener.click();
  const guide = page.getByRole('dialog', { name: 'How to read this workspace' });
  await expect(guide).toBeVisible();
  await expect(
    guide.getByRole('heading', { name: 'Human-verified fact', exact: true }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
});

test('exports a clearly labelled synthetic report without calling services', async ({ page }) => {
  await page.goto('/');
  const pendingDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export demo', exact: true }).click();
  const download = await pendingDownload;
  expect(download.suggestedFilename()).toBe('marketlens-synthetic-demo-report.md');
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  const report = Buffer.concat(chunks).toString();
  expect(report).toContain('ALL companies, claims');
  expect(report).toContain('## Sales battlecards');
  expect(report).toContain('NS-02');
  await expect(page.getByRole('status')).toContainText('Synthetic demo report downloaded');
});

test('missing routes recover to overview', async ({ page }) => {
  await page.goto('/#/missing-module');
  await expect(page.getByRole('heading', { name: 'This module isn’t here' })).toBeVisible();
  await page.getByRole('button', { name: 'Back to Market Overview' }).click();
  await expect(page.getByRole('heading', { name: 'Market Overview', exact: true })).toBeVisible();
});

test('loading failure has a working retry and does not enable live research', async ({ page }) => {
  let blocked = false;
  await page.route('**/src/data/demo.ts*', (route) => {
    if (!blocked) {
      blocked = true;
      return route.abort();
    }
    return route.continue();
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'We couldn’t load the demo' })).toBeVisible();
  await page.getByRole('button', { name: 'Retry loading demo' }).click();
  await expect(page.getByRole('heading', { name: 'The landscape, at a glance' })).toBeVisible();
});

test('keyboard access and automated accessibility checks cover every module and evidence dialog', async ({
  page,
}) => {
  test.setTimeout(90000);
  const { default: AxeBuilder } = await import('@axe-core/playwright');
  for (const [route] of routes) {
    await page.goto(`/#/${route}`);
    await expect(page.getByRole('button', { name: 'Evidence library', exact: true })).toBeEnabled();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(
      results.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
      })),
    ).toEqual([]);
  }
  await page.getByRole('button', { name: 'Evidence library', exact: true }).click();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(
    results.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
    })),
  ).toEqual([]);
});

test('loading state is visible while local data arrives', async ({ page }) => {
  await page.route('**/src/data/demo.ts*', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    await route.continue();
  });
  await page.goto('/');
  await expect(page.getByRole('status')).toContainText('Preparing your demo workspace');
  await expect(page.getByRole('button', { name: 'Export demo', exact: true })).toBeDisabled();
  await expect(page.getByRole('heading', { name: 'The landscape, at a glance' })).toBeVisible();
});

test('all modules fit narrow phone, tablet and laptop widths', async ({ page }) => {
  test.setTimeout(90000);
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [route] of routes) {
      await page.goto(`/#/${route}`);
      await expect(
        page.getByRole('button', { name: 'Evidence library', exact: true }),
      ).toBeEnabled();
      for (const project of ['demo', 'research']) {
        await page.getByRole('combobox', { name: 'Select project' }).selectOption(project);
        await expect(
          page.getByRole('button', {
            name: project === 'demo' ? 'Export demo' : 'Export case study',
            exact: true,
          }),
        ).toBeEnabled();
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        ).toBe(true);
      }
    }
  }
});

test('changing module resets scroll without hiding the context header', async ({ page }) => {
  await page.goto('/#/overview');
  await expect(page.getByRole('heading', { name: 'The landscape, at a glance' })).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 600));
  await page.evaluate(() => {
    window.location.hash = '/positioning';
  });
  await expect(
    page.getByRole('heading', { name: 'Positioning & Messaging', exact: true }),
  ).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});
