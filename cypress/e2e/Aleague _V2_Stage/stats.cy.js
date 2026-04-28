describe('Stats Page',()=>{
    it('Stats Page',()=>{
        cy.openClub("aleague_v2_stage")

        // cy.wait(2000)
        cy.get('#mcy-vs-ccm-3june2023').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(2) > .btn').click({force:true})
        // cy.wait(2000)
        cy.get('#savehome').click({force:true})//savehome
        // cy.wait(2000)
        cy.get('#saveall').click({force:true})//all event
        // cy.wait(2000)
        cy.get('#saveaway').click({force:true})//away
        // cy.wait(2000)
        // cy.get('.swal2-confirm').click({force:true})

    })
})