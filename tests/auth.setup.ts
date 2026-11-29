import { expect, test as setup } from '@playwright/test';
import { AuthPage } from '../page-objects/auth.page';
import { getCredentials } from './support/credentials';

setup('sign in to SauceDemo', async ({ page }) => {
  const credentials = getCredentials();
  const authPage = new AuthPage(page);
  await page.goto('/');
  await authPage.submitLogin(credentials);
  await expect(page).toHaveURL(/\/inventory\.html$/);

  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
