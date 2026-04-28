describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("liverpool_women")
        
        // cy.wait(2000)
        cy.get('#2475039').click({force:true})
        // cy.wait(2000)
        cy.get('#timeline-tab').click()
        // cy.wait(2000)
        cy.get('#first_halffirsthalfstart0').click({force:true})
    })
})