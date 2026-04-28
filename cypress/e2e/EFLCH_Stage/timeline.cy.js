describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("eflch_stage")

        // cy.wait(2000)
        // cy.get('.btn').click()
        // cy.wait(2000)
        cy.get('#2286087').click({force:true})
        // cy.wait(2000)
        cy.get('#timeline-tab').click()
        // cy.wait(2000)
        cy.get(':nth-child(1) > .form-check-label').click({force:true})
        // cy.wait(2000)
        cy.get('#tab-1half > .timeline-centered').find("[id='first_halffirsthalfstart0']").click({force:true})
    
    })
})