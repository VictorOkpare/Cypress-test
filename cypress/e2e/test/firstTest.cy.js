/// <reference types="cypress" />

describe('saucedemo logintest', () => {

  it.only('login with valid credentials', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click()
    cy.url().should('include' ,('/inventory'));
  });

  it('Login with incorrect password', ()=>{
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('progress');
    cy.get('[data-test="password"]').type('secret');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible');
    cy.get('[data-test="error"]').should('contain', 'Epic sadface: Username and password do not match any user in this service');
    cy.url().should('include' ,('/inventory'));
    
  });

  it('Access inventory without authorization', ()=>{
    cy.visit('https://www.saucedemo.com/inventory');
    cy.url().should('include' ,('/inventory'));

  })

});
