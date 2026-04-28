describe('Match Page',()=>{
    it('Match Page',()=>{
        cy.openClub("eflch_stage")

        // cy.wait(2000)
        // cy.get('.btn').click()
        // cy.wait(2000)
        cy.get('#2286087').click({force:true})
        // cy.wait(2000)
        cy.get('#actions-tab').click({force:true})//match
        // cy.wait(2000)
        cy.get('#goal').click({force:true})//goal
        // cy.wait(2000)
        cy.get('.fixed-wrapper > .btn').click()

    })
})