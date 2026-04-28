import matchPage from "../../pages/matchPage"

describe('Match Page',()=>{
    it('Match Page',()=>{
        cy.openClub("wolves_stage")

        // cy.wait(2000)
        cy.get('#2561901').click({force:true})
        // cy.wait(2000)
        cy.get('#actions-tab').click({force:true})
        // cy.wait(2000)
        cy.get('#goal').click({force:true})
        // cy.wait(2000)
        cy.get('.fixed-wrapper > .btn').click({force:true})
        // cy.wait(2000)
        // cy.get('#penalty').click({force:true})
        // cy.wait(2000)
        // cy.get('.fixed-wrapper > .btn').click({force:true})





//         import MatchPage from '../../pages/matchPage'

// const matchPage = new MatchPage()

// describe('Match Test', () => {

// it('match page', () => {

// cy.fixture('club').then((data) => {

// matchPage.visit(data.wolves)

// matchPage.clickLogin()
// matchPage.selectCheckbox()
// matchPage.openMatch()
// matchPage.clickActions()
// matchPage.clickGoal()
// matchPage.clickSave()
// matchPage.clickPenalty()
// matchPage.clickSave()

// })

// })

// })
    })
})







