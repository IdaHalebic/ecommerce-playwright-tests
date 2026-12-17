import { Page, Locator } from '@playwright/test'

export class InventoryPage {
  readonly page: Page
  readonly cartBadge: Locator
  readonly cartLink: Locator
  readonly itemNames: Locator
  readonly itemPrices: Locator
  readonly sortDropdown: Locator

  constructor(page: Page) {
    this.page = page
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]')
    this.cartLink = page.locator('[data-test="shopping-cart-link"]')
    this.itemNames = page.locator('[data-test="inventory-item-name"]')
    this.itemPrices = page.locator('[data-test="inventory-item-price"]')
    this.sortDropdown = page.locator('[data-test="product-sort-container"]')
  }

  async addToCart(productName: string) {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click()
  }

  async openCart() {
    await this.cartLink.click()
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option)
  }
}
