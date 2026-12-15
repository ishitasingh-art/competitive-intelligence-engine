import { test, expect, type Page } from '@playwright/test';
import { commerceProject } from '../../src/data/commerce';

async function research(page: Page, route = 'recommendations') {
  await page.goto('/#/' + route);
  await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
}

test('loading shell keeps the footer below the first viewport and strategy headers stable', async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.goto('about:blank');
    await page.setViewportSize({ width, height: 1000 });
    let release: () => void = () => {};
    await page.route('**/src/data/demo.ts*', async (route) => {
      await new Promise<void>((resolve) => {
        release = resolve;
      });
      await route.continue();
    });
    await page.goto('/#/recommendations');
    await expect(page.locator('.loading-state')).toBeVisible();
    const before = await page.locator('.demo-banner').boundingBox();
    expect(
      await page.locator('.page-footer').evaluate((e) => e.getBoundingClientRect().top),
    ).toBeGreaterThanOrEqual(1000);
    release();
    await page.locator('.research-meta').waitFor();
    const after = await page.locator('.demo-banner').boundingBox();
    expect(after!.y).toBeCloseTo(before!.y, 1);
    await page.unroute('**/src/data/demo.ts*');
  }
});

test('reading controls never overlap a scrolled narrative and the end exit restores visible focus', async ({
  page,
}) => {
  await research(page);
  await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
  await expect(page.locator('.reading-toolbar')).toHaveCSS('position', 'static');
  const text = page.locator('.story-chapters .story-deck').first();
  await text.evaluate((e) =>
    window.scrollTo(0, window.scrollY + e.getBoundingClientRect().top - 30),
  );
  expect(
    await text.evaluate((e) => {
      const r = e.getBoundingClientRect();
      return document
        .elementsFromPoint(r.left + 5, r.top + 5)
        .some((n) => n.classList.contains('reading-toolbar'));
    }),
  ).toBe(false);
  await page.getByRole('button', { name: 'Finish reading', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Enter reading mode', exact: true })).toBeFocused();
  await expect(
    page.getByRole('button', { name: 'Enter reading mode', exact: true }),
  ).toBeInViewport();
  await expect(page.locator('.reading-frame')).toHaveAttribute('data-reading', 'false');
});

test('tablet navigation preserves orientation, Escape focus and direct route access', async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1000 });
  await research(page, 'benchmarking');
  await expect(page.locator('.sidebar')).not.toBeVisible();
  const menu = page.getByRole('button', { name: 'Open navigation', exact: true });
  await menu.click();
  await expect(page.locator('.module-nav a[aria-current="page"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole('link', { name: 'Sales Battlecards', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Sales Battlecards', exact: true })).toBeVisible();
  await expect(page.locator('.sidebar')).not.toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  await page.setViewportSize({ width: 360, height: 228 });
  await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
  await expect(page.locator('.module-nav a[aria-current="page"]')).toBeFocused();
  await expect(page.locator('.module-nav a[aria-current="page"]')).toBeInViewport();
});

test('battlecard selection synchronizes an open citation group using original card references', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await research(page, 'battlecards');
  await page.locator('.battlecard-summary .source-button').click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  await page
    .getByRole('group', { name: 'Select a battlecard' })
    .getByRole('button', { name: 'Adobe Commerce', exact: true })
    .click();
  await expect(page.locator('#battlecard-title')).toHaveText('Adobe Commerce');
  const card = commerceProject.battlecards.find((c) => c.competitorId === 'adobe')!;
  expect((await dialog.locator('.evidence-id').allTextContents()).sort()).toEqual(
    [...card.evidenceIds].sort(),
  );
  await expect(page.locator('#battlecard-title')).toHaveAttribute('aria-live', 'polite');
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await page
    .getByRole('group', { name: 'Select a battlecard' })
    .getByRole('button', { name: 'BigCommerce', exact: true })
    .click();
  await expect(dialog).not.toBeVisible();
});

test('visual refinement retains unsaved workspace input across navigation without writing a draft', async ({
  page,
}) => {
  await page.goto('/#/ai-workspace');
  await page.getByLabel('Product name', { exact: true }).fill('Synthetic unsaved UI context');
  await page
    .getByLabel(/^Product description/)
    .fill('A clearly labelled synthetic form state, not collected evidence.');
  const before = await page.evaluate(() => ({ ...localStorage }));
  await page.evaluate(() => (location.hash = '/overview'));
  await page.getByRole('heading', { name: 'Market Overview', exact: true }).waitFor();
  await page.evaluate(() => (location.hash = '/ai-workspace'));
  await expect(page.getByLabel('Product name', { exact: true })).toHaveValue(
    'Synthetic unsaved UI context',
  );
  await expect(page.getByLabel(/^Product description/)).toHaveValue(
    'A clearly labelled synthetic form state, not collected evidence.',
  );
  expect(await page.evaluate(() => ({ ...localStorage }))).toEqual(before);
});

test('workspace analysis categories expose a keyboard group while simulation and evidence remain unverified', async ({
  page,
}) => {
  await page.goto('/#/ai-workspace');
  await page.getByLabel('Product name', { exact: true }).fill('Synthetic Workbench');
  await page.getByLabel('Product website', { exact: true }).fill('https://example.com/workbench');
  await page.getByLabel(/^Product description/).fill('A fictional interface review product.');
  await page.getByLabel('Target customer', { exact: true }).fill('Synthetic research teams');
  await page
    .getByLabel('Research objective', { exact: true })
    .fill('Review supplied synthetic evidence.');
  await page.getByRole('button', { name: 'Create research project', exact: true }).click();
  await page.getByLabel('Source title', { exact: true }).fill('Synthetic supplied note');
  await page.getByLabel(/^Exact source URL/).fill('https://example.com/workbench/source');
  const quote = 'Synthetic evidence: the fictional product describes organization role settings.';
  await page.getByLabel(/^Supporting excerpt/).fill(quote);
  await page.getByRole('button', { name: 'Add evidence record', exact: true }).click();
  await page.getByRole('button', { name: 'Run simulated analysis', exact: true }).click();
  const categories = page.getByRole('group', { name: 'Analysis categories' });
  await categories.waitFor();
  const gtm = categories.getByRole('button', { name: /^GTM recommendations/ });
  await gtm.focus();
  await page.keyboard.press('Enter');
  await expect(gtm).toHaveAttribute('aria-pressed', 'true');
  await categories.getByRole('button', { name: /^Competitive observations/ }).click();
  const inspect = page.getByRole('button', { name: 'Inspect EV-001', exact: true }).first();
  await inspect.click();
  const dialog = page.getByRole('dialog', { name: 'User-provided evidence' });
  await expect(dialog.locator('blockquote')).toHaveText(quote);
  await expect(dialog).toContainText('Unverified input · Not human-reviewed');
  await page.keyboard.press('Escape');
  await expect(inspect).toBeFocused();
});
