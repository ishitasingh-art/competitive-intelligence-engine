import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {
  blankDraft,
  exportDraft,
  type WorkspaceDraft,
  DRAFT_STORAGE_KEY,
} from '../../src/lib/ai/draft';
import { liveRequest, liveResult } from '../helpers/live-fixture';
import { LIVE_MODEL } from '../../src/lib/ai/live-contract';
const status = {
  available: true,
  reason: 'Mocked backend for browser verification. No real provider is connected.',
  model: LIVE_MODEL,
  priceReviewed: '2026-12-09',
  priceExpires: '2027-01-08',
  maxInputTokens: 20000,
  maxOutputTokens: 8000,
  perRunLimitUsd: 0.01,
  worstCaseReservationUsd: 0.008,
  requestsPerMinute: 3,
  concurrency: 1,
  usage: {
    month: '2026-12',
    accountedUsd: 0.00014,
    uncertainOrReservedUsd: 0,
    monthlyLimitUsd: 1,
    remainingUsd: 0.99986,
    active: 0,
  },
};
function draft(): WorkspaceDraft {
  const r = liveRequest();
  return { ...blankDraft(), project: r.project, evidence: r.evidence, step: 1 };
}
async function restore(page: Page, d = draft()) {
  await page.goto('/#/ai-workspace');
  await page.getByText('Local draft saving and complete backup', { exact: true }).click();
  await page.getByLabel('Import complete draft JSON', { exact: true }).setInputFiles({
    name: 'draft.json',
    mimeType: 'application/json',
    buffer: Buffer.from(exportDraft(d)),
  });
  await expect(page.getByRole('button', { name: 'Review EV-001', exact: true })).toBeVisible();
}
async function aiMode(page: Page) {
  await page
    .getByRole('combobox', { name: 'Current analysis mode', exact: true })
    .selectOption('ai-generated');
  await page.getByRole('button', { name: 'Check backend & usage', exact: true }).click();
  await expect(page.getByText('Backend ready', { exact: true })).toBeVisible();
  await page.getByRole('checkbox', { name: /I understand that AI mode/ }).check();
}
test('complete draft export, deletion and import restore exact evidence and results', async ({
  page,
}) => {
  await restore(page);
  await page.getByRole('button', { name: 'Run simulated analysis', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export complete draft JSON', exact: true }).click();
  const download = await downloadPromise;
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const c of stream!) chunks.push(Buffer.from(c));
  const file = Buffer.concat(chunks);
  await page.getByRole('button', { name: 'Delete saved draft', exact: true }).click();
  await page.getByRole('button', { name: 'Delete local draft permanently', exact: true }).click();
  expect(await page.evaluate((k) => localStorage.getItem(k), DRAFT_STORAGE_KEY)).toBeNull();
  await page.reload();
  await expect(
    page.getByRole('button', { name: 'Create research project', exact: true }),
  ).toBeVisible();
  await page.getByText('Local draft saving and complete backup', { exact: true }).click();
  await page
    .getByLabel('Import complete draft JSON', { exact: true })
    .setInputFiles({ name: 'restored.json', mimeType: 'application/json', buffer: file });
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Inspect EV-001', exact: true }).first().click();
  await expect(page.getByRole('dialog')).toContainText(liveRequest().evidence[0].excerpt);
  await page.keyboard.press('Escape');
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
});
test('corrupt saved data is retained until explicit recovery; malformed imports do not replace it', async ({
  page,
}) => {
  await page.addInitScript((key) => localStorage.setItem(key, '{broken'), DRAFT_STORAGE_KEY);
  await page.goto('/#/ai-workspace');
  await expect(page.getByRole('alert').filter({ hasText: 'not been overwritten' })).toBeVisible();
  await page.getByText('Local draft saving and complete backup', { exact: true }).click();
  await page
    .getByLabel('Import complete draft JSON', { exact: true })
    .setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{') });
  await expect(page.getByRole('alert').filter({ hasText: 'not valid JSON' })).toBeVisible();
  expect(await page.evaluate((key) => localStorage.getItem(key), DRAFT_STORAGE_KEY)).toBe(
    '{broken',
  );
  await page.getByRole('button', { name: 'Delete saved draft', exact: true }).click();
  await page.getByRole('button', { name: 'Delete local draft permanently', exact: true }).click();
  expect(await page.evaluate((key) => localStorage.getItem(key), DRAFT_STORAGE_KEY)).toBeNull();
});
test('missing or disabled backend offers recovery to free simulation without paid requests', async ({
  page,
}) => {
  await page.route('**/api/ai/status', (r) =>
    r.fulfill({
      status: 200,
      json: {
        ...status,
        available: false,
        reason: 'Live AI is disabled pending explicit approval.',
      },
    }),
  );
  let calls = 0;
  await page.route('**/api/ai/analyze', (r) => {
    calls++;
    return r.abort();
  });
  await restore(page);
  await page
    .getByRole('combobox', { name: 'Current analysis mode', exact: true })
    .selectOption('ai-generated');
  await page.getByRole('button', { name: 'Check backend & usage', exact: true }).click();
  await expect(page.getByText('Live AI unavailable', { exact: true })).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Run AI-powered analysis', exact: true }),
  ).toBeDisabled();
  expect(calls).toBe(0);
  await page
    .getByRole('combobox', { name: 'Current analysis mode', exact: true })
    .selectOption('simulated');
  await page.getByRole('button', { name: 'Run simulated analysis', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
  expect(calls).toBe(0);
});
test('mocked live analysis shows labels, citations, usage, exports and restored results', async ({
  page,
}) => {
  await page.route('**/api/ai/status', (r) => r.fulfill({ json: status }));
  await page.route('**/api/ai/analyze', async (r) =>
    r.fulfill({
      json: {
        result: await liveResult(),
        model: LIVE_MODEL,
        runId: '71321801-413f-4f79-8712-2e9739d914d9',
        usage: { inputTokens: 100, outputTokens: 200, accountedUsd: 0.00014 },
      },
    }),
  );
  await restore(page);
  await aiMode(page);
  await page.getByRole('button', { name: 'Run AI-powered analysis', exact: true }).click();
  await expect(page.getByText('AI-GENERATED · Unverified', { exact: true })).toBeVisible();
  await expect(page.getByText(/Last run: 100 input tokens/)).toBeVisible();
  await page.getByRole('button', { name: 'Inspect EV-001', exact: true }).first().click();
  await expect(page.getByRole('dialog')).toContainText('Not human-reviewed');
  await page.keyboard.press('Escape');
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export AI JSON', exact: true }).click();
  expect((await pending).suggestedFilename()).toBe('marketlens-ai-analysis.json');
  await page.reload();
  await expect(page.getByText('AI-GENERATED · Unverified', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Edit evidence', exact: true }).click();
  await page.getByRole('button', { name: 'Remove EV-001', exact: true }).click();
  await page.getByRole('button', { name: '3. AI-powered analysis', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'No AI result yet', exact: true })).toBeVisible();
  const stored = await page.evaluate((key) => localStorage.getItem(key), DRAFT_STORAGE_KEY);
  expect(JSON.parse(stored!).result).toBeNull();
  expect(stored).not.toContain('OPENAI_API_KEY');
});
test('budget/provider errors are recoverable and never trigger automatic retries', async ({
  page,
}) => {
  await page.route('**/api/ai/status', (r) => r.fulfill({ json: status }));
  let calls = 0;
  await page.route('**/api/ai/analyze', (r) => {
    calls++;
    return r.fulfill({
      status: 429,
      json: {
        error: { code: 'BUDGET', message: 'Monthly budget exhausted. No provider call was made.' },
      },
    });
  });
  await restore(page);
  await aiMode(page);
  await page.getByRole('button', { name: 'Run AI-powered analysis', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('Monthly budget exhausted');
  expect(calls).toBe(1);
  await page
    .getByRole('combobox', { name: 'Current analysis mode', exact: true })
    .selectOption('simulated');
  await page.getByRole('button', { name: 'Run simulated analysis', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Competitive observations', exact: true }),
  ).toBeVisible();
  expect(calls).toBe(1);
});
test('forged live citations are rejected by the client response boundary', async ({ page }) => {
  await page.route('**/api/ai/status', (r) => r.fulfill({ json: status }));
  await page.route('**/api/ai/analyze', async (r) => {
    const result = await liveResult();
    result.observations[0].evidenceIds = ['EV-999'];
    return r.fulfill({
      json: {
        result,
        model: LIVE_MODEL,
        runId: '71321801-413f-4f79-8712-2e9739d914d9',
        usage: null,
      },
    });
  });
  await restore(page);
  await aiMode(page);
  await page.getByRole('button', { name: 'Run AI-powered analysis', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('invalid evidence reference');
  await expect(page.getByRole('heading', { name: 'No AI result yet', exact: true })).toBeVisible();
});
test('AI request cancellation clears loading without promising a refund', async ({ page }) => {
  await page.route('**/api/ai/status', (r) => r.fulfill({ json: status }));
  await page.route('**/api/ai/analyze', async (r) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await r
      .fulfill({
        status: 504,
        json: { error: { code: 'TIMEOUT', message: 'Provider deadline exceeded.' } },
      })
      .catch(() => undefined);
  });
  await restore(page);
  await aiMode(page);
  await page.getByRole('button', { name: 'Run AI-powered analysis', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Running AI-powered analysis…', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Stop AI request', exact: true }).click();
  await expect(
    page.getByText(/AI request stopped\. Provider cancellation is best effort/),
  ).toBeVisible();
});
test('AI mode controls and complete backup pass accessibility and narrow width checks', async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.route('**/api/ai/status', (r) => r.fulfill({ json: status }));
  await restore(page);
  await aiMode(page);
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
    [],
  );
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
});
