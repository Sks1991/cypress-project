  describe('Player Page',()=>{
      it('Player Page',()=>{
        cy.openClub("efll1_stage")
        
      // cy.wait(2000)
      cy.get('#2286183').click({force:true})
      // cy.wait(2000)
      cy.get('#players-tab').click({force:true})
      // cy.wait(2000)
      cy.get('#heading0').click({ force: true })
      // cy.wait(2000)
      cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > :nth-child(1) > .checkbox_img > label').click({ force: true })
      // cy.wait(2000)
      cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > .text-center > .btn').click({force:true})
      // cy.wait(2000)
      cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabStatics > :nth-child(2) > #profile-tab').click({force:true})

      // cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .player-timeline > .timeline-game-btn > :nth-child(1)').click({force:true})
    // cy.wait(2000)
    // cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .player-timeline > .timeline-game-btn > :nth-child(1)').contains('Play Second Half Game').click({force:true})

    })
})