import { test, expect } from '../fixtures/fixtures'

const product = 'Sauce Labs Backpack'

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(product)
    await inventoryPage.openCart()
    await cartPage.checkout()
    await expect(cartPage.page).toHaveURL(/checkout-step-one/)
  })

  test('successful purchase', async ({ page, checkoutPage }) => {
    await checkoutPage.fillInformation('Ida', 'Halebić', '75000')

    await expect(page).toHaveURL(/checkout-step-two/)
    await expect(checkoutPage.itemName).toHaveText(product)

    await checkoutPage.finish()

    await expect(page).toHaveURL(/checkout-complete/)
    await expect(checkoutPage.completeHeader).toHaveText(
      'Thank you for your order!',
    )
  })

  test('checkout without first name shows error', async ({
    page,
    checkoutPage,
  }) => {
    await checkoutPage.fillInformation('', 'Halebić', '75000')

    await expect(page).toHaveURL(/checkout-step-one/)
    await expect(checkoutPage.error).toHaveText('Error: First Name is required')
  })

  test('checkout without last name shows error', async ({
    page,
    checkoutPage,
  }) => {
    await checkoutPage.fillInformation('Ida', '', '75000')

    await expect(page).toHaveURL(/checkout-step-one/)
    await expect(checkoutPage.error).toHaveText('Error: Last Name is required')
  })

  test('checkout without postal code shows error', async ({
    page,
    checkoutPage,
  }) => {
    await checkoutPage.fillInformation('Ida', 'Halebić', '')

    await expect(page).toHaveURL(/checkout-step-one/)
    await expect(checkoutPage.error).toHaveText(
      'Error: Postal Code is required',
    )
  })
})
