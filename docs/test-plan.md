# Test Plan

## 1. Introduction

This plan describes the automated test coverage for two public demo
applications: Sauce Demo (UI) and Restful-Booker (API).

**Objectives**

- Verify critical user journeys: login, browsing, cart, checkout
- Verify the booking API: auth, CRUD, and error handling
- Provide fast feedback on every push through CI

## 2. Scope

| In scope                                        | Out of scope                 |
| ----------------------------------------------- | ---------------------------- |
| Login, inventory, cart, checkout, logout        | Performance and load testing |
| Booking API: auth, create, read, update, delete | Security testing             |
| Positive and negative scenarios                 | Visual regression            |
| Chromium and Firefox                            | Mobile devices and Safari    |

## 3. Approach

- **Tool:** Playwright Test with TypeScript
- **Design:** Page Object Model for UI, a client class for the API
- **Suites:** `@smoke` (critical paths, fast) and full regression
- **Independence:** each test sets up its own state and does not rely on order
- **Data:** test data lives in `src/data/`, separate from test logic
- **Locators:** `data-test` attributes first, then roles and labels
- **Session reuse:** a setup step logs in once and saves the session. Login (UI-01 to UI-05) and unauthenticated-access (UI-15) tests opt out and start with a clean browser

## 4. Environments

| Item            | Value                                            |
| --------------- | ------------------------------------------------ |
| UI application  | https://www.saucedemo.com                        |
| API application | https://restful-booker.herokuapp.com             |
| Browsers        | Chromium, Firefox                                |
| Runner          | Local machine and GitHub Actions (ubuntu-latest) |
| Node.js         | Current LTS in CI (`lts/*`); v24.21.0 locally    |

## 5. Test Cases

### UI

| ID    | Area      | Scenario                                  | Type     | Priority | Tag    | Status    |
| ----- | --------- | ----------------------------------------- | -------- | -------- | ------ | --------- |
| UI-01 | Login     | Valid user logs in and lands on inventory | Positive | High     | @smoke | Automated |
| UI-02 | Login     | Locked-out user sees error                | Negative | High     | @smoke | Automated |
| UI-03 | Login     | Empty username shows required error       | Negative | Medium   |        | Automated |
| UI-04 | Login     | Empty password shows required error       | Negative | Medium   |        | Automated |
| UI-05 | Login     | Invalid credentials show error            | Negative | Medium   |        | Automated |
| UI-06 | Inventory | Six products are displayed                | Positive | Medium   |        | Automated |
| UI-07 | Inventory | Sort by price low to high                 | Positive | Medium   |        | Automated |
| UI-08 | Inventory | Sort by name Z to A                       | Positive | Low      |        | Automated |
| UI-09 | Cart      | Adding an item updates the cart badge     | Positive | High     | @smoke | Automated |
| UI-10 | Cart      | Removing an item updates the cart         | Positive | Medium   |        | Automated |
| UI-11 | Cart      | Cart keeps items after navigation         | Positive | Medium   |        | Automated |
| UI-12 | Checkout  | Complete purchase end to end              | E2E      | High     | @smoke | Automated |
| UI-13 | Checkout  | Missing postal code shows error           | Negative | Medium   |        | Automated |
| UI-14 | Session   | Logout returns to login page              | Positive | Medium   |        | Automated |
| UI-15 | Session   | Direct URL without login is blocked       | Negative | Medium   |        | Automated |

### API

| ID     | Endpoint             | Scenario                                 | Type     | Priority | Tag    | Status    |
| ------ | -------------------- | ---------------------------------------- | -------- | -------- | ------ | --------- |
| API-01 | POST /auth           | Valid credentials return token           | Positive | High     | @smoke | Automated |
| API-02 | POST /auth           | Invalid credentials are rejected         | Negative | Medium   |        | Automated |
| API-03 | GET /booking         | Returns list of booking IDs              | Positive | Medium   | @smoke | Automated |
| API-04 | POST /booking        | Create returns ID and matching body      | Positive | High     | @smoke | Automated |
| API-05 | GET /booking/{id}    | Returns the created booking              | Positive | Medium   |        | Automated |
| API-06 | PUT /booking/{id}    | Update with token changes data           | Positive | Medium   |        | Automated |
| API-07 | PATCH /booking/{id}  | Partial update changes only given fields | Positive | Medium   |        | Automated |
| API-08 | DELETE /booking/{id} | Delete works, then GET returns 404       | Positive | Medium   |        | Automated |
| API-09 | PUT /booking/{id}    | Update without token returns 403         | Negative | Medium   |        | Automated |
| API-10 | GET /booking/{id}    | Non-existent ID returns 404              | Negative | Low      |        | Automated |

## 6. Entry and Exit Criteria

- **Entry:** application reachable, dependencies installed, config valid
- **Exit:** all smoke tests pass, no unexplained failures, report generated

## 7. Reporting

- Playwright HTML report, uploaded as a CI artifact (30 days)
- Screenshots, video, and traces kept for failed tests
- CI status badge in the README

## 8. Risks and Assumptions

| Risk                                                   | Mitigation                                      |
| ------------------------------------------------------ | ----------------------------------------------- |
| Public demo sites can be slow or change without notice | Retries in CI, stable `data-test` locators      |
| Shared API data can be modified by other users         | Each test creates and cleans up its own booking |
| Demo site downtime                                     | Re-run later; note flaky causes in the README   |

## 9. Observations and Defects

- **API-02:** Restful-Booker answers bad credentials with a normal 200 response
  containing `reason: "Bad credentials"`, not a 401. The test asserts on the body.
- **Shared public API:** bookings are visible to everyone and can change at any
  time, so tests create their own data rather than relying on existing records.
