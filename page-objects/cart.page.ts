import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(readonly page: Page) {
    this.cartItems = page.locator('[data-test="cart-list"] [data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  cartItem(productName: string): Locator {
    return this.cartItems.filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  async clickCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
