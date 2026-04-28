describe('Stats Page',()=>{
    it('Stats Page',()=>{
        cy.openClub("eflch_stage") 

        // cy.wait(2000)
        // cy.get('.btn').click()
        // cy.wait(2000)       
        cy.get('#2286087').click({ force: true })
        // cy.wait(2000)
        cy.get('#matches-tab').click()//stats
        // cy.wait(2000)
        cy.get('#goalhome').click()//goal home
        // cy.wait(2000)
        cy.get('#goalall').click()//all goal
        // cy.wait(2000)
        cy.get('#goalaway > .fa').click()//away goal
        // cy.wait(5000)
        cy.get('.swal2-confirm').click({force:true})
        // cy.wait(5000)
        cy.get('.vjs-play-control').click({force:true})
    })

})