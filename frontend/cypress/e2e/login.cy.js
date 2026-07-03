describe('Přihlášení', () => {
  beforeEach(() => {
    cy.visit('/login', {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
  });

  it('Přihlášení', () => {
    cy.login();
    cy.contains('h1', 'Seznam úkolů').should('be.visible');
  });

  it('Špatné přihlášení', () => {
    cy.get('input[placeholder="Váš e-mail"]').type('notexisting@gmail.com');
    cy.get('input[placeholder="Vaše heslo"]').type('password123');
    cy.contains('button', 'Přihlásit').click();
    cy.contains('Neplatný e-mail nebo heslo.').should('be.visible');
    cy.url().should('include', '/login');
  });

  it('Odhlášení', () => {
    cy.login();
    cy.logout();
  });
});