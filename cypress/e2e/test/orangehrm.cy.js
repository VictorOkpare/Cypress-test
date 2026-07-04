/// <reference types="cypress" />

describe('OrangeHRM Tests', () => {

  const login = (username, password) => {
    cy.session([username, password], () => {
      cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
      cy.get('input[name="username"]').type(username);
      cy.get('input[name="password"]').type(password);
      cy.get('button[type="submit"]').click();
      cy.url().should('include', '/dashboard');
    });
  };

  beforeEach(() => {
    login('Admin', 'admin123');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  });

  // Task 1: The Employee Search
  it.only('Employee Search - results table is visible after searching Charlie', () => {
    cy.contains('.oxd-main-menu-item', 'PIM').click();
    cy.get(':nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-autocomplete-wrapper > .oxd-autocomplete-text-input > input').type('Charlie');
    cy.contains('button', 'Search').click();
    cy.get('.oxd-table').should('be.visible');
    cy.get('.oxd-table-body').should('contain', 'Charlie');
  });

  // Task 2: The Dropdown Menu
  it('Leave Dropdown - URL includes /leave/viewLeaveList after search', () => {
    cy.contains('.oxd-main-menu-item', 'Leave').click();
    cy.contains('.oxd-label', 'Sub Unit')
      .closest('.oxd-input-group')
      .find('.oxd-select-text')
      .click();
    cy.get('.oxd-select-dropdown').contains('Administration').click();
    cy.contains('button', 'Search').click();
    cy.url().should('include', '/leave/viewLeaveList');
  });

  // Task 3: Admin Section Check
  it('Admin Section - heading says System Users and Add button is visible', () => {
    cy.contains('.oxd-main-menu-item', 'Admin').click();
    cy.get('.oxd-table-filter-header-title > .oxd-text').should('contain', 'System Users');
    cy.contains('button', 'Add').should('be.visible');
  });

  // Task 4: The Homepage Dashboard
  it('Dashboard Quick Launch - Assign Leave card is visible', () => {
    cy.url().should('include', '/dashboard');
    cy.contains('p', 'Assign Leave').should('be.visible');
    cy.contains('p', 'Assign Leave').should('have.text', 'Assign Leave');
  });

  // Task 5: My Info Profile Page
  it('My Info - URL includes /viewPersonalDetails and First Name input is visible', () => {
    cy.contains('.oxd-main-menu-item', 'My Info').click();
    cy.url().should('include', '/pim/viewPersonalDetails');
    cy.get('[name="firstName"]').should('be.visible');
  });

  // Task 6: Add User 
  it.only('Admin Add User - form is submitted with fixture data', () => {
    cy.contains('.oxd-main-menu-item', 'Admin').click();
    cy.contains('button', 'Add').click();
    cy.fixture('adminData').then((user) => {
      cy.addUser(user);
      cy.contains('button', 'Save').click();
    });
  });

});
