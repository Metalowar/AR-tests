import type { Locator, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly orderItems: Locator;
  readonly orderTotal: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    this.orderItems = page.locator('[data-test="cart-list"] [data-test="inventory-item"]');
    this.orderTotal = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
  }

  async clickFinish(): Promise<void> {
    await this.finishButton.click();
  }
}
