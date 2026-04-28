describe('Stats Page',()=>{
    it('Stats Page',()=>{
        cy.openClub("liverpool_women")
        
        // cy.wait(2000)
        cy.get('#2475039').click({ force: true })
        // cy.wait(2000)
        cy.get('#matches-tab').click({ force: true })//stats
        // cy.wait(2000)
        cy.get('#goalhome').click({ force: true })//goal home
        // cy.wait(2000)
        cy.get('#goalall').click({ force: true })//all goal
        // cy.wait(2000)
        cy.get('#goalaway > .fa').click({ force: true })//away goal
              
    })
})