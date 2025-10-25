Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignora errores de fetch o red cuando no hay backend
  if (err.message.includes('fetch') || err.message.includes('Failed to fetch')) {
    return false;
  }
});


describe('Caso de prueba 1 - Página principal del proyecto', () => {
  it('Valida título, URL y elementos visibles', () => {
    cy.visit('http://127.0.0.1:5500/frontend/index.html#'); 

   
    cy.title().should('eq', 'Moteles Moon');
 
    cy.url().should('eq', 'http://127.0.0.1:5500/frontend/index.html#');

    cy.contains('Iniciar sesión').should('be.visible');

    cy.get('body').should('have.css', 'font-family').and('match', /sans-serif/i);

    cy.get('header').should('be.visible');

    cy.get('a').should('have.length.greaterThan', 0);

    cy.get('select').should('exist');
    cy.get('footer').should('exist');
    cy.contains('Iniciar sesión').click();
    cy.contains('Correo').should('exist');
    cy.get('a[href="https://www.google.com/maps"]').should('have.attr', 'target', '_blank');

    
  });
});
