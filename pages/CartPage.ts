import { Page, Locator } from '@playwright/test'

export class CartPage {
  readonly page: Page
  readonly itemName: Locator
  readonly checkoutButton: Locator
  readonly continueShoppingButton: Locator

  constructor(page: Page) {
    this.page = page
    this.itemName = page.locator(
      '[data-test="cart-list"] [data-test="inventory-item-name"]',
    )
    this.checkoutButton = page.locator('[data-test="checkout"]')
    this.continueShoppingButton = page.locator(
      '[data-test="continue-shopping"]',
    )
  }

  async removeItem(productName: string) {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Remove' })
      .click()
  }

  async checkout() {
    await this.checkoutButton.click()
  }

  async continueShopping() {
    await this.continueShoppingButton.click()
  }
}
