import 'dotenv/config';
import { env } from 'node:process';
import { expect, test } from '@playwright/test';
import { AuthPage } from '../page-objects/auth.page';
import { CatalogPage } from '../page-objects/catalog.page';

test.use({ storageState: { cookies: [], origins: [] } });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('rejects empty credentials', async ({ page }) => {
  const authPage = new AuthPage(page);

  await authPage.clickLogin();

  await expect(authPage.errorMessage).toContainText('Username is required');
});

test('rejects invalid credentials', async ({ page }) => {
  const authPage = new AuthPage(page);

  await authPage.usernameInput.fill('invalid_user');
  await authPage.passwordInput.fill('invalid_password');
  await authPage.clickLogin();

  await expect(authPage.errorMessage).toContainText(
    'Username and password do not match any user in this service',
  );
});

test('signs in with valid credentials', async ({ page }) => {
  const { LOGIN: username, PASSWORD: password } = env;
  if (!username || !password) {
    throw new Error('Set LOGIN and PASSWORD in .env.');
  }

  const authPage = new AuthPage(page);
  const catalogPage = new CatalogPage(page);

  await authPage.usernameInput.fill(username);
  await authPage.passwordInput.fill(password);
  await authPage.clickLogin();

  await expect(page).toHaveURL('/inventory.html');
  await expect(catalogPage.title).toHaveText('Products');
});
