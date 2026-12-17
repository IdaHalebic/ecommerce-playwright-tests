import { test, expect } from '../fixtures/fixtures'
import { users } from '../test-data/users'

test.describe('Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } })

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto()
  })

  test('successful login with valid credentials', async ({
    page,
    loginPage,
  }) => {
    await loginPage.login(users.standard.username, users.standard.password)

    await expect(page).toHaveURL(/inventory\.html/)
    await expect(page.locator('[data-test="title"]')).toHaveText('Products')
  })

  test('login with wrong password shows error', async ({ page, loginPage }) => {
    await loginPage.login(users.standard.username, 'wrong_password')

    await expect(page).not.toHaveURL(/inventory/)
    await expect(loginPage.error).toContainText(
      'Username and password do not match',
    )
  })

  test('locked out user cannot log in', async ({ page, loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password)

    await expect(page).not.toHaveURL(/inventory/)
    await expect(loginPage.error).toContainText(
      'Sorry, this user has been locked out',
    )
  })

  test('login with empty fields shows error', async ({ loginPage }) => {
    await loginPage.login('', '')

    await expect(loginPage.error).toContainText('Username is required')
  })
})
