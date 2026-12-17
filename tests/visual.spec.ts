import { test, expect } from '../fixtures/fixtures'

test.describe('Visual', () => {
  test('login page looks correct', async ({ page, loginPage }) => {
    await loginPage.goto()

    await expect(page).toHaveScreenshot('login-page.png')
  })

  test('products page looks correct', async ({ page, inventoryPage }) => {
    await expect(inventoryPage.itemNames).toHaveCount(6)

    await expect(page).toHaveScreenshot('products-page.png', {
      fullPage: true,
    })
  })
})
