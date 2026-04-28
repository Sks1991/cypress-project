describe('Stats Page',()=>{
    it('Stats Page',()=>{
        cy.openClub("wolves_live")

        // cy.wait(1000)
        cy.get('#2561901').click({force:true})
        // cy.wait(2000)
        cy.get('#matches-tab').click({force:true})
        // cy.wait(2000)
        cy.get('#goalhome > .fa').click({force:true})
        // cy.wait(2000)
        cy.get('.swal2-confirm').click({force:true})
        // cy.wait(2000)
        cy.get('#goalall').click({force:true})
        // cy.wait(2000)
        cy.get('#targetaway > .fa').click({force:true})
        

    })
})    