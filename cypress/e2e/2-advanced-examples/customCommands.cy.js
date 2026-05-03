const token = '23jkoijdoijadjaoidaoijdioas'

context("Custom Commands", () => {
    
    it('sets and gets a token from local storage', () => {
        cy.setLocalStorage('token', token)

        cy.getLocalStorage('token').should('eq', token)
    })  


    it('overwrites the "type" command by useing sensitive characters', () => {
        cy.visit('/commands/actions')
        cy.findByPlaceholderText('Email').type('test@gmail.com').clear()
        cy.findByPlaceholderText('Email').type('test@gmail.com', { sensitive: true })
    })  

})