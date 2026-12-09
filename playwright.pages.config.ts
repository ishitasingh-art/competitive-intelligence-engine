import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests/pages',
  outputDir: './test-results/pages',
  fullyParallel: true,
  retries: 0,
  timeout: 45000,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:3001/competitive-intelligence-engine/',
    trace: 'retain-on-failure',
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined },
  },
  projects: [
    {
      name: 'pages-desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } },
    },
    { name: 'pages-mobile', use: { ...devices['Pixel 7'], defaultBrowserType: 'chromium' } },
  ],
  webServer: {
    command: 'npm run preview:pages -- --host 127.0.0.1 --strictPort',
    url: 'http://127.0.0.1:3001/competitive-intelligence-engine/',
    reuseExistingServer: false,
  },
});
