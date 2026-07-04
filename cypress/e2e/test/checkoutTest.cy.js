/// <reference types="cypress" />
describe('source-demo - checkouttest', () =>{
      
  it('Verify user is able to add item to cart', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-badge"]').should('contain', '1'); 
    
    

    
  });

  it('Verify user is able to add multiple items and verify cart badge reflects the correct count', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('contain', '2');
      

    
  });
it('Verify button text changes from "Add to cart" to "Remove" after adding', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('contain', 'Remove')
    
          
  });

  it('Verify cart page lists all added items', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    cy.visit('https://www.saucedemo.com/cart.html');
    cy.get('[data-test="item-4-title-link"] > [data-test="inventory-item-name"]').eq(0).should('contain', 'Sauce Labs Backpack')
    cy.get('[data-test="item-0-title-link"] > [data-test="inventory-item-name"]').eq(1).should('contain', 'Sauce Labs Bike Light')
    
    
     
          
  });



})