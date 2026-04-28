describe('Stats Page',()=>{
    it('Stats Page',()=>{
        cy.openClub("urc_rugby_v2")
        
        // cy.wait(2000)
        cy.get('.btn').click()
        // cy.wait(2000)
        cy.get('#stormers-vs-Munster-27may2023').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(2) > .btn').click()
        // cy.wait(2000)
        cy.get('#tryhome > .fa').click({force:true})
        // cy.wait(2000)
        cy.get('#maulall').click()
    })
})