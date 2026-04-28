describe('Match Page',()=>{
    it('Match Page',()=>{
        cy.openClub("efll1_stage")
        
        // cy.wait(2000)
        cy.get('#2286183').click({force:true})
        // cy.wait(2000)
        cy.get('#actions-tab').click({force:true})//match
        // cy.wait(2000)
        cy.get('#goal').click({force:true})//goal
        // cy.wait(2000)
        cy.get('.fixed-wrapper > .btn').click()
     
    })
})