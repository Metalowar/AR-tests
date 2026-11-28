import type { Locator, Page } from '@playwright/test';

export class CatalogPage {
  readonly title: Locator;
  readonly productCards: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.productCards = page.locator('[data-test="inventory-list"] [data-test="inventory-item"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = this.cartLink.locator('[data-test="shopping-cart-badge"]');
  }

  productCard(productName: string): Locator {
    return this.productCards.filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  async clickProduct(productName: string): Promise<void> {
    await this.productCard(productName).locator('[data-test="inventory-item-name"]').click();
  }

  async clickAddToCart(productName: string): Promise<void> {
    await this.productCard(productName)
      .getByRole('button', { name: 'Add to cart', exact: true })
      .click();
  }

  async clickRemove(productName: string): Promise<void> {
    await this.productCard(productName)
      .getByRole('button', { name: 'Remove', exact: true })
      .click();
  }

  async clickCart(): Promise<void> {
    await this.cartLink.click();
  }
}
