const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 90 * 1000,
  globalTimeout: 180 * 1000,
  reporter: [
    ['allure-playwright'],
    ['html'],
    ['list'],
  ],
  globalSetup: 'utils/GlobalSetup.js',
  testDir: './tests',
  workers: 1,
  retries: 0,
  use: {
    baseURL: 'https://blog.agibank.com.br/',
    headless: true,
    viewport: { width: 1366, height: 728 },
    actionTimeout: 30 * 1000,
    ignoreHTTPSErrors: true,
    video: 'off',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    extraHTTPHeaders: {
      'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8',
    },
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...require('@playwright/test').devices['Desktop Chrome'],
        channel: 'chrome'
      },
    },
    {
      name: 'firefox',
      use: { ...require('@playwright/test').devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...require('@playwright/test').devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: {
        ...require('@playwright/test').devices['Pixel 5'],
        channel: 'chrome'
      },
    },
    {
      name: 'Mobile Safari',
      use: { ...require('@playwright/test').devices['iPhone 12'] },
    },
  ],
});


