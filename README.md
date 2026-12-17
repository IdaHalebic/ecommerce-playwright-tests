# E-commerce Playwright Tests

End-to-end and API test automation project built with **Playwright** and **TypeScript**.

UI tests cover the [Sauce Demo](https://www.saucedemo.com/) e-commerce web app.
API tests cover the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) REST API.

## Tech stack

- Playwright
- TypeScript
- Page Object Model
- Custom fixtures
- Authentication with `storageState` (log in once, reuse session in all tests)
- Visual regression testing

## Test coverage

**UI tests**

- **Homepage**: page loads and login form is visible
- **Login**: valid login, wrong password, locked out user, empty fields
- **Products**: product count, default order, sorting by name and price
- **Cart**: add product, cart badge, remove product, continue shopping, data-driven test for all 6 products
- **Checkout**: successful purchase, required field validation
- **Problem user (known bugs)**: broken product images, sorting not working, checkout form bug (documented with `test.fail()`)
- **Visual**: screenshot comparison of login and products pages (`toHaveScreenshot`)

**API tests**

- GET, POST, PUT, DELETE requests
- 404 response for a non-existing resource

Tests run on Chromium, Firefox, WebKit and Mobile Chrome.

## Project structure

```
├── fixtures/       # custom fixtures (page objects, logged-in state)
├── pages/          # page object classes
├── test-data/      # test users
├── tests/          # test specs
└── playwright.config.ts
```

## How to run

Install dependencies:

```bash
npm install
npx playwright install
```

Run all tests:

```bash
npm test
```

Open the HTML report:

```bash
npm run report
```

## Author

Ida Halebić
