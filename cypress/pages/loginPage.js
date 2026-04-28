
class loginPage{

visit(url){
cy.visit(url)
}

clickLogin(){
cy.get('.btn').click({force : true})
}

clickSeason(){
cy.get('#2025-26,#2024-25,#2023-24,#2022-23,#2022-23,#2020-21').click({force : true})
}

clickSearch(){
cy.get('#dropDownTeamInput').click({force : true})
}

clickLanguage(){
cy.get('#dropdown-btn').click({force : true})
}

clickMulti(){
cy.get('#multiple0').click({force : true})
}

clickallMatch(){
cy.get('#season').click({force : true})
}

clickMatch(){
cy.get('#2562174').click({force : true})
}




}

export default loginPage