const { defineConfig } = require('@playwright/test');

const port = 18080;
process.env.E2E_PORT = String(port);

module.exports = defineConfig({
  testDir: 'e2e',
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'line' : 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'auth', testMatch: 'auth.spec.js' },
    {
      name: 'app',
      testIgnore: 'auth.spec.js',
      dependencies: ['auth'],
      use: { storageState: 'test-results/admin.json' },
    },
  ],
  webServer: {
    command: 'node e2e/server.js',
    url: `http://127.0.0.1:${port}`,
    timeout: 120_000,
    reuseExistingServer: false,
  },
});
