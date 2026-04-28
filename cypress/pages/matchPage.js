class matchPage{

openActions(){
cy.get('#actions-tab').click({force:true})
}

clickGoal(){
cy.get('#goal').click({force:true})
}

clickShots(){
cy.get('#target').click({force:true})
}

clickPenalty(){
cy.get('#penalty').click({force:true})
}

}

export default matchPage