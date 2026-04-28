describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("efll1_stage")
        // cy.wait(5000)
        cy.get('#2286183').click({force:true})
        // cy.wait(5000)
        cy.get('#timeline-tab').click()
        // cy.wait(5000)
        cy.get(':nth-child(1) > .form-check-label').click({force:true})
        // cy.wait(5000)
        cy.get('#tab-1half > .timeline-centered').find("[id='first_halfn/afirsthalfstart0']").click({force:true})
        

    })
})