describe('Player Page', () => {
    it('Player Page', () => {
        cy.openClub("wrexham_v2_demo")
        
    // cy.wait(2000)
    cy.get('#wrexham-vs-notts-10apr2023').click({force:true})
    // cy.wait(2000)
    cy.get(':nth-child(3) > .btn').click()
    // cy.wait(2000)
    cy.get('#heading1').click({force:true})
    // cy.wait(2000)
    cy.get('#collapse1 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > :nth-child(1) > .checkbox_img > label > .player-actions').click({ force: true })
    // cy.wait(1000)
    cy.get('#collapse1 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > .text-center > .btn').click()
    // cy.wait(1000)
    cy.get('#profile-tab').click({force:true})
    // cy.wait(2000)
    cy.get('#collapse1>.card-body>.tab-wrapper>.tab-content>.tab-pane>.player-timeline>.row>.col-6').contains("Play First Half Game").click({ force: true })

    
    })
})