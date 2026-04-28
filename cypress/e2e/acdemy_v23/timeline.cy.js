describe('Timeline ',()=>{
   it('Timeline Page',()=>{
   cy.openClub("academy_u23")

   //  cy.wait(2000)
   //  cy.get('.btn').click()
   //  cy.wait(2000)
    cy.get('.checkbox_img > label').click({force:true})//checkboxk
   //  cy.wait(2000)
    cy.get(':nth-child(4) > .btn').click()//timeline button
   //  cy.wait(2000)
    cy.get('.timeline-centered>article>.timeline-entry-inner>a ').find("[id='first_halforiol soldevila puigassisted12']").click({force:true})
    // cy.get('#first_halforiol\ soldevila\ puigassisted12 > img').click()
    // cy.get('parent div class -> child div class')



   }) 
})