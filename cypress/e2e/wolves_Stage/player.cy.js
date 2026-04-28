// import MatchPage from "../pages/matchPage"

describe('Player Page', () => {
    it('Player Page', () => {
        cy.openClub("wolves_stage")
        
        // cy.wait(2000)
        cy.get('#2561901').click({ force: true })
        // cy.wait(2000)
        cy.get('#players-tab').click({ force: true })
        // cy.wait(2000)
        cy.get('#heading0').click()
        // cy.wait(2000)
        cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > :nth-child(1) > .checkbox_img > label > .player-actions').click({ force: true })
        // cy.wait(1000)
        cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > .text-center > .btn').click()
        // cy.wait(1000)
        cy.get('#profile-tab').click({force:true})
        // cy.wait(2000)
        cy.get('#collapse1>.card-body>.tab-wrapper>.tab-content>.tab-pane>.player-timeline>.row>.col-6').contains("Play First Half Game").click({ force: true })
        // cy.wait(5000)
        // cy.get('#collapse1>.card-body>.tab-wrapper>.tab-content>.tab-pane>.player-timeline>.row>.col-6').contains("Play Second Half Game").click({ force: true })





    })
})