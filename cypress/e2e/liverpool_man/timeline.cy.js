describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("liverpool_man")
        
        // cy.wait(2000)
        cy.get('#2444496').click({force:true})
        // cy.wait(2000)
        cy.get('#timeline-tab').click({force:true})
        // cy.wait(2000)
        cy.get('#first_halffirsthalfstart0').click({force:true})
        

    })
})