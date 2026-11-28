import type { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly confirmationHeading: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.confirmationHeading = page.locator('[data-test="complete-header"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async clickBackHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
