describe('Player Page', () => {
    it('Player Page', () => {
        cy.openClub("wsl_demo")
        
        // cy.wait(2000)
        cy.get('#2475039').check({ force: true })
        // cy.wait(2000)
        cy.get('#players-tab').click({force:true})
        // cy.wait(2000)
        cy.get('#heading0').click({ force: true })
        // cy.wait(2000)
        cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > :nth-child(1) > .checkbox_img > label > .player-actions').click({ force: true })
        // cy.wait(2000)
        cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > .text-center > .btn').click({force:true})
        // cy.wait(2000)
        cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabStatics > :nth-child(2) > #profile-tab').click({force:true})
        // cy.wait(2000)
        cy.get('.tab-content>.tab-pane>.player-timeline>.timeline-game-btn>.col-6>').contains('Play First Half Game').click({force:true})
        // cy.wait(2000)
        cy.get('.tab-content>.tab-pane>.player-timeline>.timeline-game-btn>.col-6>').contains('Play Second Half Game').click({force:true})
        
    })
})  