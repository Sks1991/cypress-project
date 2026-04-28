describe('Stats Page',()=>{
    it('Stats Page',()=>{
        cy.openClub("sufc_live")  

        // cy.wait(2000)
        cy.get('.btn').click({force:true})
        // cy.wait(2000)
        cy.get('#2566385').click({force:true})
        // cy.wait(2000)
        // cy.get('#matches-tab').click({force:true})
        // cy.wait(2000)
        // cy.get('#goalhome > .fa').click()
        // cy.wait(2000)
        // cy.get('#goalall').click()
        // cy.wait(2000)
        // cy.get('#targetaway > .fa').click()
        

    })
})