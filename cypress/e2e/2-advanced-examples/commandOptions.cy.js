context("Commnad options and other methods to interact with UI", () => {
    beforeEach(() => { 
        cy.visit('/')
    })

    it("links to the actions page correctly", () => {
        cy.findAllByText('Actions').first().click({ force: true })
        cy.url().should('include', 'commands/actions')
    })

    it("lets you type in an input field", () => {
        cy.visit('commands/actions')
        cy.findByPlaceholderText('Email').type("test").should('have.value', 'test')
    })

    it("lets you clear an input field", () => {
        cy.visit('commands/actions')
        cy.findByLabelText('Describe:').type("test description").should('have.value', 'test description')
            .clear().should('have.value', '')
    })

    it("lets you check a checkbox", () => {
        cy.visit('commands/actions')
        cy.get('.action-checkboxes [type="checkbox"]').eq(1).check({ force: true }).should('be.checked')
    })
})