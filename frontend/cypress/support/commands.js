// ***********************************************
// Custom commands pro Task Manager Testing App
// ***********************************************

// Přihlášení uživatele
Cypress.Commands.add('login', () => {
  cy.visit('/login');
  cy.get('input[placeholder="Váš e-mail"]').type('test.user@test.cz');
  cy.get('input[placeholder="Vaše heslo"]').type('test12345!');
  cy.contains('button', 'Přihlásit').click();
  cy.url().should('include', '/tasks');
});

// Odhlášení uživatele
Cypress.Commands.add('logout', () => {
  cy.contains('button', 'Odhlásit').click();
  cy.url().should('include', '/login');
});