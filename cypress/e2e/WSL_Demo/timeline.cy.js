describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("wsl_demo")
        
        // cy.wait(2000)
        cy.get('#2475039').check({force:true})
        // cy.wait(2000)
        cy.get('#timeline-tab').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(1) > .form-check-label').click({force:true})
        // cy.wait(2000)
        cy.get('#tab-1half > .timeline-centered').find("[id='first_halffirsthalfstart0']").click({force:true})
        
     })
})