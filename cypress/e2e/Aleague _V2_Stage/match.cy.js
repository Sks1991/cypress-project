describe('Match Page',()=>{
    it('Match Page',()=>{
        cy.openClub("aleague_v2_stage")

        // cy.wait(2000)
        cy.get('#mcy-vs-ccm-3june2023').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(1) > .btn').click({force:true})
        // cy.wait(2000)
        cy.get('#goal').click({force:true})
        // cy.wait(2000)
        cy.get('.fixed-wrapper > .btn').click({force:true}) 
    })
})