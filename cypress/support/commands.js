Cypress.Commands.add("openClub", (clubName) => {

  cy.fixture("club").then((data) => {

    cy.visit(data[clubName])

  })

})