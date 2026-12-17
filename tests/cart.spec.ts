import { test, expect } from '../fixtures/fixtures'

const product = 'Sauce Labs Backpack'

test.describe('Cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.addToCart(product)
  })

  test('cart badge shows number of added products', async ({
    inventoryPage,
  }) => {
    await expect(inventoryPage.cartBadge).toHaveText('1')
  })

  test('added product is in the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.openCart()

    await expect(cartPage.itemName).toHaveText(product)
  })

  test('remove product from cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.openCart()
    await cartPage.removeItem(product)

    await expect(cartPage.itemName).toHaveCount(0)
  })

  test('continue shopping returns to products page', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.openCart()
    await cartPage.continueShopping()

    await expect(inventoryPage.page).toHaveURL(/inventory/)
  })
})
