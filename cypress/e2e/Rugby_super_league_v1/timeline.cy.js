describe('Rugby Super League Timeline Page',()=>{
    it('Rugby Super League Timeline Page',()=>{
        cy.openClub("rugby_super_league_v1")    

cy.wait(2000)
cy.get('.btn').click({force:true})
// cy.wait(2000)
cy.get('#Wigan-vs-Huddersfield-11july2021').click({force:true})
// cy.wait(2000)
cy.get(':nth-child(2) > .btn').click({force:true})
// cy.wait(2000)
cy.get('#activefirst2 > img').click({force:true})
// cy.wait(2000)
cy.get('#activesecond2 > img').click({force:true})
    })
})