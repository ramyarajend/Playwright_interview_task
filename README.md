# Playwright Automation Suite

Playwright automation suite for SauceDemo UI testing and Simple Books API testing.

## Scope

This project covers:

- SauceDemo login scenarios
- SauceDemo end-to-end order flow
- Simple Books API lifecycle tests
- Cross-browser UI execution with `chromium` and `firefox`
- Parallel execution
- Clean, maintainable Page Object Model structure for UI tests

## Tech Stack

- Playwright
- TypeScript
- Page Object Model (POM)
- Allure Reporting

## Project Structure

```text
.
├── e2e
│   ├── login.spec.ts
│   ├── orderProduct.spec.ts
│   └── simpleBooks.api.spec.ts
├── pages
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── allure-report.zip
├── playwright.config.ts
├── package.json
└── README.md
```

## Implemented Scenarios

### UI Scenarios

`e2e/login.spec.ts`

- Valid login
- Locked out user
- Invalid username
- Invalid password
- Empty username
- Empty password
- Empty username and password
- Problem user
- Performance glitch user
- Error user
- Visual user

`e2e/orderProduct.spec.ts`

- Login with a valid user
- Add `Sauce Labs Backpack` to cart
- Verify cart badge count
- Open cart and verify selected product
- Proceed to checkout
- Fill customer information
- Finish the order
- Verify order confirmation

### API Scenarios

`e2e/simpleBooks.api.spec.ts`

- `GET /status`
- `GET /books` with query parameters
- `GET /books/:bookId`
- `POST /api-clients`
- `POST /orders`
- `GET /orders`
- `GET /orders/:orderId`
- `PATCH /orders/:orderId`
- `DELETE /orders/:orderId`

## Framework Design

UI tests follow the Page Object Model:

- `LoginPage.ts` handles login actions and error validations
- `InventoryPage.ts` handles inventory validation, add-to-cart, and cart navigation
- `CartPage.ts` handles cart validation and checkout entry
- `CheckoutPage.ts` handles checkout details and order completion

The API suite uses Playwright's `request` context and validates the full order lifecycle with dynamic token generation.

## Playwright Configuration

Configured projects:

- `chromium`
- `firefox`
- `api`

Current execution settings in `playwright.config.ts`:

- `fullyParallel: true`
- `workers: 6`
- `retries: 1`
- `forbidOnly: true`

Base URLs:

- UI: `https://www.saucedemo.com`
- API: `https://simple-books-api.click`

Reporter configuration:

- Console reporter: `list`
- Allure reporter: `allure-playwright`
- Allure results directory: `allure-results`

## Reporting

Allure reporting is configured in `playwright.config.ts` using `allure-playwright`.

Generated report artifacts:

- `allure-results/`
- `allure-report/`
- `allure-report.zip`

The zipped Allure report file is attached as:

- `allure-report.zip`

## Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Run Tests

Run all tests:

```bash
npm test
```

Run only UI tests:

```bash
npm run test:ui
```

Run only API tests:

```bash
npm run test:api
```

Run only `chromium`:

```bash
npm run test:chrome
```

Run only `firefox`:

```bash
npm run test:firefox
```

Run in headed mode:

```bash
npm run test:headed
```

Open the HTML report:

```bash
npm run test:report
```

Generate the Allure report locally:

```bash
npx allure generate allure-results --clean -o allure-report
```

Open the Allure report locally:

```bash
npx allure open allure-report
```

## Requirement Checklist

- Open the SauceDemo website
- Implement login scenarios
- Implement full product order scenario
- Add one product to the cart
- Implement Simple Books API tests
- Cover `GET`, `POST`, `PATCH`, and `DELETE`
- Support `chromium` and `firefox`
- Enable parallel execution
- Deliver maintainable POM-based code
