import { expect, test } from '@playwright/test';
import { AuthPage } from '../page-objects/auth.page';
import { CatalogPage } from '../page-objects/catalog.page';
import { getCredentials } from './support/credentials';

test.use({ storageState: { cookies: [], origins: [] } });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('rejects empty credentials', async ({ page }) => {
  const authPage = new AuthPage(page);

  await authPage.submitLogin({ username: '', password: '' });

  await expect(authPage.errorMessage).toContainText('Username is required');
});

test('rejects invalid credentials', async ({ page }) => {
  const authPage = new AuthPage(page);

  await authPage.submitLogin({ username: 'invalid_user', password: 'invalid_password' });

  await expect(authPage.errorMessage).toContainText(
    'Username and password do not match any user in this service',
  );
});

test('signs in with valid credentials', async ({ page }) => {
  const authPage = new AuthPage(page);
  const catalogPage = new CatalogPage(page);

  await authPage.submitLogin(getCredentials());

  await expect(page).toHaveURL('/inventory.html');
  await expect(catalogPage.title).toHaveText('Products');
});
