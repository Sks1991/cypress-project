describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("arsenal_v2_stage")
        
        // cy.wait(2000)
        cy.get('#2210506').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(4) > .btn').click({force:true})
        // cy.wait(2000)
        cy.get('.timeline-centered>article>.timeline-entry-inner>a').find("[id='first_halfrúben\ nevesassisted7']").click({force:true})
    })
})