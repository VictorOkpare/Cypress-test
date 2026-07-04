# Design Document

## Overview

This design covers the implementation of 5 Cypress end-to-end tests for the OrangeHRM demo application at `https://opensource-demo.orangehrmlive.com/`. The tests verify login, navigation, search, and page-content rendering across the Admin, PIM, Leave, Dashboard, and My Info modules.

All tests share a common login precondition, handled via a `beforeEach` hook. The test file follows the same style as existing tests in the project (`/// <reference types="cypress" />`, `describe`/`it` blocks, `cy.visit`/`get`/`type`/`click`/`should`).

---

## Architecture

The tests are a single Cypress spec file. There is no application code to change — the system under test is the live OrangeHRM demo site. The test file sits in `cypress/e2e/test/` alongside existing test files.

```
cypress/
  e2e/
    test/
      orangehrm.cy.js   ← new file (all 5 tests)
```

No custom commands, plugins, or fixtures are required. Login is encapsulated in `beforeEach` inside the `describe` block so it runs before every test.

```mermaid
sequenceDiagram
    participant Cypress
    participant OrangeHRM

    Note over Cypress: beforeEach
    Cypress->>OrangeHRM: visit /web/index.php/auth/login
    Cypress->>OrangeHRM: type username + password, click Login
    OrangeHRM-->>Cypress: redirect to /dashboard/index

    Note over Cypress: each it() block
    Cypress->>OrangeHRM: navigate to module (sidebar click or direct URL)
    Cypress->>OrangeHRM: interact (type, click, select)
    OrangeHRM-->>Cypress: page updates
    Cypress->>Cypress: assertions (url, visibility, text)
```

---

## Components and Interfaces

### Test file: `cypress/e2e/test/orangehrm.cy.js`

| Block | Purpose |
|---|---|
| `beforeEach` | Visit login page, enter `Admin` / `admin123`, click Login |
| `it('Employee Search')` | PIM → search "Charlie" → assert results table visible |
| `it('Leave Sub Unit Dropdown')` | Leave → click Sub Unit dropdown → select option → Search → assert URL |
| `it('Admin Section Check')` | Admin → assert heading "System Users" + Add button visible |
| `it('Dashboard Quick Launch')` | Dashboard → assert "Assign Leave" card visible |
| `it('My Info Profile Page')` | My Info → assert URL + First Name input visible |

### Selectors

OrangeHRM uses Vue.js with dynamically generated class names. Selectors must target stable attributes.

| Element | Selector strategy |
|---|---|
| Username field | `input[name="username"]` |
| Password field | `input[name="password"]` |
| Login button | `button[type="submit"]` |
| Sidebar nav item | `cy.contains('.oxd-nav-item', 'PIM')` (text-based) |
| Employee Name autocomplete | `.oxd-autocomplete-text-input > input` |
| Search button | `button[type="submit"]` scoped inside the search form, or `cy.contains('button', 'Search')` |
| Results table | `.oxd-table` |
| Sub Unit dropdown | target by label using `cy.contains('.oxd-label', 'Sub Unit')` then `.parent()` to find the select wrapper |
| Admin heading | `h6.oxd-text` or `cy.contains('h6', 'System Users')` |
| Add button | `cy.contains('button', 'Add')` |
| Quick Launch card | `cy.contains('.oxd-quick-launch-card', 'Assign Leave')` or `cy.contains('p', 'Assign Leave')` |
| My Info First Name | `input[name="firstName"]` |

> Exact selectors will be confirmed against the live DOM during implementation. The patterns above are stable and consistent with how OrangeHRM's Vue components render.

---

## Data Models

No custom data models are needed. The tests operate on fixed credentials and fixed UI labels defined directly in the spec.

| Value | Usage |
|---|---|
| `https://opensource-demo.orangehrmlive.com` | Base URL |
| `Admin` | Login username |
| `admin123` | Login password |
| `"Charlie"` | Employee Name search input |
| `"Assign Leave"` | Expected Quick Launch card label |
| `/leave/viewLeaveList` | Expected URL substring after Leave Search |
| `/pim/viewPersonalDetails` | Expected URL substring after My Info navigation |
| `"System Users"` | Expected Admin page heading text |

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Most acceptance criteria in this spec are concrete examples tied to a specific demo site, fixed credentials, and fixed UI labels — they are not universally quantified over a range of inputs. After prework analysis and property reflection, two meaningful properties emerge.

### Property 1: Sidebar navigation correctness

*For any* authenticated page and any sidebar navigation item, clicking that item should result in the browser URL changing to the module's expected path.

**Validates: Requirements 1.2, 2.1, 3.1, 5.1, 5.2**

### Property 2: Page content renders key elements after navigation

*For any* authenticated module page, after navigation completes, the page's primary UI elements (heading, action buttons, input fields, cards) should be visible in the DOM.

**Validates: Requirements 3.2, 3.3, 4.1, 4.2, 5.3**

### Property 3: Search renders a results table

*For any* search action in the PIM module (regardless of whether results are found), the results table element should be visible in the DOM after the Search button is clicked.

**Validates: Requirements 1.3**

---

## Error Handling

| Scenario | Handling approach |
|---|---|
| Login redirect takes longer than default timeout | Cypress default 4s timeout covers this; increase `defaultCommandTimeout` in `cypress.config.js` if needed |
| Autocomplete input not ready | Use `.should('be.visible')` before `.type()` to wait for the element |
| Sub Unit dropdown options loading async | Use `cy.contains(option)` with default retry logic rather than `.select()` on a native `<select>` (OrangeHRM uses custom dropdowns) |
| Demo site intermittent flakiness | Tests are independent per `beforeEach`; no shared state between tests |

---

## Testing Strategy

### Dual approach

These tests are themselves the automated test suite, so the "testing strategy" describes how the 5 Cypress tests should be structured and validated.

**Unit / example tests (all 5 tests in this file):** Each test is a specific example — fixed credentials, fixed URL, fixed expected text. They verify concrete behaviour on the live demo.

**Property-based considerations:** The two correctness properties above (navigation correctness, page content rendering) are validated by the example tests collectively. Because this is an E2E test suite against a live site with no controllable random inputs, property-based testing in the traditional sense (generative random inputs) does not apply. The properties instead serve as design invariants that the example tests must collectively satisfy.

### Test configuration

- Use `beforeEach` for login to keep tests DRY and independent.
- Each `it` block tests exactly one feature area.
- No `cy.wait()` with hard-coded milliseconds — use Cypress's built-in retry-and-timeout via `.should()`.
- Keep the base URL in `cypress.config.js` or hardcode it consistently in `cy.visit()` calls.
- Run with `cypress run --spec cypress/e2e/test/orangehrm.cy.js` for single-file execution.

### Property test tags (for traceability)

Each `it` block should carry a comment referencing the design property it validates:

```
// Feature: orangehrm-automated-tests, Property 3: Search renders a results table
it('Employee Search', ...)

// Feature: orangehrm-automated-tests, Property 1: Sidebar navigation correctness
// Feature: orangehrm-automated-tests, Property 2: Page content renders key elements
it('Admin Section Check', ...)
```
