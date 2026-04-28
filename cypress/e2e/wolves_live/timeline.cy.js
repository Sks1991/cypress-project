describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("wolves_live")

    // cy.wait(2000)
    cy.get('#2561901').click({force:true})     
    // cy.wait(2000)                                                                                                           
    cy.get('#timeline-tab').click({force:true})
    // cy.wait(2000)
    cy.get('#first_halffirsthalfstart0').click({force:true})
    // cy.wait(10000)
    // cy.get('#tab-1half > .timeline-centered').find("[id='first_halfalfie doughtyassisted11']").click({force:true})
    // cy.wait(3000)
    // cy.get('#tab-2half > .timeline-centered').find("[id='second_halfchiedozie ogbeneassisted45']").click({force:true})


    })
})