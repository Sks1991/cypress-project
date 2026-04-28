// import MatchPage from "../pages/matchPage"

describe('Stats Page',()=>{
    it('Stats Page',()=>{
        cy.openClub("wolves_stage")

        // cy.wait(2000)
        cy.get('#2561901').click({force:true})
        // cy.wait(2000)
        cy.get('#matches-tab').click({force:true})
        // cy.wait(2000)
        cy.get('#goalhome > .fa').click()
        // cy.wait(2000)
        cy.get('.swal2-confirm').click({force:true})
        // cy.wait(2000)
        cy.get('#goalall').click()
        // cy.wait(2000)
        cy.get('#targetaway > .fa').click()
        

    })
})