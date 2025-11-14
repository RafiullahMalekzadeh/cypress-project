describe('My First QA Cypress Test', () => {

  it('should open the example website', () => {
    cy.visit('https://example.cypress.io')
    cy.contains('Kitchen Sink')
  })

  it('should navigate to Commands section', () => {
    cy.visit('https://example.cypress.io')
   cy.contains('get').click()
cy.url().should('include', '/commands/querying')

  })

})
