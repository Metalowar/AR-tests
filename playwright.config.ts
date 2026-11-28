import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    browserName: 'chromium',
    baseURL: 'https://www.saucedemo.com',
  },
  projects: [
    {
      name: 'auth',
      testMatch: 'auth.setup.ts',
    },
    {
      name: 'chromium',
      dependencies: ['auth'],
      use: {
        storageState: 'playwright/.auth/user.json',
      },
    },
  ],
});
