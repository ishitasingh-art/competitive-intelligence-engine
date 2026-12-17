import { test, expect } from '@playwright/test';
import { chapters } from '../../src/components/presentation/chapters';

test('public presentation lazily opens every chapter, inspects local sources and returns without a backend', async ({
  page,
}) => {
  test.setTimeout(90000);
  const external: string[] = [];
  const errors: string[] = [];
  const onDemand: string[] = [];
  page.on('request', (r) => {
    if (r.url().includes('PresentationMode-')) onDemand.push(r.url());
    if (!['127.0.0.1', 'localhost'].includes(new URL(r.url()).hostname)) external.push(r.url());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('./#/overview');
  await page
    .getByRole('combobox', { name: 'Select project', exact: true })
    .selectOption('research');
  expect(onDemand).toEqual([]);
  await page.getByRole('button', { name: 'Present intelligence', exact: true }).click();
  await page.locator('#presentation-chapter-title').waitFor();
  expect(onDemand.length).toBeGreaterThanOrEqual(2);
  for (let index = 0; index < 6; index++) {
    const compact = page.getByRole('combobox', { name: 'Jump to chapter', exact: true });
    if (await compact.isVisible()) await compact.selectOption(String(index));
    else await page.locator('.presentation-chapters button').nth(index).click();
    await expect(page.locator('#presentation-chapter-title')).toHaveText(chapters[index]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    await page
      .locator('.presentation-chapter-content .source-button')
      .filter({ visible: true })
      .first()
      .click();
    await expect(
      page.getByRole('dialog', { name: 'Evidence library', exact: true }).locator('blockquote'),
    ).not.toBeEmpty();
    await expect(page.getByRole('dialog', { name: 'Evidence library', exact: true })).toContainText(
      'Not human-verified',
    );
    await page.keyboard.press('Escape');
  }
  await page.getByRole('button', { name: 'Exit presentation', exact: true }).click();
  await expect(
    page.getByRole('button', { name: 'Present intelligence', exact: true }),
  ).toBeFocused();
  await expect(page.getByRole('combobox', { name: 'Select project', exact: true })).toHaveValue(
    'research',
  );
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});
