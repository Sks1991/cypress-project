describe('Match Page',()=>{
    it('Match Page',()=>{
        cy.openClub("wolves_live")

        // cy.wait(2000)
        cy.get('#2561901').click({force:true})
        // cy.wait(2000)
        cy.get('#actions-tab').click({force:true})
        // cy.wait(2000)
        cy.get('#goal').click({force:true})
        // cy.wait(2000)
        cy.get('.fixed-wrapper > .btn').click({force:true})
        

    })
})