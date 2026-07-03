describe('Profil', () => {
  beforeEach(() => {
    cy.login();
  });
  
  function visitProfile() {
    cy.contains('a', 'Profil').click();
    cy.contains('h1', 'Můj profil').should('be.visible');
  }

  it('Zobrazení profilu uživatele', () => {
    visitProfile();
  });

  it('Změna jména v profilu', () => {
    visitProfile();

    cy.get('input')
      .should('be.visible')
      .clear()
      .type('Upravený User');

    cy.contains('button', 'Uložit profil').click();
    cy.contains('Profil byl úspěšně uložen.').should('be.visible');
    cy.get('input').should('have.value', 'Upravený User');
    cy.contains('strong', 'Jméno:').parent().should('contain', 'Upravený User');
  });
});