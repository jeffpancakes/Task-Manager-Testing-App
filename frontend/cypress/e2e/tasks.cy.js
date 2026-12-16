describe('Úkoly', () => {
  beforeEach(() => {
    cy.login();
  });

  function createTask(title, description = 'Toto je popis testovacího úkolu') {
    cy.contains('a', 'Vytvořit úkol').click();
    cy.get('input[placeholder*="Např. Připravit"]').type(title);
    cy.get('textarea').type(description);
    cy.contains('button', 'Vytvořit úkol').click();
    cy.contains('Úkol byl vytvořen').should('be.visible');
    cy.contains(title).should('be.visible');
  }

  it('Zobrazení seznamu úkolů', () => {
    cy.contains('h1', 'Seznam úkolů').should('be.visible');
    cy.contains('a', 'Vytvořit úkol').should('be.visible');
  });

  it('Vytvoření úkolu', () => {
    createTask('Nový testovací úkol');
  });

  it('Příliš krátký název úkolu', () => {
    cy.contains('a', 'Vytvořit úkol').click();
    cy.get('input[placeholder*="Např. Připravit"]').type('Kr');
    cy.contains('button', 'Vytvořit úkol').click();
    cy.contains('Název úkolu musí mít alespoň 3 znaky').should('be.visible');
  });

  it('Příliš dlouhý název úkolu', () => {
    cy.contains('a', 'Vytvořit úkol').click();
    cy.get('input[placeholder*="Např. Připravit"]').type('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.');
    cy.contains('button', 'Vytvořit úkol').click();
    cy.contains('Název úkolu může mít maximálně 100 znaků.').should('be.visible');
  });

  it('Úprava úkolu', () => {
    createTask('Úkol pro úpravu');

    cy.contains('article', 'Úkol pro úpravu')
      .contains('a', 'Upravit')
      .click();

    cy.contains('h1', 'Upravení úkolu').should('be.visible');

    cy.get('input[placeholder*="Např. Připravit"]')
      .clear()
      .type('Upravený název úkolu');

    cy.get('textarea')
      .clear()
      .type('Upravený popis úkolu');

    cy.contains('button', 'Uložit změny').click();
    cy.contains('Úkol byl upraven').should('be.visible');
    cy.url().should('include', '/tasks');
  });

  it('Označení úkolu jako dokončený', () => {
    createTask('Úkol pro dokončení');

    cy.contains('article', 'Úkol pro dokončení')
      .find('input[type="checkbox"]')
      .click();

    cy.contains('Úkol byl označen jako dokončený').should('be.visible');

    cy.contains('article', 'Úkol pro dokončení')
      .contains('Dokončeno')
      .should('be.visible');
  });

  
  
  it('Odstranění úkolu', () => {
    const title = `Úkol pro odstranění ${Date.now()}`;

    createTask(title);

    cy.window().then((win) => {
      cy.stub(win, 'confirm')
        .returns(true)
        .as('confirmDialog');
    });

    cy.intercept('DELETE', '**/tasks/*').as('deleteTask');

    cy.contains('article', title)
      .contains('button', 'Odstranit')
      .click();

    cy.get('@confirmDialog').should(
      'have.been.calledWith',
      'Opravdu chcete tento úkol odstranit?'
    );

    cy.wait('@deleteTask', { timeout: 10000 })
      .its('response.statusCode')
      .should('eq', 204);

    cy.contains('Úkol byl odstraněn.', {
      timeout: 10000
    }).should('be.visible');

    cy.contains('article', title, {
      timeout: 10000
    }).should('not.exist');
  });

});