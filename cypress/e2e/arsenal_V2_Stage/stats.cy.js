describe('Stats Page',()=>{
    it('Stats Page',()=>{
        cy.openClub("arsenal_v2_stage")
        
        // cy.wait(2000)
        cy.get('#2210506').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(2) > .btn').click()
        // cy.wait(2000)
        cy.get('#goalhome').click()//goal home
        // cy.wait(2000)
        cy.get('.swal2-confirm').click({force:true})//popup cancel
        // cy.wait(2000)
        cy.get('#goalall').click()//all goal
        // cy.wait(2000)
        cy.get('#goalaway > .fa').click()//away goal
    })
})