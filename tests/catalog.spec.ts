import { expect, test } from '@playwright/test';
import { CartPage } from '../page-objects/cart.page';
import { CatalogPage } from '../page-objects/catalog.page';

test.beforeEach(async ({ page }) => {
  await page.goto('/inventory.html');
});

test('shows all catalog products', async ({ page }) => {
  const catalog = new CatalogPage(page);

  await expect(catalog.productCards.first()).toBeVisible();
  const productsLength = await catalog.productCards.count();
  await expect(productsLength).toBeGreaterThan(1);
  await expect(catalog.productCards.filter({ visible: false })).toHaveCount(0);
});

test('sorts products by name and price in both directions', async ({ page }) => {
  const catalog = new CatalogPage(page);
  await expect(catalog.productCards.nth(1)).toBeVisible();

  const names = await catalog.productNames.allTextContents();
  names.sort((left, right) => left.localeCompare(right));
  const firstName = names[0];
  const lastName = names[names.length - 1];

  const prices = await catalog.productPrices.allTextContents();
  prices.sort((left, right) => {
    const leftAmount = Number(left.replace(/[$,]/g, ''));
    const rightAmount = Number(right.replace(/[$,]/g, ''));
    return leftAmount - rightAmount;
  });
  const lowestPrice = prices[0];
  const highestPrice = prices[prices.length - 1];

  await catalog.sortDropdown.selectOption({ label: 'Name (Z to A)' });
  await expect(catalog.productNames.first()).toHaveText(lastName);
  await expect(catalog.productNames.last()).toHaveText(firstName);

  await catalog.sortDropdown.selectOption({ label: 'Name (A to Z)' });
  await expect(catalog.productNames.first()).toHaveText(firstName);
  await expect(catalog.productNames.last()).toHaveText(lastName);

  await catalog.sortDropdown.selectOption({ label: 'Price (low to high)' });
  await expect(catalog.productPrices.first()).toHaveText(lowestPrice);
  await expect(catalog.productPrices.last()).toHaveText(highestPrice);

  await catalog.sortDropdown.selectOption({ label: 'Price (high to low)' });
  await expect(catalog.productPrices.first()).toHaveText(highestPrice);
  await expect(catalog.productPrices.last()).toHaveText(lowestPrice);
});

test('shows Remove after a product is added', async ({ page }) => {
  const catalog = new CatalogPage(page);
  const productName = await catalog.productNames.first().innerText();
  const removeButton = catalog.removeButton(productName);

  await expect(removeButton).toBeHidden();
  await catalog.clickAddToCart(productName);
  await expect(removeButton).toBeVisible();
});

test('adds the selected product to the cart', async ({ page }) => {
  const catalog = new CatalogPage(page);
  const cart = new CartPage(page);
  const productName = await catalog.productNames.first().innerText();

  await catalog.clickAddToCart(productName);
  await expect(catalog.cartBadge).toHaveText('1');
  await catalog.clickCart();

  await expect(cart.cartItems).toHaveCount(1);
  await expect(cart.cartItem(productName)).toBeVisible();
});
