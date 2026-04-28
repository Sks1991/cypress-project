describe('Rugby Super League Stats Page',()=>{
    it('Rugby Super League Stats Page',()=>{
        cy.openClub("rugby_super_league_v1")

// cy.wait(2000)
cy.get('.btn').click({force:true})
// cy.wait(2000)
cy.get('#Wigan-vs-Huddersfield-11july2021').click({force:true})
// cy.wait(2000)
cy.get('.report-btn-wrap > :nth-child(1) > .btn').click()
// cy.wait(2000)
cy.get('#activehome0 > .fa').click({force:true})
// cy.wait(2000)
cy.get('#activeall0').click({force:true})
// cy.wait(2000)
cy.get('#activeaway1').click({force:true})
    })
})