import { Page, Locator } from '@playwright/test'

export class CheckoutPage {
  readonly page: Page
  readonly firstName: Locator
  readonly lastName: Locator
  readonly postalCode: Locator
  readonly continueButton: Locator
  readonly finishButton: Locator
  readonly itemName: Locator
  readonly completeHeader: Locator
  readonly error: Locator

  constructor(page: Page) {
    this.page = page
    this.firstName = page.locator('[data-test="firstName"]')
    this.lastName = page.locator('[data-test="lastName"]')
    this.postalCode = page.locator('[data-test="postalCode"]')
    this.continueButton = page.locator('[data-test="continue"]')
    this.finishButton = page.locator('[data-test="finish"]')
    this.itemName = page.locator('[data-test="inventory-item-name"]')
    this.completeHeader = page.locator('[data-test="complete-header"]')
    this.error = page.locator('[data-test="error"]')
  }

  async fillInformation(first: string, last: string, postal: string) {
    if (first) await this.firstName.fill(first)
    if (last) await this.lastName.fill(last)
    if (postal) await this.postalCode.fill(postal)
    await this.continueButton.click()
  }

  async finish() {
    await this.finishButton.click()
  }
}
