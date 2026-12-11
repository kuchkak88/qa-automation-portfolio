# QA Automation Framework: Playwright + TypeScript

[![Playwright Tests](https://github.com/kuchkak88/qa-automation-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/kuchkak88/qa-automation-portfolio/actions/workflows/playwright.yml)

End-to-end UI and API test automation framework covering an e-commerce web app ([Sauce Demo](https://www.saucedemo.com)) and a booking REST API ([Restful-Booker](https://restful-booker.herokuapp.com)). Tests run automatically in GitHub Actions on every push and pull request.

## Highlights

- **40 test runs:** 15 UI tests on two browsers (Chromium and Firefox) plus 10 API tests
- **Page Object Model** for the UI layer and a **client class** for the API layer
- **Custom Playwright fixtures** that handle login setup, so tests stay short and readable
- **Smoke and regression suites** selected with `@smoke` tags
- **CI with GitHub Actions**, with credentials injected from repository secrets
- **No hardcoded credentials:** values are read from environment variables and validated at startup
- **Test data cleanup:** bookings created by API tests are deleted after each test
- **Failure evidence:** HTML report, screenshots, video, and traces on retry
- **Type checking** with `tsc` as a separate step, so typos are caught before a browser launches

## Tech Stack

Playwright Test · TypeScript · Node.js · GitHub Actions · dotenv

## Reports and CI

<!-- Add your screenshots to docs/screenshots/ and keep or rename these paths -->

![Playwright HTML report](docs/screenshots/playwright-report.png)

![Green GitHub Actions run](docs/screenshots/ci-run.png)

## Project Structure

```text
qa-automation-portfolio/
├── .github/workflows/playwright.yml   # CI pipeline
├── docs/
│   ├── test-plan.md                   # Scope, approach, and all test cases
│   └── screenshots/
├── src/
│   ├── api/BookingClient.ts           # API client for Restful-Booker
│   ├── data/                          # Test data and env helper
│   │   ├── booking.ts
│   │   ├── checkout.ts
│   │   ├── env.ts
│   │   └── users.ts
│   ├── fixtures/test-fixtures.ts      # Custom fixtures (login, page objects)
│   └── pages/                         # Page objects
│       ├── CartPage.ts
│       ├── CheckoutPage.ts
│       ├── InventoryPage.ts
│       └── LoginPage.ts
├── tests/
│   ├── api/booking.spec.ts
│   └── ui/
│       ├── cart.spec.ts
│       ├── checkout.spec.ts
│       ├── inventory.spec.ts
│       ├── login.spec.ts
│       └── session.spec.ts
├── .env.example
├── playwright.config.ts
└── tsconfig.json
```

## Getting Started

**Prerequisites:** Node.js (current LTS recommended) and Git.

```bash
git clone https://github.com/kuchkak88/qa-automation-portfolio.git
cd qa-automation-portfolio
npm ci
npx playwright install --with-deps
cp .env.example .env
```

Open `.env` and fill in the values. The applications under test publish their demo logins on their own sites, so no private credentials are involved:

| Variable            | Used for                                    |
| ------------------- | ------------------------------------------- |
| `SAUCE_USER`        | Sauce Demo standard user                    |
| `SAUCE_PASSWORD`    | Sauce Demo password (shared by all users)   |
| `SAUCE_LOCKED_USER` | Sauce Demo locked-out user                  |
| `SAUCE_VISUAL_USER` | Sauce Demo user for the empty-password case |
| `BOOKER_USER`       | Restful-Booker admin user                   |
| `BOOKER_PASSWORD`   | Restful-Booker admin password               |

Then run the tests:

```bash
npm test
npm run report
```

If a variable is missing, the run stops immediately with `Missing environment variable: <NAME>`.

## Running Tests

| Command              | What it does                                       |
| -------------------- | -------------------------------------------------- |
| `npm test`           | Runs everything: UI (Chromium and Firefox) and API |
| `npm run test:smoke` | Runs only tests tagged `@smoke`                    |
| `npm run test:ui`    | Runs UI tests in Chromium                          |
| `npm run test:api`   | Runs API tests                                     |
| `npm run typecheck`  | Type checks the project with TypeScript            |
| `npm run report`     | Opens the last HTML report                         |

Run a single spec while developing:

```bash
npx playwright test tests/ui/checkout.spec.ts --project=ui-chromium
```

## Test Coverage

The full plan, with priorities and status for every case, is in [docs/test-plan.md](docs/test-plan.md).

| Area        | Tests            | Examples                                                              |
| ----------- | ---------------- | --------------------------------------------------------------------- |
| Login       | UI-01 to UI-05   | Valid login, locked-out user, empty fields, invalid credentials       |
| Inventory   | UI-06 to UI-09   | Product count, sorting by price and name, add to cart                 |
| Cart        | UI-10, UI-11     | Remove item, cart keeps items after navigation                        |
| Checkout    | UI-12, UI-13     | Full purchase flow, missing postal code error                         |
| Session     | UI-14, UI-15     | Logout, blocked access without login                                  |
| Booking API | API-01 to API-10 | Auth, create, read, update, partial update, delete, 403 and 404 cases |

## CI/CD

The workflow in `.github/workflows/playwright.yml` runs on every push and pull request. It installs dependencies and browsers, then runs the full suite with credentials passed in from GitHub Actions secrets. The HTML report is uploaded as a build artifact.

To run the pipeline on your own fork, add the six variables above as repository secrets under **Settings → Secrets and variables → Actions**.

## Design Decisions

- **Page Object Model.** Locators and actions live in one place per page. When the UI changes, a fix touches one file rather than every test.
- **Fixtures for setup.** A `loggedInInventory` fixture logs in before the test starts, so specs begin at the interesting step instead of repeating login code.
- **Assertions stay in the tests.** Page objects expose actions and locators. Specs decide what counts as correct, which keeps page objects reusable.
- **Stable locators.** `data-test` attributes first, with CSS or ids only where none exist. Locators that match several elements are avoided, since Playwright's strict mode rejects them.
- **Independent tests.** Each test creates its own state and does not depend on order, so tests run in parallel safely.
- **Credentials from the environment.** `requireEnv` fails fast with a clear message instead of letting a test time out on an undefined value.
- **Separate type checking.** Playwright transpiles TypeScript without checking types, so `npm run typecheck` is a distinct step that catches wrong imports and misspelled names early.
- **Data cleanup.** API tests record every booking they create and delete it afterwards, even when an assertion fails.

## Findings

Observations made while testing the demo applications:

- **Restful-Booker returns HTTP 200 for invalid credentials** and signals failure with a `reason: "Bad credentials"` field in the body, rather than a 401. API-02 asserts on the body for this reason.
- **Both applications are shared public services.** Their data can change without notice, so tests create their own data and avoid relying on existing records.

## Future Improvements

- Allure reporting with trend history
- Schema validation for API responses
- Dockerized test runs
- Accessibility checks with `@axe-core/playwright`
- Sample defect reports in `docs/bugs/`

## About Me

**Nodir Buriev** · QA Automation Engineer
[LinkedIn](https://www.linkedin.com/in/nodirburiev) · [Portfolio](https://github.com/kuchkak88/qa-automation-portfolio) · burievnodir@gmail.com
