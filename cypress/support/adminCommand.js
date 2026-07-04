/**
 * cy.addUser({ role, status, employeeName, username, password })
 *
 * Fills in the Add User form in the Admin section.
 * Expects the test to already be logged in and on the dashboard.
 */
Cypress.Commands.add('addUser', ({ role, status, employeeName, username, password }) => {
  // Navigate to Admin section
  cy.contains('.oxd-main-menu-item', 'Admin').click();

  // Click the Add button to open the Add User form
  cy.contains('button', 'Add').click();

  // User Role dropdown
  cy.contains('.oxd-label', 'User Role')
    .closest('.oxd-input-group')
    .find('.oxd-select-text')
    .click();
  cy.get('.oxd-select-dropdown').contains(role).click();

  // Status dropdown
  cy.contains('.oxd-label', 'Status')
    .closest('.oxd-input-group')
    .find('.oxd-select-text')
    .click();
  cy.get('.oxd-select-dropdown').contains(status).click();

  // Employee Name autocomplete
  cy.contains('.oxd-label', 'Employee Name')
    .closest('.oxd-input-group')
    .find('input')
    .type(employeeName);
  cy.get('.oxd-autocomplete-dropdown').contains(employeeName).click();

  // Username
  cy.contains('.oxd-label', 'Username')
    .closest('.oxd-input-group')
    .find('input')
    .type(username);

  // Password
  cy.contains('.oxd-label', 'Password')
    .closest('.oxd-input-group')
    .find('input[type="password"]')
    .type(password);

  // Confirm Password
  cy.contains('.oxd-label', 'Confirm Password')
    .closest('.oxd-input-group')
    .find('input[type="password"]')
    .type(password);
});
