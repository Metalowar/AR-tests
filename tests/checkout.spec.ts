import { expect, test } from '@playwright/test';
import { CartPage } from '../page-objects/cart.page';
import { CatalogPage } from '../page-objects/catalog.page';
import { CheckoutCompletePage } from '../page-objects/checkout-complete.page';
import { CheckoutInformationPage } from '../page-objects/checkout-information.page';
import { CheckoutOverviewPage } from '../page-objects/checkout-overview.page';

test('completes checkout from the catalog to order confirmation', async ({ page }) => {
  const catalog = new CatalogPage(page);
  const cart = new CartPage(page);
  const information = new CheckoutInformationPage(page);
  const overview = new CheckoutOverviewPage(page);
  const complete = new CheckoutCompletePage(page);

  await page.goto('/inventory.html');
  const productName = await catalog.productNames.first().innerText();
  const productPrice = await catalog.productPrices.first().innerText();

  await catalog.clickAddToCart(productName);
  await catalog.clickCart();
  await expect(cart.cartItem(productName)).toBeVisible();
  await cart.clickCheckout();

  await information.fillInformation({
    firstName: 'Demo',
    lastName: 'Tester',
    postalCode: '10001',
  });
  await information.clickContinue();

  await expect(overview.orderItems).toHaveCount(1);
  await expect(overview.orderItems).toContainText(productName);
  await expect(overview.orderSubtotal).toHaveText(`Item total: ${productPrice}`);

  const taxText = await overview.orderTax.innerText();
  const price = Number(productPrice.replace(/[$,]/g, ''));
  const tax = Number(taxText.replace(/^Tax:\s*\$/, '').replace(/,/g, ''));
  const expectedTotal = (price + tax).toFixed(2);
  await expect(overview.orderTotal).toHaveText(`Total: $${expectedTotal}`);
  await overview.clickFinish();

  await expect(page).toHaveURL('/checkout-complete.html');
  await expect(complete.confirmationHeading).toHaveText('Thank you for your order!');
});

// Позначив тест як "fail", бо він не проходить через помилку на тестовому сайті, де кнопка Checkout активна, коли кошик порожній.
test.fail('disables Checkout when the cart is empty', async ({ page }) => {
  const cart = new CartPage(page);

  await page.goto('/cart.html');

  await expect(cart.cartItems).toHaveCount(0);
  await expect(cart.checkoutButton).toBeVisible();
  await expect(cart.checkoutButton).toBeDisabled();
});
