import { test, expect } from '../fixtures/fixtures'

test.describe('Products', () => {
  test('page shows 6 products', async ({ inventoryPage }) => {
    await expect(inventoryPage.itemNames).toHaveCount(6)
  })

  test('products are shown in default order', async ({ inventoryPage }) => {
    await expect(inventoryPage.itemNames.first()).toHaveText(
      'Sauce Labs Backpack',
    )
    await expect(inventoryPage.itemNames.nth(1)).toHaveText(
      'Sauce Labs Bike Light',
    )
    await expect(inventoryPage.itemNames.last()).toHaveText(
      'Test.allTheThings() T-Shirt (Red)',
    )
  })

  test('sort by name Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za')

    const names = await inventoryPage.itemNames.allTextContents()
    const expected = [...names].sort().reverse()

    expect(names).toEqual(expected)
  })

  test('sort by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi')

    const prices = await inventoryPage.itemPrices.allTextContents()
    const numbers = prices.map((p) => parseFloat(p.replace('$', '')))
    const expected = [...numbers].sort((a, b) => a - b)

    expect(numbers).toEqual(expected)
  })

  test('sort by price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo')

    const prices = await inventoryPage.itemPrices.allTextContents()
    const numbers = prices.map((p) => parseFloat(p.replace('$', '')))
    const expected = [...numbers].sort((a, b) => b - a)

    expect(numbers).toEqual(expected)
  })
})
