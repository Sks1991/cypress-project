describe('Player Page',()=>{
    it('Player Page',()=>{
        cy.openClub("arsenal_v2_stage")
        
        // cy.wait(2000)
        cy.get(':nth-child(1) > .matches_list > .checkbox_img > label').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(3) > .btn').click()
        // cy.wait(2000)
        cy.get('#heading0').click({ force: true })
        // cy.wait(2000)
        cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > :nth-child(1) > .checkbox_img > label').click({ force: true })
        // cy.wait(2000)
        cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > .text-center > .btn').click({force:true})
        // cy.wait(2000)
        cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabStatics > :nth-child(2) > #profile-tab').click({force:true}) 
        // cy.wait(2000)
        cy.get('.col-6').contains('Play First Half Game').click({force:true})
        // cy.wait(2000)
        cy.get('.col-6').contains('Play Second Half Game').click({force:true})
        // cy.wait(2000)
        cy.get('#players-tab').click({ force: true })
        
      
    })
})