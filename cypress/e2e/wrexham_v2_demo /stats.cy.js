describe('Player Page', () => {
    it('Player Page', () => {
        cy.openClub("wrexham_v2_demo")
            
    // cy.wait(2000)
    cy.get('#wrexham-vs-notts-10apr2023').click({force:true})
    // cy.wait(2000)
    cy.get(':nth-child(2) > .btn').click()
    // cy.wait(2000)
    cy.get('#goalhome').click()
    // cy.wait(3000)
    cy.get('#penaltyall').click()
    // cy.wait(3000)
    cy.get('#targetaway').click()
    })
})