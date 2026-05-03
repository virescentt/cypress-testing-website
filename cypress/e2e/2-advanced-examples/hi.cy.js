context("Hello man", () => {
    beforeEach(() => {
        cy.visit('/commands/actions')
    })

    // it("Has an h1 one the page", () => {
    //     cy.get('h1').should('exist');
    // })

    // it("Has a correct text in an h1", () => {
    //     cy.get('h1').should('contain.text', 'Actions');
    // })

    // it("Has a <p> in the second .container", () => {
    //     cy.get('.container').eq(1).find()
    // })

    // it("the section should have the proper components", () => {
    //     cy.get('.container').eq(2).within(() => {
    //         cy.get('p').should('exist');
    //         cy.get('h4').should('exist');
    //     }) 
    // })

    it("correctly renders the cypress website link", () => {
        // --- ALL DOES WORK. Different ways to do this ---
        
        // cy.env(['TextToFind']).then(({ TextToFind }) => {
        //     cy.findByText(TextToFind).should('exist')
        // })

        // const envVars = Cypress.env();
        // cy.findByText(envVars.TextToFind).should('exist')

        const expVars = Cypress.expose();
        cy.findByText(expVars.TextToFindExp).should('exist')


    })

    it("triggers a popover on click", () => {
        cy.get('.action-btn').click()
        cy.findByText('This popover shows up on click').should('be.visible')

    })

    it("can click on different sections of a canvas ", () => {
        cy.get('#action-canvas').click('top')
        cy.get('#action-canvas').click('bottomRight')
        cy.get('#action-canvas').click(100, 20)
    })
    it("can double click to edit", () => {
        cy.get('.action-div').dblclick().should('not.be.visible')
        cy.get('.action-input-hidden').should('be.visible')

    })
    it("can right click to edit", () => {
        cy.get('.rightclick-action-div').rightclick().should('not.be.visible')
        cy.get('.rightclick-action-input-hidden').should('be.visible')
    })

    it('shows the nav-links on hover', () => {
        cy.get('.dropdown-toggle').trigger('mouseover') 
        cy.get('.dropdown-menu').should('be.visible')
    })
})