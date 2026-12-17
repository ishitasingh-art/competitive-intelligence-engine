import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { commerceProject } from '../../src/data/commerce';
import { demoProject } from '../../src/data/demo';
import { demoReport } from '../../src/lib/analysis';
import { chapters } from '../../src/components/presentation/chapters';

async function research(page: Page, route = 'overview') {
  await page.goto('./#/' + route);
  await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
  await page
    .getByRole('combobox', { name: 'Select project', exact: true })
    .selectOption('research');
  await page.locator('.research-meta').waitFor();
}
async function navigate(page: Page, label: string) {
  const menu = page.getByRole('button', { name: 'Open navigation', exact: true });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole('link', { name: label, exact: true }).click();
}
async function chapter(page: Page, index: number) {
  await page.locator('#presentation-chapter-title').waitFor();
  const select = page.getByRole('combobox', { name: 'Jump to chapter', exact: true });
  if (await select.isVisible()) await select.selectOption(String(index));
  else await page.locator('.presentation-chapters button').nth(index).click();
  await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[index]);
}

test('compact navigation contains keyboard focus, dismisses clearly and releases desktop content', async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1000 });
  await research(page);
  const menu = page.getByRole('button', { name: 'Open navigation', exact: true });
  await menu.click();
  const dialog = page.getByRole('dialog', { name: 'Workspace navigation', exact: true });
  await expect(dialog).toBeVisible();
  expect(
    (
      await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    ).violations.map((v) => v.id),
  ).toEqual([]);
  await expect(page.locator('.app-body')).toHaveAttribute('inert', '');
  await dialog.getByRole('button', { name: 'Methodology & trust', exact: true }).focus();
  await page.keyboard.press('Tab');
  await expect(
    dialog.getByRole('button', { name: 'Close workspace navigation', exact: true }),
  ).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(
    dialog.getByRole('button', { name: 'Methodology & trust', exact: true }),
  ).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(page.locator('.app-body')).not.toHaveAttribute('inert', '');
  await menu.click();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(page.locator('.sidebar')).not.toHaveAttribute('aria-modal', 'true');
  await expect(page.locator('.app-body')).not.toHaveAttribute('inert', '');
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
});

test('trust guide returns focus to a visible opener after drawer, banner and breakpoint changes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await research(page);
  const menu = page.getByRole('button', { name: 'Open navigation', exact: true });
  await menu.click();
  await page.locator('.sidebar-help').click();
  await expect(
    page.getByRole('dialog', { name: 'How to read this workspace', exact: true }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  const banner = page.locator('.demo-banner button');
  await banner.click();
  await page.getByRole('button', { name: 'Close trust guide', exact: true }).click();
  await expect(banner).toBeFocused();
  await menu.click();
  await page.locator('.sidebar-help').click();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.getByRole('button', { name: 'Close trust guide', exact: true }).click();
  await expect(page.locator('#main-content')).toBeFocused();
});

test('discovery through competitor evaluation, GTM and presentation preserves original context and export', async ({
  page,
}) => {
  test.setTimeout(90000);
  await research(page);
  await expect(page.locator('#briefing-headline')).toHaveText(
    commerceProject.overviewInsights![0].title,
  );
  await page.getByRole('button', { name: 'Inspect this finding’s sources', exact: true }).click();
  const evidence = page.getByRole('dialog', { name: 'Evidence library', exact: true });
  expect(commerceProject.evidence.map((e) => e.excerpt)).toContain(
    await evidence.locator('blockquote').textContent(),
  );
  await page.keyboard.press('Escape');
  await navigate(page, 'Competitor Benchmarking');
  await expect(page.getByRole('table')).toBeVisible();
  await navigate(page, 'Positioning & Messaging');
  await page
    .getByRole('group', { name: 'Competitor list alternative', exact: true })
    .getByRole('button', { name: 'Adobe Commerce', exact: true })
    .click();
  await expect(page.locator('#dna-company')).toHaveText('Adobe Commerce');
  await navigate(page, 'Opportunity Intelligence');
  await page.getByRole('combobox', { name: 'Confidence', exact: true }).selectOption('Low');
  await expect(page.locator('#strategy-story-title')).toHaveText(
    commerceProject.opportunities.find((o) => o.confidence === 'Low')!.title,
  );
  await navigate(page, 'GTM Recommendations');
  await page.getByRole('button', { name: 'Content', exact: true }).click();
  const title = await page.locator('#strategy-story-title').textContent();
  await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
  await chapter(page, 4);
  await expect(page.locator('.presentation-experiment')).toContainText('not achieved results');
  await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
  await expect(page.locator('#strategy-story-title')).toHaveText(title!);
  await expect(page.getByRole('button', { name: 'Content', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export case study', exact: true }).click();
  const stream = await (await pending).createReadStream();
  const chunks: Buffer[] = [];
  for await (const value of stream) chunks.push(value);
  expect(Buffer.concat(chunks).toString()).toBe(demoReport(commerceProject));
});

test('Escape on presentation chrome cannot change the hidden workspace reading state', async ({
  page,
}) => {
  await research(page, 'opportunities');
  await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
  await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
  await page.locator('#presentation-chapter-title').waitFor();
  await page.getByRole('button', { name: 'Exit presentation', exact: true }).focus();
  await page.keyboard.press('Escape');
  await expect(page.locator('.presentation-root')).toHaveCount(0);
  await expect(page.locator('.reading-frame')).toHaveAttribute('data-reading', 'true');
  await expect(
    page.getByRole('button', { name: 'Present intelligence', exact: true }),
  ).toBeFocused();
});

test('synthetic conflict, missing evidence and researched limits remain unresolved and inspectable', async ({
  page,
}) => {
  await research(page, 'benchmarking');
  await page.getByRole('combobox', { name: 'Select project', exact: true }).selectOption('demo');
  await page.getByRole('combobox', { name: 'Gap state', exact: true }).selectOption('conflicting');
  await expect(page.locator('.gap-explorer')).toContainText('Conflicting availability statements');
  await page.getByText('Inspect existing context and validation limits', { exact: true }).click();
  await page
    .locator('.gap-explorer')
    .getByRole('button', {
      name: 'Inspect Openlane Commerce Account pricing evidence',
      exact: true,
    })
    .first()
    .click();
  await expect(
    page.getByRole('dialog', { name: 'Evidence library', exact: true }).locator('blockquote'),
  ).toHaveText(demoProject.evidence.find((e) => e.id === 'OL-04')!.excerpt);
  await page.keyboard.press('Escape');
  await page
    .getByRole('combobox', { name: 'Select project', exact: true })
    .selectOption('research');
  await page.locator('.research-meta').waitFor();
  await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
  await chapter(page, 5);
  for (const text of commerceProject.researchLimitations!)
    await expect(page.locator('.presentation-boundaries')).toContainText(text);
  await expect(page.locator('.presentation-gaps')).toContainText('No supporting evidence');
});

test('all public routes, long chapters and source dialogs retain configured accessibility and reflow', async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of [
    'overview',
    'benchmarking',
    'positioning',
    'opportunities',
    'battlecards',
    'recommendations',
    'ai-workspace',
  ]) {
    await page.goto('./#/' + route);
    if (route === 'ai-workspace') await page.getByLabel('Product name', { exact: true }).waitFor();
    else {
      await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
      await page
        .getByRole('combobox', { name: 'Select project', exact: true })
        .selectOption('research');
      await page.locator('.research-meta').waitFor();
    }
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(
      result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
    ).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  }
  await research(page);
  await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
  await chapter(page, 5);
  await page.setViewportSize({ width: 320, height: 568 });
  await expect(page.locator('.presentation-next-steps')).toContainText(
    commerceProject.recommendations[0].metric,
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  await page.getByRole('button', { name: 'All project sources', exact: true }).click();
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(result.violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('button', { name: 'All project sources', exact: true }),
  ).toBeFocused();
});

test('manual synthetic evidence simulation, browser restoration and exports work without live AI', async ({
  page,
}) => {
  await page.goto('./#/ai-workspace');
  await page.getByLabel('Product name', { exact: true }).fill('Release test synthetic product');
  await page
    .getByLabel('Product website', { exact: true })
    .fill('https://example.com/release-synthetic');
  await page.getByLabel(/^Product description/).fill('Clearly fictional release test context.');
  await page.getByRole('button', { name: 'Add competitor', exact: true }).click();
  await page.getByLabel('Competitor 1 name', { exact: true }).fill('Synthetic rival');
  await page.getByLabel('Competitor 1 website', { exact: true }).fill('https://example.com/rival');
  await page.getByLabel('Target customer', { exact: true }).fill('Synthetic marketing teams');
  await page.getByLabel('Research objective', { exact: true }).fill('Test evidence restoration.');
  await page.getByRole('button', { name: 'Create research project', exact: true }).click();
  await page
    .getByLabel('Source title', { exact: true })
    .fill('Clearly labelled synthetic release evidence');
  await page.getByLabel(/^Exact source URL/).fill('https://example.com/release-synthetic/source');
  await page
    .getByLabel(/^Supporting excerpt/)
    .fill('Synthetic test evidence: this fictional product describes role controls.');
  await page.getByRole('button', { name: 'Add evidence record', exact: true }).click();
  await page.getByRole('button', { name: 'Run simulated analysis', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
  if (new URL(page.url()).pathname.includes('/competitive-intelligence-engine/')) {
    await expect(
      page
        .getByRole('combobox', { name: 'Current analysis mode', exact: true })
        .locator('option[value="ai-generated"]'),
    ).toBeDisabled();
    await expect(
      page.getByRole('button', { name: 'Check backend & usage', exact: true }),
    ).toHaveCount(0);
  }
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export simulated JSON', exact: true }).click();
  expect((await pending).suggestedFilename()).toBe('marketlens-simulated-analysis.json');
});

test('all six presentation chapters expose citations, position and a safe exit at narrow zoom-like reflow', async ({
  page,
}) => {
  test.setTimeout(90000);
  await research(page);
  await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
  for (let index = 0; index < 6; index++) {
    await chapter(page, index);
    await page
      .locator('.presentation-chapter-content .source-button')
      .filter({ visible: true })
      .first()
      .click();
    await expect(page.getByRole('dialog', { name: 'Evidence library', exact: true })).toContainText(
      'Not human-verified',
    );
    await page.keyboard.press('Escape');
  }
  await page.setViewportSize({ width: 360, height: 228 });
  await chapter(page, 3);
  await expect(page.locator('#presentation-chapter-title')).toBeInViewport();
  expect(
    await page
      .locator('.presentation-main')
      .evaluate((e) => getComputedStyle(e).transitionDuration),
  ).toBe('0s');
  await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
  await expect(
    page.getByRole('button', { name: 'Present intelligence', exact: true }),
  ).toBeFocused();
});
