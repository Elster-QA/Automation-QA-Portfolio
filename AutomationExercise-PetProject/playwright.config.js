const path = require('path');
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  globalSetup: require.resolve('./utils/globalSetup.js'),
  timeout: 80000,
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: [
    ['list'],
    ['allure-playwright', {
    resultsDir: 'allure-results',
    detail: false,
    reportMatchers: true
}]
],

  use: {
    trace: 'on-first-retry',
    baseURL: 'https://automationexercise.com',
    ...devices['Desktop Chrome'],
    headless: true,
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
