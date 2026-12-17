import { test, expect } from '../fixtures/fixtures'

test.describe('Homepage', () => {
  test.use({ storageState: { cookies: [], origins: [] } })

  test('page opens and shows login form', async ({ page, loginPage }) => {
    await loginPage.goto()

    await expect(page).toHaveTitle('Swag Labs')
    await expect(loginPage.username).toBeVisible()
    await expect(loginPage.password).toBeVisible()
    await expect(loginPage.loginButton).toBeVisible()
  })
})
