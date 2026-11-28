import 'dotenv/config';
import { env } from 'node:process';
import { expect, test as setup } from '@playwright/test';
import { AuthPage } from '../page-objects/auth.page';

setup('sign in to SauceDemo', async ({ page }) => {
  const { LOGIN: username, PASSWORD: password } = env;
  if (!username || !password) {
    throw new Error('Set LOGIN and PASSWORD in .env.');
  }

  const authPage = new AuthPage(page);
  await page.goto('/');
  await authPage.usernameInput.fill(username);
  await authPage.passwordInput.fill(password);
  await authPage.clickLogin();
  await expect(page).toHaveURL(/\/inventory\.html$/);

  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
