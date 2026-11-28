import { defineConfig } from '@playwright/test';

const uiProject = {
  testDir: './tests',
  use: {
    browserName: 'chromium',
    baseURL: 'https://www.saucedemo.com',
  },
} as const;

export default defineConfig({
  outputDir: './test-results/ui',
  projects: [
    {
      ...uiProject,
      name: 'auth',
      testMatch: 'auth.setup.ts',
    },
    {
      ...uiProject,
      name: 'chromium',
      dependencies: ['auth'],
      use: {
        ...uiProject.use,
        storageState: 'playwright/.auth/user.json',
      },
    },
    {
      name: 'api',
      default: false,
      testDir: './api-tests',
      outputDir: './test-results/api',
      use: {
        baseURL: process.env.BOOKER_BASE_URL ?? 'https://restful-booker.herokuapp.com',
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});
