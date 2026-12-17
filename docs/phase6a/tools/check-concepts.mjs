/* global process, console, document, innerWidth, URL */
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
fs.mkdirSync('work/phase6a', { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const output = [];
for (const mode of ['editorial', 'lab', 'cinematic']) {
  for (const mobile of [false, true]) {
    const context = await browser.newContext({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const errors = [],
      requests = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('request', (r) => {
      if (!['127.0.0.1', 'localhost'].includes(new URL(r.url()).hostname)) requests.push(r.url());
    });
    await page.goto(`http://127.0.0.1:3003/prototypes/${mode}.html`);
    await page.locator('button.citation').first().waitFor();
    const metrics = await page.evaluate(() => ({
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
      h1Top: document.querySelector('h1').getBoundingClientRect().top,
      h1Bottom: document.querySelector('h1').getBoundingClientRect().bottom,
    }));
    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    await page.screenshot({
      path: `docs/phase6a/prototypes/${mode}-${mobile ? 'mobile' : 'desktop'}.png`,
      fullPage: true,
    });
    const trigger = page.locator('button.citation').first();
    await trigger.click();
    await page.locator('#evidence[open]').waitFor();
    const sourceAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    if (!mobile)
      await page.screenshot({
        path: `docs/phase6a/prototypes/${mode}-evidence-desktop.png`,
        fullPage: true,
      });
    await page.keyboard.press('Escape');
    const restored = await trigger.evaluate((b) => b === document.activeElement);
    let interaction;
    if (mode === 'lab') {
      await page.getByRole('button', { name: 'Adobe Commerce', exact: true }).click();
      await page.getByLabel('Only unknown or conflicting fields').check();
      interaction = {
        selected: await page.locator('#dna-title').innerText(),
        filteredClaims: await page.locator('.claims>div').count(),
      };
    } else if (mode === 'cinematic') {
      const first = await page.locator('h1').innerText();
      await page.getByRole('button', { name: 'Next finding →' }).click();
      interaction = { chapterChanged: first !== (await page.locator('h1').innerText()) };
    } else {
      await page.getByRole('button', { name: 'Enter reading mode', exact: true }).click();
      interaction = {
        reading: await page.locator('body').evaluate((b) => b.classList.contains('reading')),
      };
    }
    output.push({
      mode,
      mobile,
      ...metrics,
      violations: axe.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
        impact: v.impact,
      })),
      sourceViolations: sourceAxe.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
      focusRestored: restored,
      interaction,
      errors,
      externalRequests: requests,
    });
    await context.close();
  }
}
await browser.close();
fs.writeFileSync('work/phase6a/concept-qa.json', JSON.stringify(output, null, 2));
console.log(JSON.stringify(output, null, 2));
