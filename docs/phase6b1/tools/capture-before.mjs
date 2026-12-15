/* global process */
import { chromium } from 'playwright';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 1440 ? 1000 : 844 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:3004/competitive-intelligence-engine/');
    await page.getByRole('button', { name: 'Evidence library', exact: true }).waitFor();
    await page.getByRole('combobox', { name: 'Select project' }).selectOption('research');
    await page.screenshot({ path: `docs/phase6b1/captures/before-briefing-viewport-${width}.png` });
    await page.getByRole('button', { name: 'Evidence library', exact: true }).click();
    await page.getByRole('dialog').getByRole('button', { name: /SF-01/ }).click();
    await page.screenshot({ path: `docs/phase6b1/captures/before-evidence-viewport-${width}.png` });
    await context.close();
  }
} finally {
  await browser.close();
}
