import { test, expect } from '../fixtures/fixtures'
import { InventoryPage } from '../pages/InventoryPage'
import { users } from '../test-data/users'

const product = 'Sauce Labs Backpack'

test.describe('Problem user - known bugs', () => {
  test.use({ storageState: { cookies: [], origins: [] } })

  let inventoryPage: InventoryPage

  test.beforeEach(async ({ page, loginPage }) => {
    await loginPage.goto()
    await loginPage.login(users.problem.username, users.problem.password)
    inventoryPage = new InventoryPage(page)
  })

  test('each product has its own image', async ({ page }) => {
    test.fail(true, 'Known bug: all products show the same image')

    const images = page.locator('[data-test="inventory-item"] img')
    const sources = await images.evaluateAll((imgs) =>
      imgs.map((img) => img.getAttribute('src')),
    )

    expect(new Set(sources).size).toBe(6)
  })

  test('sort by name Z to A works', async () => {
    test.fail(true, 'Known bug: sorting does not change product order')

    await inventoryPage.sortBy('za')

    const names = await inventoryPage.itemNames.allTextContents()
    const expected = [...names].sort().reverse()

    expect(names).toEqual(expected)
  })

  test('user can complete checkout information', async ({
    page,
    cartPage,
    checkoutPage,
  }) => {
    test.fail(true, 'Known bug: last name field cannot be filled')

    await inventoryPage.addToCart(product)
    await inventoryPage.openCart()
    await cartPage.checkout()
    await checkoutPage.fillInformation('Ida', 'Halebić', '75000')

    await expect(page).toHaveURL(/checkout-step-two/)
  })
})
