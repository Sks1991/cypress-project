describe('Stats Page',()=>{
    it('Stats Page',()=>{
        cy.openClub("wsl_demo")
        
        // cy.wait(2000)
        cy.get('#2475039').check({force:true})
        // cy.wait(2000)
        cy.get('#matches-tab').click({force:true})//stats
        // cy.wait(2000)
        cy.get('#goalhome').click({force:true})//goal home
        // cy.wait(2000)
        cy.get('#goalall').click({force:true})//all goal
        // cy.wait(2000)
        cy.get('#goalaway').click({force:true})//away goal
        // cy.wait(2000)
        // cy.get('.swal2-confirm').click({force:true})
        // cy.wait(3000)
        // cy.get('.vjs-play-control').click({force:true})
    })
})