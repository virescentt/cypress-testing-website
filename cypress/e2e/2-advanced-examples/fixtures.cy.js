context("Fixtures", () => {
    beforeEach(function () {
        cy.visit('/commands/network-requests')
        cy.fixture('example').then((data) => {
            this.data = data
            cy.log('THIS: ', this.data) 
        })
    })

    it('visits the home page', () => {
        cy.fixture('example').then(data => {
            cy.log('DATA: ', data) 
        })
    })

    it('updates fixture data inline', () => {
        cy.fixture('example').then(data => {
            data.email = 'updatedname@gmail.com'
            cy.log('UPDATED: ', data) 
        })
    })


    it('uses fixture data in a network request', function () {
        cy.intercept('GET', '**/comments/*', this.data).as('getComment')
        cy.get('.network-btn').click()
        cy.wait('@getComment').then((res) => {
            cy.log('Response: ', res)
        })
    })
})