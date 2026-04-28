// describe('Stats', () => {

//   // 🔹 For clear cache in every page
//   beforeEach(() => {
//     cy.clearCookies();
//     cy.clearLocalStorage();
//   });

//   it('Stats page', () => {
    
//     // 🔹 Visit main website
//     cy.visit('https://fcbayern.plnt.tv/');

//     // 🔹 Handle cross-origin login page (https://id-q.fcbayern.com)
//   cy.origin('https://id-q.fcbayern.com/auth/', () => {
//   cy.get('#username').clear().type('haube@taube.de').click({force: true});
//   cy.get('#password').clear().type('Init123!').click({force: true});
//   cy.get('.button.primary-button').click({force : true});

//    });

      
//       cy.wait(2000)
//       cy.get('#unionberlin-vs-bayernmunich-3-dec-2025').click({force: true})
//       cy.wait(2000)
//       cy.get('#matches-tab').click({force:true})
//       cy.wait(2000)
//       cy.get('#targethome').click({force:true})
//       cy.wait(2000)
//       cy.get('#targetall').click({force:true})
//       cy.wait(2000)
//       cy.get('#targetaway').click({force:true})
//       cy.wait(2000)
  
//     });
//   });
  