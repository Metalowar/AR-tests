import type { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly confirmationHeading: Locator;

  constructor(page: Page) {
    this.confirmationHeading = page.locator('[data-test="complete-header"]');
  }
}
