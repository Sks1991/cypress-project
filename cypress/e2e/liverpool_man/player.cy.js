describe('Player Page',()=>{
    it('Player Page',()=>{
        cy.openClub("liverpool_man")
            
        // cy.wait(2000)
        cy.get('#2444496').click({force:true})
        // cy.wait(2000)
        cy.get('#players-tab').click({force:true})   
        // cy.wait(2000)
        cy.get('#heading0').click()  
        // cy.wait(2000)
        cy.get('#passes116535').click({force:true}) 
        // cy.wait(2000)
        cy.get('#collapse0 > .card-body > .tab-wrapper > #myTabContent > .tab-pane > .row > .col-sm-12 > .text-center > .btn').click()

        //    cy.wait(5000)
        //     cy.get('#collapse0 > .card-body > .mb-1 > .col-sm-12 > :nth-child(1) > .checkbox_img > label > .player-actions').click({force:true})
        //   cy.get('#collapse0 > .card-body > .mb-1 > .col-sm-12 > .text-center > .btn').click()
        // cy.wait(10000)
        // cy.get('#collapse0 > .card-body > .player-timeline > .row > .col-6 > #activefirsthalfAlisson').click()
        // cy.wait(7000)
        // cy.get('#collapse0 > .card-body > .player-timeline > .row > .col-6 > #activesecondhalfAlisson').click()


    //   '.player-timeline > .timeline-game > .col-6 > #activesecondhalfNélson Semedo'
    })
})