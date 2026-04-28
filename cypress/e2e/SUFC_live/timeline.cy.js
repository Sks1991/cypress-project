describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("sufc_live") 
           
        // cy.wait(2000)
        cy.get('.btn').click({force:true})
        // cy.wait(2000)
        cy.get('#2566385').click({force:true})
        // cy.wait(2000)
        cy.get('#timeline-tab').click({force:true})
        // cy.wait(2000)
        cy.get('#first_halffirsthalfstart0').click({force:true})
        // cy.wait(2000)
        // cy.get('.timeline-stats').find("[id='second_halfpedro netoassisted52']").click()

        // cy.get('#first_halfboubacar\ kamaraassisted17 > img').click()
    })
})