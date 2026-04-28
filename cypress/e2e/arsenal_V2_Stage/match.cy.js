
describe('Match Page',()=>{
    it('Match Page',()=>{
        cy.openClub("arsenal_v2_stage")
        
        // cy.wait(2000)
        cy.get('#2210506').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(1) > .btn').click({force:true})
        // cy.wait(2000)
        cy.get('#goal').click({force:true})
        // cy.wait(2000)
        cy.get('.fixed-wrapper > .btn').click({force:true})
    })
})