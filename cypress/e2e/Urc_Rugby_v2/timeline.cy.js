describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("urc_rugby_v2")
        
        // cy.wait(2000)
        cy.get('.btn').click()
        // cy.wait(2000)
        cy.get('#stormers-vs-Munster-27may2023').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(4) > .btn').click()
        // cy.wait(2000)
        cy.get('.timeline-centered>article>.timeline-entry-inner>a').find(`[id="first_halfpeter o'mahonypenalty0"]`).click({force:true})
        // cy.wait(2000)
        cy.get('.timeline-centered>article>.timeline-entry-inner>a').find(`[id="second_halfjeremy loughmanpenalty44"]`).click({force:true})


    })
})