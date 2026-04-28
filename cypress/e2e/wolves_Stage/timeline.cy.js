// import MatchPage from "../pages/matchPage"

describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("wolves_stage")

        // cy.wait(2000)
        cy.get('#2561901').click({force:true})
        // cy.wait(2000)
        cy.get('#timeline-tab').click({force:true})
        // cy.wait(2000)
        cy.get('#first_halffirsthalfstart0').click({force:true})
        // cy.wait(10000)
        // cy.get('.timeline-stats').find("[id='second_halfpedro netoassisted52']").click()

        // cy.get('#first_halfboubacar\ kamaraassisted17 > img').click()
    })
})