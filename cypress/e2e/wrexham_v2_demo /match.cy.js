describe('Match Page',()=>{ 
    it('Match Page',()=>{
        cy.openClub("wrexham_v2_demo")
                    
    // cy.wait(2000)
    cy.get('#wrexham-vs-notts-10apr2023').click({force:true})
    // cy.wait(2000)
    cy.get(':nth-child(1) > .btn').click({force:true})
    // cy.wait(2000)
    cy.get(':nth-child(1) > .catg > .checkbox_img > label').click({force:true})
    // cy.wait(2000)
    cy.get('.fixed-wrapper > .btn').click()
    })
})