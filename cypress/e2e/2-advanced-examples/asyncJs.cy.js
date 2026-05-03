context("Asynchronious option when using Javascript (not cy.)", () => {
    it("'Then' Console log check", () => {
        cy.visit('/commands/actions')
        cy.findByPlaceholderText("Email").type("test@gmail.com")
        cy.wait(5000).then(() => {
            // all js again gonna be executed immediately
            console.log("Hello JS")
            cy.wait(4000)
            fetch("https://api.spacexdata.com/v3/missions")
                .then(r => r.json())
                .then(console.log)
        })
        
    })

    it("WITHOUT 'Then' Console log check", () => {
        cy.visit('/commands/actions')
        cy.findByPlaceholderText("Email").type("test@gmail.com")
        cy.wait(5000)
        console.log("Hello JS")
    })

})