describe('Stats',()=>{
    it('Stats Page',()=>{
        cy.openClub("academy_u23")

        // cy.wait(2000)
        // cy.get('.btn').click()
        // cy.wait(2000)
        cy.get('.checkbox_img > label').click({force:true})
        // cy.wait(2000)
        cy.get(':nth-child(2) > .btn').click()//stats button
        // cy.wait(2000)
        cy.get('#goalhome').click()//home team goal
        // cy.wait(2000)
        cy.get('#targetaway > .fa').click()//away team
        // cy.wait(2000)
        cy.get('#goalall').click()//all goal
        // cy.wait(2000)
        cy.get('.vjs-play-control').click({force:true})//pause
    })
})