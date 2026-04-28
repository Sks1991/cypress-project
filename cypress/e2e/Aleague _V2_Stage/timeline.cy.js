describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("aleague_v2_stage")
        
        // cy.wait(2000)
        cy.get('#mcy-vs-ccm-3june2023').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(4) > .btn').click({force:true})
        // cy.wait(2000)
        cy.get('.timeline-centered>article>.timeline-entry-inner>a').find("[id='first_halfjordan bosassisted6']").click({force:true})
    })
})