context("Hooks 'before', 'beforeEach', 'after', 'afterEach'", () => {
    before(() => {
        cy.request("https://api.spacexdata.com/v3/missions").its('body').should('have.length', 10)
    })

    it('visits the home page', () => {
        cy.visit('/')
    })

    it('has an h1 on the page', () => {
        cy.visit('/')
        cy.get('h1').should('exist')
    })
})