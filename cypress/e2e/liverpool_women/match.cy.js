describe('Match Page',()=>{
    it('Match Page',()=>{
        cy.openClub("liverpool_women")
        
        // cy.wait(2000)
        cy.get('#2475039').click({force:true})
        // cy.wait(2000)
        cy.get('#goal').click({force:true})//play goal
        // cy.wait(2000)
        cy.get('.fixed-wrapper > .btn').click()
    })
})