import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/e2e',
  testMatch: 'release-readiness.spec.ts',
  outputDir: './test-results/release',
  fullyParallel: false,
  retries: 0,
  timeout: 60000,
  reporter: [['list'], ['json', { outputFile: 'work/phase7/compatibility-results.json' }]],
  use: {
    baseURL: 'http://127.0.0.1:3015/competitive-intelligence-engine/',
    trace: 'retain-on-failure',
    reducedMotion: 'reduce',
  },
  projects: (['chromium', 'firefox', 'webkit'] as const).flatMap((engine) =>
    (['wide', 'compact'] as const).map((size) => ({
      name: `${engine}-${size}`,
      use: {
        browserName: engine,
        viewport: { width: size === 'wide' ? 1440 : 390, height: 1000 },
        launchOptions:
          engine === 'chromium'
            ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined }
            : {},
      },
    })),
  ),
  webServer: {
    command: 'npm run preview:pages -- --host 127.0.0.1 --port 3015 --strictPort',
    url: 'http://127.0.0.1:3015/competitive-intelligence-engine/',
    reuseExistingServer: false,
  },
});
