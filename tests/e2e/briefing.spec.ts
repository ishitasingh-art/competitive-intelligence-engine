import { expect, test } from '@playwright/test';
import { commerceProject } from '../../src/data/commerce';

async function research(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
}

test('briefing foregrounds an existing finding, supports selection and retains the summary', async ({
  page,
}) => {
  await research(page);
  const headline = page.locator('.briefing-headline');
  await expect(headline).toHaveText(commerceProject.overviewInsights![0].title);
  const top = await headline.evaluate((e) => e.getBoundingClientRect().top);
  expect(top).toBeLessThan(page.viewportSize()!.height);
  const group = page.getByRole('group', { name: 'Select briefing finding' });
  await group
    .getByRole('button', { name: commerceProject.overviewInsights![1].title, exact: true })
    .focus();
  await page.keyboard.press('Enter');
  await expect(headline).toHaveText(commerceProject.overviewInsights![1].title);
  await expect(page.locator('.briefing-deck')).toHaveText(
    commerceProject.overviewInsights![1].body,
  );
  await expect(group.locator('[aria-pressed="true"]')).toHaveCount(1);
  await page.locator('.briefing-summary summary').click();
  await expect(page.getByText(commerceProject.summary, { exact: true })).toBeVisible();
});

test('source explorer uses nonmodal desktop and modal mobile semantics and restores focus', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await research(page);
  const trigger = page.locator('.briefing-proof .source-button');
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  await expect(dialog).toBeVisible();
  const modal = page.viewportSize()!.width < 1100;
  expect(await dialog.evaluate((e) => e.matches(':modal'))).toBe(modal);
  expect(await dialog.evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
  await expect(dialog.getByRole('button', { name: 'Close evidence viewer' })).toBeFocused();
  if (!modal) {
    await trigger.focus();
    await expect(trigger).toBeFocused();
    await dialog.getByRole('textbox').focus();
  } else {
    await trigger.evaluate((e: HTMLElement) => e.focus());
    expect(await dialog.evaluate((e) => e.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test('grouped evidence and exact excerpts stay scoped while finding selection updates context', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await research(page);
  await page.locator('.briefing-proof .source-button').click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  const search = dialog.getByRole('textbox', { name: 'Search researched evidence' });
  await search.fill('missing-record-999');
  await expect(dialog.getByRole('heading', { name: 'No matching evidence' })).toBeVisible();
  await dialog.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await page
    .getByRole('group', { name: 'Select briefing finding' })
    .getByRole('button', { name: commerceProject.overviewInsights![1].title, exact: true })
    .click();
  await expect.poll(() => dialog.evaluate((element) => element.scrollTop)).toBe(0);
  await expect(search).toHaveValue('');
  await expect(dialog.getByText('4 SOURCE RECORDS', { exact: true })).toBeVisible();
  await expect(dialog.getByRole('button', { name: /SP-03/ })).toBeVisible();
  await expect(dialog.getByRole('button', { name: /SP-01/ })).toHaveCount(0);
  const expected = commerceProject.evidence.find((e) => e.id === 'SF-01')!;
  await expect(dialog.locator('blockquote')).toHaveText(expected.excerpt);
  await page
    .getByRole('group', { name: 'Select briefing finding' })
    .getByRole('button', { name: commerceProject.overviewInsights![0].title, exact: true })
    .click();
  await expect(search).toHaveValue('');
  await expect(dialog.getByRole('button', { name: /SP-01/ })).toBeVisible();
  await expect(
    dialog.getByText('Public source · Not human-verified', { exact: true }),
  ).toBeVisible();
});

test('open explorer preserves query and keyboard focus across modal breakpoint changes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await research(page);
  await page.getByRole('button', { name: 'Evidence library', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  const input = dialog.getByRole('textbox');
  await input.fill('Salesforce');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(dialog).toHaveAttribute('aria-modal', 'true');
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('Salesforce');
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(dialog).not.toHaveAttribute('aria-modal', 'true');
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('Salesforce');
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
});

test('project and hash changes clear stale evidence and preserve route focus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await research(page);
  await page.locator('.briefing-proof .source-button').click();
  await page.getByRole('combobox', { name: 'Select project' }).selectOption('demo');
  await expect(page.getByRole('dialog', { name: 'Evidence library' })).not.toBeVisible();
  await expect(page.locator('.briefing-headline')).toHaveText(
    'Enterprise depth is a real evaluation question',
  );
  await page.locator('.briefing-proof .source-button').click();
  await page.evaluate(() => {
    window.location.hash = '/benchmarking';
  });
  await expect(
    page.getByRole('heading', { name: 'Competitor Benchmarking', exact: true }),
  ).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Evidence library' })).not.toBeVisible();
  await expect(page.locator('main')).toBeFocused();
});

test('evidence usage is an explicit citation index and includes the selected briefing', async ({
  page,
}) => {
  await research(page);
  await page.locator('.briefing-proof .source-button').click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  await expect(dialog.locator('.usage-list')).toContainText(
    commerceProject.overviewInsights![0].title,
  );
  await expect(dialog.locator('.usage-list')).not.toContainText('Sales interpretation');
  await expect(dialog.getByText('These records cite this source.', { exact: false })).toBeVisible();
  await expect(dialog.locator('blockquote')).toHaveText(
    commerceProject.evidence.find((e) => e.id === 'SF-01')!.excerpt,
  );
  await dialog.getByRole('button', { name: /SP-01/ }).click();
  await expect(dialog.locator('.usage-list')).toContainText('Sales interpretation');
});

// A new selection must not be closed by the previous source's delayed dismissal.
test('a fresh source scope supersedes an in-progress close transition', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await research(page);
  await page.locator('.briefing-proof .source-button').click();
  const dialog = page.getByRole('dialog', { name: 'Evidence library' });
  // Queue both real click handlers in one browser task so a slow test host
  // cannot let the 140ms close deadline expire before the new request exists.
  await page.evaluate((title) => {
    document.querySelector<HTMLButtonElement>('[aria-label="Close evidence viewer"]')!.click();
    Array.from(document.querySelectorAll<HTMLButtonElement>('.briefing-choices button'))
      .find((button) => button.textContent?.includes(title))!
      .click();
  }, commerceProject.overviewInsights![1].title);
  await page.waitForTimeout(250);
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: /SP-03/ })).toBeVisible();
  await expect(dialog).not.toHaveClass(/is-closing/);
});
