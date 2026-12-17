import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { commerceProject } from '../../src/data/commerce';
import { demoProject } from '../../src/data/demo';
import { demoReport } from '../../src/lib/analysis';
import { chapters } from '../../src/components/presentation/chapters';
async function open(page: Page, project = 'research', route = 'positioning') {
  await page.goto('/#/' + route);
  await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
  await page.getByRole('combobox', { name: 'Select project', exact: true }).selectOption(project);
  await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
  await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[0]);
}
async function chapter(page: Page, index: number) {
  const compact = page.getByRole('combobox', { name: 'Jump to chapter', exact: true });
  if (await compact.isVisible()) await compact.selectOption(String(index));
  else await page.locator('.presentation-chapters button').nth(index).click();
  await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[index]);
}

test('presentation exit restores the original route, selected company, disclosure, scroll and focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#/positioning');
  await page
    .getByRole('combobox', { name: 'Select project', exact: true })
    .selectOption('research');
  await page
    .getByRole('group', { name: 'Competitor list alternative' })
    .getByRole('button', { name: 'Adobe Commerce', exact: true })
    .click();
  await page.locator('.dna-limitations summary').click();
  const trigger = page.getByRole('button', { name: 'Present intelligence', exact: true });
  await trigger.focus();
  const scroll = await page.evaluate(() => scrollY);
  await trigger.press('Enter');
  await expect(page.locator('.app-shell')).toBeHidden();
  await chapter(page, 4);
  await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
  await expect(trigger).toBeFocused();
  await expect(page).toHaveURL(/#\/positioning$/);
  await expect(page.locator('#dna-company')).toHaveText('Adobe Commerce');
  await expect(page.locator('.dna-limitations')).toHaveAttribute('open', '');
  expect(await page.evaluate(() => scrollY)).toBeCloseTo(scroll, 0);
});

test('six chapters support bounded previous/next, direct navigation and focused keyboard selection', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await open(page);
  await expect(page.getByRole('button', { name: 'Previous chapter', exact: true })).toBeDisabled();
  await page.locator('.presentation-chapters button').first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[1]);
  await expect(page.locator('#presentation-chapter-title')).toBeFocused();
  await page.locator('.presentation-chapters button').nth(1).focus();
  await page.keyboard.press('End');
  await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[5]);
  await expect(page.getByRole('button', { name: 'Next chapter', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Previous chapter', exact: true }).click();
  await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[4]);
  await expect(page.locator('.presentation-pacing')).toContainText('Not research completion');
  await chapter(page, 0);
  await page.getByRole('button', { name: 'Next chapter', exact: true }).click();
  await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[1]);
});

test('every chapter retains accessible citations and exact source inspection without losing its position', async ({
  page,
}) => {
  test.setTimeout(90000);
  await open(page);
  for (let index = 0; index < 6; index++) {
    await chapter(page, index);
    const citation = page
      .locator('.presentation-chapter-content .source-button')
      .filter({ visible: true })
      .first();
    await citation.click();
    const dialog = page.getByRole('dialog', { name: 'Evidence library', exact: true });
    await expect(dialog).toBeVisible();
    const quote = await dialog.locator('blockquote').textContent();
    expect(commerceProject.evidence.some((e) => e.excerpt === quote)).toBe(true);
    await expect(dialog).toContainText('Not human-verified');
    const links = dialog.locator('a[target="_blank"]');
    for (const link of await links.all())
      expect(await link.getAttribute('rel')).toContain('noreferrer');
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(citation).toBeFocused();
    await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[index]);
  }
});

test('presentation-only project switching resets chapter and sources, then restores the workspace project', async ({
  page,
}) => {
  await open(page);
  await chapter(page, 4);
  if ((await page.viewportSize())!.width >= 1100)
    await page
      .locator('.presentation-chapter-content .source-button')
      .filter({ visible: true })
      .first()
      .click();
  await page
    .getByRole('combobox', { name: 'Presentation project', exact: true })
    .selectOption('demo');
  await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[0]);
  await expect(page.locator('.presentation-trust')).toContainText('Entirely synthetic');
  await expect(page.locator('.presentation-root dialog[open]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Inspect lead finding sources', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library', exact: true });
  await expect(dialog).toContainText('Entirely synthetic');
  await expect(dialog).not.toContainText('SF-01');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
  await expect(page.getByRole('combobox', { name: 'Select project', exact: true })).toHaveValue(
    'research',
  );
});

test('opportunity and GTM selections retain original uncertainty, audience, experiments and export content', async ({
  page,
}) => {
  test.setTimeout(90000);
  await open(page);
  await chapter(page, 3);
  for (const record of commerceProject.opportunities) {
    await page.getByLabel('Opportunity to present', { exact: true }).selectOption(record.id);
    const article = page.locator('.presentation-chapter-content');
    for (const text of [
      record.title,
      record.assumption,
      record.validation,
      record.confidenceRationale,
    ])
      await expect(article).toContainText(text);
  }
  await chapter(page, 4);
  for (const record of commerceProject.recommendations) {
    await page.getByLabel('Recommendation to present', { exact: true }).selectOption(record.id);
    const article = page.locator('.presentation-chapter-content');
    for (const text of [
      record.action,
      record.rationale,
      record.experiment,
      record.metric,
      record.targetAudience!,
    ])
      await expect(article).toContainText(text);
  }
  await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Export case study', exact: true }).click(),
  ]);
  const stream = await download.createReadStream();
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  expect(Buffer.concat(chunks).toString()).toBe(demoReport(commerceProject));
});

test('research boundaries preserve unknowns, the original synthetic conflict and lack of citations', async ({
  page,
}) => {
  await open(page, 'demo');
  await chapter(page, 5);
  await expect(page.locator('.presentation-gaps > li')).toHaveCount(5);
  await expect(page.locator('.presentation-gaps')).toContainText(
    'Conflicting availability statements',
  );
  await expect(page.locator('.presentation-gaps')).toContainText('No supporting evidence');
  const conflict = page
    .locator('.presentation-gaps > li')
    .filter({ hasText: 'Conflicting availability statements' });
  await conflict.getByRole('button').click();
  await expect(page.getByRole('dialog').locator('blockquote')).toHaveText(
    demoProject.evidence.find((e) => e.id === 'OL-04')!.excerpt,
  );
  await page.keyboard.press('Escape');
  await page
    .getByRole('combobox', { name: 'Presentation project', exact: true })
    .selectOption('research');
  await chapter(page, 5);
  for (const text of commerceProject.researchLimitations!)
    await expect(page.locator('.presentation-boundaries')).toContainText(text);
});

test('reduced motion and Escape respect evidence dismissal before presentation exit', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page);
  await page.getByRole('button', { name: 'Inspect lead finding sources', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.presentation-root')).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Inspect lead finding sources', exact: true }),
  ).toBeFocused();
  expect(
    await page
      .locator('.presentation-main')
      .evaluate((e) => getComputedStyle(e).transitionDuration),
  ).toBe('0s');
  await page.keyboard.press('Escape');
  await expect(page.locator('.presentation-root')).toHaveCount(0);
});

test('an open workspace explorer retains its query and selected scope through presentation suspension', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#/positioning');
  await page
    .getByRole('combobox', { name: 'Select project', exact: true })
    .selectOption('research');
  await page
    .getByRole('button', { name: 'Inspect Salesforce Commerce Cloud sources', exact: true })
    .click();
  await page.getByRole('textbox', { name: 'Search researched evidence' }).fill('SF-03');
  await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
  await page.getByRole('button', { name: 'Inspect lead finding sources', exact: true }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Search researched evidence' })).toHaveValue(
    'SF-03',
  );
  await expect(page.getByRole('dialog').locator('blockquote')).toHaveText(
    commerceProject.evidence.find((e) => e.id === 'SF-03')!.excerpt,
  );
});

test('all chapter layouts and the source inspector pass configured accessibility at narrow and wide sizes', async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page);
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    for (let index = 0; index < 6; index++) {
      await chapter(page, index);
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect(
        result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
      ).toEqual([]);
      expect(
        result.incomplete
          .filter((v) => v.id === 'color-contrast')
          .map((v) => v.nodes.map((n) => n.target)),
      ).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    }
    await page.getByRole('button', { name: 'All project sources', exact: true }).click();
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(result.violations.map((v) => v.id)).toEqual([]);
    await page.keyboard.press('Escape');
  }
});

test('touch chapter controls work in a short viewport and unsaved AI inputs survive the round trip', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3000/#/ai-workspace');
  await page.getByLabel('Product name', { exact: true }).fill('Unsaved presentation test');
  await page.getByRole('combobox', { name: 'Select project', exact: true }).selectOption('demo');
  await page.getByRole('button', { name: 'Present intelligence', exact: true }).tap();
  await page.getByRole('button', { name: 'Next chapter', exact: true }).tap();
  await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[1]);
  await page.setViewportSize({ width: 360, height: 228 });
  await chapter(page, 3);
  await expect(page.locator('#presentation-chapter-title')).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  await page.getByRole('button', { name: 'Exit presentation', exact: true }).tap();
  await page.getByRole('combobox', { name: 'Select project', exact: true }).selectOption('ai');
  await expect(page.getByLabel('Product name', { exact: true })).toHaveValue(
    'Unsaved presentation test',
  );
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  await context.close();
});

test('native route navigation leaves presentation and focuses the requested workspace module', async ({
  page,
}) => {
  await open(page);
  await page.evaluate(() => {
    window.location.hash = '/benchmarking';
  });
  await expect(page.locator('.presentation-root')).toHaveCount(0);
  await expect(page.locator('#main-content')).toBeFocused();
  await expect(
    page.getByRole('heading', { name: 'Competitor Benchmarking', exact: true }),
  ).toBeVisible();
});

test('desktop source inspection leaves the exit control unobscured and directly usable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await open(page);
  await page.getByRole('button', { name: 'Inspect lead finding sources', exact: true }).click();
  const exit = page.getByRole('button', { name: 'Exit presentation', exact: true });
  expect(
    await exit.evaluate((e) => {
      const b = e.getBoundingClientRect();
      return (
        document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)?.closest('button') ===
        e
      );
    }),
  ).toBe(true);
  await exit.click();
  await expect(page.locator('.presentation-root')).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'Present intelligence', exact: true }),
  ).toBeFocused();
});

test('a failed optional presentation chunk preserves the workspace and unsaved inputs', async ({
  page,
}) => {
  await page.goto('/#/ai-workspace');
  await page.getByLabel('Product name', { exact: true }).fill('Keep this unsaved context');
  await page
    .getByRole('combobox', { name: 'Select project', exact: true })
    .selectOption('research');
  await page.route('**/src/components/presentation/PresentationMode.tsx*', (route) =>
    route.abort(),
  );
  await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
  await expect(
    page.getByRole('alert', { name: 'Presentation unavailable', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Return to workspace', exact: true }).click();
  await expect(
    page.getByRole('button', { name: 'Present intelligence', exact: true }),
  ).toBeFocused();
  await expect(page.getByRole('combobox', { name: 'Select project', exact: true })).toHaveValue(
    'research',
  );
  await page.getByRole('combobox', { name: 'Select project', exact: true }).selectOption('ai');
  await expect(page.getByLabel('Product name', { exact: true })).toHaveValue(
    'Keep this unsaved context',
  );
});
