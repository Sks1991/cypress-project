// describe('Match', () => {

//   // 🔹 For clear cache in every page
//   beforeEach(() => {
//     cy.clearCookies();
//     cy.clearLocalStorage();
//   });

//   it('Match page', () => {
    
//     // 🔹 Visit main website
//     cy.visit('https://fcbayern.plnt.tv/');

//     // 🔹 Handle cross-origin login page (https://id-q.fcbayern.com)
//     cy.origin('https://id-q.fcbayern.com', () => {
//       cy.get('#username').clear().type('haube@taube.de', { force: true });
//       cy.get('#password').clear().type('Init123!', { force: true });
//       cy.get('.button.primary-button').click({ force: true });
//     });

//     // 🔹 Wait for redirection and perform actions on Match page
//     cy.wait(2000);
//     cy.get('#unionberlin-vs-bayernmunich-3-dec-2025').click({ force: true });
//     cy.wait(2000);
//     cy.get('#goal').click({ force: true });
//     cy.wait(2000);
//     cy.get('.fixed-wrapper > .btn').click({ force: true });
//   });
// });
