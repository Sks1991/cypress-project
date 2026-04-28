// describe('Timeline', () => {

//   // 🔹 For clear cache in every page
//   beforeEach(() => {
//     cy.clearCookies();
//     cy.clearLocalStorage();
//   });

//   it('Timeline page', () => {
    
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
//       cy.get('#timeline-tab').click({force:true})
//       cy.wait(2000)
//       cy.get('#first_halffirsthalfstart0').click({force:true})
//       cy.wait(2000)
    
//     });
//   });
  