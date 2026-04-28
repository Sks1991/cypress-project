describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("clubbrugge_stage")
        
        // cy.wait(2000)
        cy.get('#2563672').click({ force: true })
        // cy.wait(2000)
        cy.get('#timeline-tab').click()
        // cy.wait(2000)
        cy.get('#first_halffirsthalfstart0').click({force:true})
    })
})