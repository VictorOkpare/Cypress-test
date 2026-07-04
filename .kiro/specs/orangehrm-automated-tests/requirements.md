# Requirements Document

## Introduction

This feature covers 5 automated Cypress end-to-end tests for the OrangeHRM demo site (https://opensource-demo.orangehrmlive.com/). Each test verifies a specific UI interaction and assertion to ensure critical areas of the application behave correctly. All tests require a login step before interacting with the application.

## Glossary

- **Test_Suite**: The Cypress test file containing all 5 automated tests for OrangeHRM.
- **OrangeHRM**: The demo HR management application under test, accessible at https://opensource-demo.orangehrmlive.com/.
- **Sidebar**: The left-hand navigation menu present on all authenticated pages.
- **PIM**: The Personnel Information Management module accessible via the Sidebar.
- **Results_Table**: The HTML table rendered on a search results page.
- **Quick_Launch**: The section on the Dashboard homepage containing shortcut cards for common HR actions.

---

## Requirements

### Requirement 1: Employee Search

**User Story:** As a QA engineer, I want to search for an employee by name in the PIM module, so that I can verify the search feature returns the correct results.

#### Acceptance Criteria

1. WHEN the test navigates to the OrangeHRM site and logs in with valid credentials, THE Test_Suite SHALL land on the authenticated dashboard.
2. WHEN the user clicks the PIM tab in the Sidebar, THE Test_Suite SHALL navigate to the PIM employee list page.
3. WHEN the user types "Charlie" into the Employee Name input and clicks Search, THE Test_Suite SHALL wait for the Results_Table to become visible.
4. WHEN the Results_Table is visible, THE Test_Suite SHALL assert that at least one row in the Results_Table contains the text "Charlie".

---

### Requirement 2: Leave Sub Unit Dropdown

**User Story:** As a QA engineer, I want to interact with the Sub Unit dropdown on the Leave page, so that I can verify filtering options are selectable and a search can be executed.

#### Acceptance Criteria

1. WHEN the user clicks the Leave tab in the Sidebar, THE Test_Suite SHALL navigate to the Leave list page.
2. WHEN the Sub Unit dropdown is clicked, THE Test_Suite SHALL open the dropdown and display available options.
3. WHEN an option (e.g. "Administration" or "Engineering") is selected from the Sub Unit dropdown, THE Test_Suite SHALL reflect the selected value in the dropdown field.
4. WHEN the user clicks Search after selecting a Sub Unit option, THE Test_Suite SHALL assert that the current URL includes "/leave/viewLeaveList".

---

### Requirement 3: Admin Section Check

**User Story:** As a QA engineer, I want to verify the Admin section loads correctly, so that I can confirm the System Users management page is accessible and rendered.

#### Acceptance Criteria

1. WHEN the user clicks the Admin tab in the Sidebar, THE Test_Suite SHALL navigate to the Admin section.
2. WHEN the Admin page has loaded, THE Test_Suite SHALL assert that the main page heading contains exactly the text "System Users".
3. WHEN the Admin page has loaded, THE Test_Suite SHALL assert that the Add button is visible on the page.

---

### Requirement 4: Homepage Dashboard Quick Launch

**User Story:** As a QA engineer, I want to verify the Quick Launch section on the Dashboard, so that I can confirm the Assign Leave shortcut card is present and correctly labelled.

#### Acceptance Criteria

1. WHEN the user is on the main Dashboard homepage after login, THE Test_Suite SHALL locate the Quick Launch section.
2. WHEN the Quick Launch section is visible, THE Test_Suite SHALL assert that a shortcut card with the exact text label "Assign Leave" is visible.

---

### Requirement 5: My Info Profile Page

**User Story:** As a QA engineer, I want to navigate to My Info and verify the profile page loads, so that I can confirm personal details are accessible.

#### Acceptance Criteria

1. WHEN the user clicks the My Info tab in the Sidebar, THE Test_Suite SHALL navigate to the personal details profile page.
2. WHEN the profile page has loaded, THE Test_Suite SHALL assert that the current URL includes "/pim/viewPersonalDetails".
3. WHEN the profile page has loaded, THE Test_Suite SHALL assert that the First Name input field is visible.
