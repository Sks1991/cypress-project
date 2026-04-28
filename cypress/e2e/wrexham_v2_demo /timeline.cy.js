describe('Timeline Page',()=>{
    it('Timeline Page',()=>{
        cy.openClub("wrexham_v2_demo")      
        
    // cy.wait(2000)
    cy.get('#wrexham-vs-notts-10apr2023').click({force:true})
    // cy.wait(2000)
    cy.get(':nth-child(4) > .btn').click()
    // cy.wait(2000)
    cy.get('#first_halffirsthalfstart0').click({force:true})
    // cy.get('.timeline-centered').find("[id='first_halfthomas o'connorassisted8']").click({force:true})
    // cy.get('.timeline-centered>article >.timeline-entry-inner>.timeline-score>a').find("[id='first_halfthomas o\'connorassisted8']").click({force:true})
   
  
    })
})