
describe('Match',()=>{
   it('match page',()=>{
    cy.openClub("academy_u23")

    // cy.wait(2000)
    // cy.get('.btn').click()
    // cy.wait(2000)
    cy.get('.checkbox_img > label').click({force:true})//checkboxk
    // cy.wait(2000)
    cy.get(':nth-child(3) > .btn').click()//match
    // cy.wait(2000)
    cy.get('#actions-tab').click({force:true})
    // cy.wait(2000)
    cy.get('#goal').click({force:true})
    // cy.wait(2000)
    cy.get('.fixed-wrapper > .btn').click({force:true})
    // cy.wait(2000)
    cy.get('#penalty').click({force:true})
    // cy.wait(2000)
    cy.get('.fixed-wrapper > .btn').click({force:true})


  })
})