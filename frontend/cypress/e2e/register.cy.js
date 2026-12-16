describe('Registrace', () => {
  beforeEach(() => {
    cy.visit('/register', {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
  });


  it('Registrace - nový uživatel', () => {
    const email = `test-${crypto.randomUUID()}@example.com`;

    cy.intercept('POST', '**/register').as('register');

    cy.get('input').eq(0).type('Test User');
    cy.get('input').eq(1).type(email);
    cy.get('input').eq(2).type('test12345!');
    cy.get('input').eq(3).type('test12345!');

    cy.contains('button', 'Zaregistrovat').click();

    cy.wait('@register')
      .its('response.statusCode')
      .should('eq', 201);

    cy.url().should('include', '/tasks');

    cy.contains('h1', 'Seznam úkolů')
      .should('be.visible');
  });



  it('Registrace - existující e-mail', () => {
    const email = `test-${crypto.randomUUID()}@example.com`;

    cy.intercept('POST', '**/register').as('register');

    cy.get('input').eq(0).type('Test User');
    cy.get('input').eq(1).type(email);
    cy.get('input').eq(2).type('test12345!');
    cy.get('input').eq(3).type('test12345!');

    cy.contains('button', 'Zaregistrovat').click();

    cy.wait('@register')
      .its('response.statusCode')
      .should('eq', 201);

    cy.url().should('include', '/tasks');

    cy.contains('button', 'Odhlásit').click();

    cy.visit('/register');

    cy.get('input').eq(0).type('Test User');
    cy.get('input').eq(1).type(email);
    cy.get('input').eq(2).type('test12345!');
    cy.get('input').eq(3).type('test12345!');

    cy.contains('button', 'Zaregistrovat').click();

    cy.wait('@register')
      .its('response.statusCode')
      .should('eq', 409);

    cy.contains('Uživatel s tímto e-mailem už existuje.')
      .should('be.visible');

    cy.url().should('include', '/register');
  });


  it('Registrace - prázdný formulář', () => {
    cy.contains('button', 'Zaregistrovat').click();
    cy.contains('Jméno musí mít alespoň 2 znaky.').should('be.visible');
    cy.contains('E-mail je povinný.').should('be.visible');
    cy.contains('Heslo musí mít alespoň 8 znaků.').should('be.visible');
  });

  it('Registrace - příliš dlouhé jméno', () => {
    cy.get('input').eq(0).type('Příliš dlouhé jméno, které přesahuje limit 30 znaků');
    cy.get('input').eq(1).type('test.user@test.cz');
    cy.get('input').eq(2).type('testovaciHeslo123');
    cy.get('input').eq(3).type('testovaciHeslo123');
    cy.contains('button', 'Zaregistrovat').click();
    cy.contains('Jméno nesmí být delší než 30 znaků.').should('be.visible');
  });

  it('Registrace - neplatný e-mail', () => {
    cy.get('input').eq(0).type('Test User');
    cy.get('input').eq(1).type('neplatnyEmail');
    cy.get('input').eq(2).type('testovaciHeslo123');
    cy.get('input').eq(3).type('testovaciHeslo123');
    cy.contains('button', 'Zaregistrovat').click();
    cy.contains('E-mail není ve správném formátu.').should('be.visible');
  });

  it('Registrace - krátké heslo', () => {
    cy.get('input').eq(0).type('Test User');
    cy.get('input').eq(1).type(`short${Date.now()}@test.cz`);
    cy.get('input').eq(2).type('short');
    cy.get('input').eq(3).type('short');
    cy.contains('button', 'Zaregistrovat').click();
    cy.contains('Heslo musí mít alespoň 8 znaků.').should('be.visible');
  });

  it('Registrace - neshodující se hesla', () => {
    cy.get('input').eq(0).type('Test User');
    cy.get('input').eq(1).type(`passworddiff${Date.now()}@test.cz`);
    cy.get('input').eq(2).type('testovaciHeslo123');
    cy.get('input').eq(3).type('jineHeslo123');
    cy.contains('button', 'Zaregistrovat').click();
    cy.contains('Hesla se neshodují.').should('be.visible');
  });
});