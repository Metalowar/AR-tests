import type { Locator, Page } from '@playwright/test';

export class ProductPage {
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;
  readonly backToProductsButton: Locator;
  readonly cartLink: Locator;

  constructor(readonly page: Page) {
    this.name = page.locator('[data-test="inventory-item-name"]');
    this.description = page.locator('[data-test="inventory-item-desc"]');
    this.price = page.locator('[data-test="inventory-item-price"]');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart', exact: true });
    this.removeButton = page.getByRole('button', { name: 'Remove', exact: true });
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async clickAddToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async clickRemove(): Promise<void> {
    await this.removeButton.click();
  }

  async clickBackToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }

  async clickCart(): Promise<void> {
    await this.cartLink.click();
  }
}
