describe('Stats Page',()=>{
    it('Stats Page',()=>{
        cy.openClub("liverpool_man")
        
        // cy.wait(2000)
        cy.get('#2444496').click({force:true})
        // cy.wait(2000)
        cy.get('#matches-tab').click({force:true})  
        cy.wait(2000)     
        cy.get('#goalhome > .fa').click()
        // cy.wait(2000)
        cy.get('.swal2-confirm').click()
        // cy.wait(2000)
        cy.get('#goalall').click()
        // cy.wait(2000)
        cy.get('#shottargetaway').click()
        
    })
})