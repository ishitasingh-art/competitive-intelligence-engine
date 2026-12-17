import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { commerceProject } from '../../src/data/commerce';
import { demoProject } from '../../src/data/demo';

async function openResearch(page: import('@playwright/test').Page, route = 'positioning') {
  await page.goto('/#/' + route);
  await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
}
const companyList = (page: import('@playwright/test').Page) =>
  page.getByRole('group', { name: 'Competitor list alternative' });

test('map, company list, messaging and rationale share one selection without navigation or coordinate changes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await openResearch(page);
  let navigations = 0;
  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) navigations++;
  });
  for (const company of commerceProject.competitors) {
    const point = page.getByRole('button', {
      name: `Select ${company.name} on landscape`,
      exact: true,
    });
    expect(await point.evaluate((element) => (element as HTMLElement).style.left)).toBe(
      `${company.positioning.selfServe}%`,
    );
    expect(await point.evaluate((e) => (e as HTMLElement).style.bottom)).toBe(
      `${company.positioning.flexibility}%`,
    );
    await point.click();
    await expect(point).toHaveAttribute('aria-pressed', 'true');
    await expect(
      companyList(page).getByRole('button', { name: company.name, exact: true }),
    ).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#dna-company')).toHaveText(company.name);
    await expect(page.locator('.dna-headline blockquote')).toHaveText(`“${company.headline}”`);
    await expect(page.locator('.dna-audience p')).toHaveText(company.audience);
    await expect(page.locator('.dna-themes li')).toHaveText(company.themes);
    await expect(page.locator('#selected-positioning')).toContainText(
      company.positioningRationale!,
    );
    await expect(page.locator('.dna-tensions')).toContainText(company.watchout);
    await expect(page.locator('.dna-tensions')).toContainText(company.strength);
    await expect(page.locator('.landscape-plot [aria-pressed="true"]')).toHaveCount(1);
    await expect(companyList(page).locator('[aria-pressed="true"]')).toHaveCount(1);
  }
  expect(navigations).toBe(0);
  await expect(page.locator('.positioning-strategy-context')).toContainText(
    commerceProject.narrative!.body,
  );
});

test('list alternative supports keyboard selection and preserves focus with reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openResearch(page);
  const adobe = companyList(page).getByRole('button', { name: 'Adobe Commerce', exact: true });
  await adobe.focus();
  await page.keyboard.press('Enter');
  await expect(adobe).toBeFocused();
  await expect(page.locator('#dna-company')).toHaveText('Adobe Commerce');
  await expect(adobe).toHaveCSS('transition-duration', '0s');
  await expect(page.locator('.messaging-dna')).toHaveCSS('animation-name', 'none');
  await page.locator('.dna-limitations summary').focus();
  await page.keyboard.press('Space');
  await expect(page.locator('.dna-limitations')).toHaveAttribute('open', '');
  await expect(page.locator('.dna-limitations')).toContainText(
    'not independently verified advantage',
  );
  if (page.viewportSize()!.width < 600)
    await expect(page.locator('.landscape-visual')).not.toBeVisible();
});

test('an open evidence dock follows company ownership and closes back to the selected control', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await openResearch(page);
  await page
    .getByRole('button', { name: 'Inspect Salesforce Commerce Cloud sources', exact: true })
    .click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  await companyList(page).getByRole('button', { name: 'Shopify Plus', exact: true }).click();
  await expect(page.locator('#dna-company')).toHaveText('Shopify Plus');
  await expect(dialog.getByRole('button', { name: /SP-01/ })).toBeVisible();
  await expect(dialog.getByRole('button', { name: /SF-01/ })).toHaveCount(0);
  await expect(dialog.locator('blockquote')).toHaveText(
    commerceProject.evidence.find((e) => e.id === 'SP-01')!.excerpt,
  );
  const adobe = companyList(page).getByRole('button', { name: 'Adobe Commerce', exact: true });
  await adobe.click();
  await expect(dialog.getByRole('button', { name: /AC-01/ })).toBeVisible();
  await expect(dialog.locator('.usage-list')).toContainText('Adobe Commerce');
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(adobe).toBeFocused();
  await companyList(page).getByRole('button', { name: 'BigCommerce', exact: true }).click();
  await expect(dialog).not.toBeVisible();
});

test('project switching resets company context and retains original strategy and methodology', async ({
  page,
}) => {
  await openResearch(page);
  await companyList(page).getByRole('button', { name: 'Shopify Plus', exact: true }).click();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('demo');
  await expect(page.locator('#dna-company')).toHaveText('Northstar Commerce');
  await expect(page.locator('#selected-positioning')).toContainText(
    demoProject.competitors[0].description,
  );
  await expect(page.locator('.messaging-dna')).not.toContainText('Shopify');
  await expect(page.locator('.dna-origin')).toHaveText('Fictional research');
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
  await expect(page.locator('#dna-company')).toHaveText('Salesforce Commerce Cloud');
  await page.getByText('Positioning methodology and limitations', { exact: true }).click();
  await expect(
    page.getByText(commerceProject.positioningMethodology!, { exact: true }),
  ).toBeVisible();
});

test('gap filters preserve unknowns and contradictions, citations and claim ownership', async ({
  page,
}) => {
  await page.goto('/#/benchmarking');
  const explorer = page.getByRole('region', { name: 'Evidence Gap Explorer' });
  await expect(explorer.locator('.gap-count')).toContainText('5 matching research gaps');
  await page.getByLabel('Gap state', { exact: true }).selectOption('conflicting');
  await expect(explorer.locator('.gap-record')).toHaveCount(1);
  await expect(explorer.locator('.gap-owner')).toContainText('Openlane Commerce');
  await expect(
    explorer.getByRole('heading', { name: 'Account pricing', exact: true }),
  ).toBeVisible();
  await explorer
    .getByText('Inspect existing context and validation limits', { exact: true })
    .click();
  await expect(explorer).toContainText('no reconciliation has been inferred');
  await explorer
    .getByRole('button', {
      name: 'Inspect Openlane Commerce Account pricing evidence',
      exact: true,
    })
    .click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  await expect(dialog.locator('blockquote')).toHaveText(
    demoProject.evidence.find((e) => e.id === 'OL-04')!.excerpt,
  );
  await expect(dialog).toContainText('Intentional synthetic conflict');
  await page.keyboard.press('Escape');
  await page.getByLabel('Company ownership', { exact: true }).selectOption('northstar');
  await expect(
    explorer.getByRole('heading', { name: 'No research gaps match these filters' }),
  ).toBeVisible();
  await explorer.getByRole('button', { name: 'Clear gap filters' }).click();
  await page.getByLabel('Search research gaps', { exact: true }).fill('OL-04');
  await expect(explorer.locator('.gap-record')).toHaveCount(1);
  await page.getByLabel('Search research gaps', { exact: true }).fill('northstar');
  await expect(explorer.locator('.gap-record')).toHaveCount(2);
  await expect(explorer.locator('.source-button')).toHaveCount(0);
  await expect(explorer.getByText('No supporting evidence', { exact: true })).toHaveCount(2);
});

test('researched gap explorer keeps absent citations unknown and resets filters on project change', async ({
  page,
}) => {
  await openResearch(page, 'benchmarking');
  const explorer = page.getByRole('region', { name: 'Evidence Gap Explorer' });
  await page.getByLabel('Company ownership', { exact: true }).selectOption('salesforce');
  await page.getByLabel('Gap state', { exact: true }).selectOption('unknown');
  await expect(explorer.locator('.gap-record')).toHaveCount(2);
  await expect(explorer.locator('.source-button')).toHaveCount(0);
  await expect(explorer).toContainText('Buyer-defined approval support requires verification');
  await page.getByLabel('Gap state', { exact: true }).selectOption('conflicting');
  await expect(
    explorer.getByRole('heading', { name: 'No research gaps match these filters' }),
  ).toBeVisible();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('demo');
  await expect(page.getByLabel('Company ownership', { exact: true })).toHaveValue('all');
  await expect(page.getByLabel('Gap state', { exact: true })).toHaveValue('all');
  await expect(explorer.locator('.gap-record')).toHaveCount(5);
  await expect(page.getByRole('table')).toBeVisible();
});

test('phone touch selection and source modal work without a spatial view or horizontal overflow', async ({
  browser,
}) => {
  const context = await browser.newContext({
    baseURL: 'http://127.0.0.1:3000',
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  try {
    const page = await context.newPage();
    await openResearch(page);
    await expect(page.locator('.landscape-visual')).not.toBeVisible();
    await companyList(page).getByRole('button', { name: 'Shopify Plus', exact: true }).tap();
    await expect(page.locator('#dna-company')).toHaveText('Shopify Plus');
    const source = page.getByRole('button', { name: 'Inspect Shopify Plus sources', exact: true });
    await source.tap();
    const dialog = page.getByRole('dialog', { name: 'Evidence library' });
    expect(await dialog.evaluate((e) => e.matches(':modal'))).toBe(true);
    await expect(dialog.locator('blockquote')).toHaveText(
      commerceProject.evidence.find((e) => e.id === 'SP-01')!.excerpt,
    );
    await dialog.getByRole('button', { name: 'Close evidence viewer' }).tap();
    await expect(source).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  } finally {
    await context.close();
  }
});

test('selected landscape and gap states pass accessibility at desktop and tablet widths', async ({
  page,
}) => {
  test.setTimeout(90000);
  for (const width of [1440, 768]) {
    await page.setViewportSize({ width, height: 1000 });
    await openResearch(page);
    await companyList(page).getByRole('button', { name: 'Adobe Commerce', exact: true }).click();
    const landscape = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(
      landscape.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
    ).toEqual([]);
    expect(
      landscape.incomplete
        .filter((v) => v.id === 'color-contrast')
        .map((v) => v.nodes.map((n) => n.target)),
    ).toEqual([]);
    await page.goto('/#/benchmarking');
    await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
    await page.getByLabel('Gap state', { exact: true }).selectOption('conflicting');
    const gaps = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(gaps.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
      [],
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
});
