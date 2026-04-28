describe('Match Page',()=>{
    it('Match Page',()=>{
        cy.openClub("liverpool_man")
        
        // cy.wait(2000)
        cy.get('#2444496').click({force:true})
        // cy.wait(2000)
        cy.get('#goal').click({force: true})
        // cy.wait(2000)
        cy.get('.fixed-wrapper > .btn').click()
    })
})