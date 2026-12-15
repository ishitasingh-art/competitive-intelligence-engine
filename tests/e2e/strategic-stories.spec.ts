import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { commerceProject } from '../../src/data/commerce';
import { demoProject } from '../../src/data/demo';
import { demoReport } from '../../src/lib/analysis';

async function openProject(page: Page, route = 'opportunities', project = 'research') {
  await page.goto('/#/' + route);
  await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption(project);
}
async function selectStory(page: Page, label: string, id: string, title: string) {
  const picker = page.getByRole('combobox', { name: label, exact: true });
  if (await picker.isVisible()) await picker.selectOption(id);
  else
    await page
      .getByRole('group', { name: label, exact: true })
      .getByRole('button', { name: title, exact: false })
      .click();
}

test('opportunity selection retains exact rationale, confidence, segment, impact and assumptions', async ({
  page,
}) => {
  await openProject(page);
  for (const story of commerceProject.opportunities) {
    await selectStory(page, 'Choose opportunity story', story.id, story.title);
    await expect(page.locator('#strategy-story-title')).toHaveText(story.title);
    await expect(page.locator('.story-audience')).toContainText(story.segment);
    await expect(page.locator('.strategic-story-header')).toContainText(
      `${story.confidence} confidence`,
    );
    await expect(page.locator('.strategy-confidence')).toContainText(story.confidenceRationale);
    await expect(page.locator('.story-deck')).toHaveText(story.description);
    await expect(page.locator('.potential-impact p')).toHaveText(story.impact);
    await expect(page.locator('.story-assumption p')).toHaveText(story.assumption);
    await page.locator('.story-assumption summary').click();
    await expect(page.locator('.story-assumption p')).not.toBeVisible();
    await expect(page.locator('.strategy-confidence')).toBeVisible();
    await page.locator('.story-assumption summary').click();
    await expect(page.locator('.story-assumption p')).toBeVisible();
    await expect(page.locator('.validation-stage')).toContainText(story.validation);
  }
});

test('confidence filtering and an open source dock follow the selected strategy without borrowing sources', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await openProject(page);
  await page.getByRole('button', { name: 'Inspect this strategy’s evidence', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  await expect(dialog.locator('blockquote')).toHaveText(
    commerceProject.evidence.find((e) => e.id === 'SF-03')!.excerpt,
  );
  await page.getByLabel('Confidence', { exact: true }).selectOption('Low');
  await expect(page.locator('#strategy-story-title')).toHaveText(
    commerceProject.opportunities[2].title,
  );
  await expect(dialog.getByRole('button', { name: /SF-01/ })).toBeVisible();
  await expect(dialog.getByRole('button', { name: /SF-03/ })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await page.locator('.source-context summary').click();
  await expect(page.locator('.source-context')).toContainText('Retrieval date: 9 Dec 2026');
  await page
    .locator('.source-context')
    .getByRole('button', { name: 'SP-03 · Shopify Plus', exact: true })
    .click();
  await expect(dialog.locator('blockquote')).toHaveText(
    commerceProject.evidence.find((e) => e.id === 'SP-03')!.excerpt,
  );
});

test('GTM choices preserve editorial priorities, actions, experiments and proposed metrics for both projects', async ({
  page,
}) => {
  for (const [key, project] of [
    ['demo', demoProject],
    ['research', commerceProject],
  ] as const) {
    await openProject(page, 'recommendations', key);
    for (const record of project.recommendations) {
      await selectStory(page, 'Choose GTM recommendation', record.id, record.title);
      await expect(page.locator('#strategy-story-title')).toHaveText(record.title);
      await expect(page.locator('.strategy-record-labels')).toContainText(
        `${record.priority} priority`,
      );
      await expect(page.locator('.strategy-record-labels')).toContainText(
        `${record.effort} effort`,
      );
      await expect(page.locator('.story-audience')).toContainText(
        record.targetAudience ?? 'Not specified for this recommendation.',
      );
      await expect(page.locator('.story-chapters')).toContainText(record.rationale);
      await expect(page.locator('.proposed-action-stage .story-deck')).toHaveText(record.action);
      await expect(page.getByText(record.metric, { exact: true })).not.toBeVisible();
      await page.locator('.action-validation summary').click();
      await expect(page.getByText(record.experiment, { exact: true })).toBeVisible();
      await expect(page.getByText(record.metric, { exact: true })).toBeVisible();
      await expect(page.locator('.strategy-confidence')).toContainText('not achieved results');
    }
  }
});

test('reading mode preserves selection, disclosures and context with keyboard exit and source Escape precedence', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openProject(page, 'recommendations');
  const record = commerceProject.recommendations[1];
  await selectStory(page, 'Choose GTM recommendation', record.id, record.title);
  await page.locator('.action-validation summary').click();
  const enter = page.getByRole('button', { name: 'Enter reading mode', exact: true });
  await enter.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.reading-frame')).toHaveAttribute('data-reading', 'true');
  await expect(page.locator('.sidebar')).not.toBeVisible();
  await expect(page.locator('#strategy-story-title')).toHaveText(record.title);
  await expect(page.getByText(record.metric, { exact: true })).toBeVisible();
  await expect(
    page.getByText('Public-source research · Independent portfolio case study', { exact: true }),
  ).toBeVisible();
  await expect(page.locator('.research-meta')).toBeVisible();
  await expect(page.locator('.strategy-confidence')).toBeVisible();
  await page.getByRole('combobox', { name: 'Choose GTM recommendation', exact: true }).focus();
  await page.keyboard.press('Escape');
  await expect(page.locator('.reading-frame')).toHaveAttribute('data-reading', 'true');
  await page.getByRole('button', { name: 'Inspect this strategy’s evidence', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Evidence library' })).not.toBeVisible();
  await expect(page.locator('.reading-frame')).toHaveAttribute('data-reading', 'true');
  await page.keyboard.press('Escape');
  await expect(page.locator('.reading-frame')).toHaveAttribute('data-reading', 'false');
  await expect(page.getByRole('button', { name: 'Enter reading mode', exact: true })).toBeFocused();
  await expect(page.getByText(record.metric, { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Enter reading mode', exact: true })).toHaveCSS(
    'transition-duration',
    '0s',
  );
});

test('project and route changes reset reading context while unknowns and conflicts remain unresolved', async ({
  page,
}) => {
  await openProject(page);
  await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('demo');
  await expect(page.locator('.reading-frame')).toHaveAttribute('data-reading', 'false');
  await expect(page.locator('#strategy-story-title')).toHaveText(
    demoProject.opportunities[0].title,
  );
  await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
  await page.evaluate(() => (location.hash = '/benchmarking'));
  await expect(page.locator('.reading-frame')).toHaveCount(0);
  await page.getByLabel('Gap state', { exact: true }).selectOption('conflicting');
  await expect(page.locator('.gap-record')).toHaveCount(1);
  await expect(page.locator('.gap-record')).toContainText('Conflicting availability statements');
  await page
    .getByRole('button', {
      name: 'Inspect Openlane Commerce Account pricing evidence',
      exact: true,
    })
    .click();
  await expect(
    page.getByRole('dialog', { name: 'Evidence library' }).locator('blockquote'),
  ).toHaveText(demoProject.evidence.find((e) => e.id === 'OL-04')!.excerpt);
  await page.keyboard.press('Escape');
  await page.getByLabel('Gap state', { exact: true }).selectOption('unknown');
  await expect(page.locator('.gap-record')).toHaveCount(4);
});

test('phone touch reading and next-story navigation retain assumptions and readable viewport position', async ({
  browser,
}) => {
  const context = await browser.newContext({
    baseURL: 'http://127.0.0.1:3000',
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  });
  try {
    const page = await context.newPage();
    await openProject(page);
    await page.getByRole('button', { name: 'Enter reading mode', exact: true }).tap();
    await page
      .getByRole('combobox', { name: 'Choose opportunity story', exact: true })
      .selectOption('RC-OP-02');
    await page.getByRole('button', { name: 'Next opportunity', exact: true }).tap();
    await expect(page.locator('#strategy-story-title')).toHaveText(
      commerceProject.opportunities[2].title,
    );
    await expect(page.locator('#strategy-story-title')).toBeFocused();
    expect(
      await page.locator('#strategy-story-title').evaluate((e) => e.getBoundingClientRect().top),
    ).toBeGreaterThanOrEqual(0);
    await expect(page.locator('.story-assumption p')).toHaveText(
      commerceProject.opportunities[2].assumption,
    );
    await page.getByRole('button', { name: 'Inspect this strategy’s evidence', exact: true }).tap();
    const dialog = page.getByRole('dialog', { name: 'Evidence library' });
    expect(await dialog.evaluate((e) => e.matches(':modal'))).toBe(true);
    await dialog.getByRole('button', { name: 'Close evidence viewer' }).tap();
    await page.getByRole('button', { name: 'Exit reading mode', exact: true }).tap();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  } finally {
    await context.close();
  }
});

test('normal and reading stories pass configured accessibility with expanded source and validation details', async ({
  page,
}) => {
  test.setTimeout(120000);
  for (const route of ['opportunities', 'recommendations']) {
    await openProject(page, route);
    await page.locator('.source-context summary').click();
    if (route === 'recommendations') await page.locator('.action-validation summary').click();
    for (const reading of [false, true]) {
      if (reading)
        await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect(
        audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
      ).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    }
  }
});

test('reading and selection never narrow or alter the full original exported report', async ({
  page,
}) => {
  await openProject(page, 'opportunities', 'demo');
  const downloadText = async () => {
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export demo', exact: true }).click();
    const download = await pending;
    const stream = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
    return Buffer.concat(chunks).toString();
  };
  const before = await downloadText();
  await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
  await page
    .getByRole('combobox', { name: 'Choose opportunity story', exact: true })
    .selectOption('OP-03');
  const after = await downloadText();
  expect(after).toBe(before);
  expect(after).toBe(demoReport(demoProject));
  expect(after).toContain('Conflicting availability statements');
  expect(after).toContain('## GTM recommendations');
});

test('320px pagination wraps long labels in normal and reading modes and focuses a visible headline', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 844 });
  for (const route of ['opportunities', 'recommendations']) {
    await openProject(page, route);
    if (route === 'recommendations') await page.locator('.action-validation summary').click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    const noun = route === 'opportunities' ? 'opportunity' : 'recommendation';
    await page.getByRole('button', { name: `Next ${noun}`, exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#strategy-story-title')).toBeFocused();
    const y = await page
      .locator('#strategy-story-title')
      .evaluate((e) => e.getBoundingClientRect().top);
    expect(y).toBeGreaterThanOrEqual(80);
    expect(y).toBeLessThan(844);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  }
});
