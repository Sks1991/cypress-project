// describe('SinglePlayer', () => {

//   // 🔹 For clear cache in every page
//   beforeEach(() => {
//     cy.clearCookies();
//     cy.clearLocalStorage();
//   });

//   it('SinglePlayer page', () => {
    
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
//       cy.get('#players-tab').click({ force: true })
//       cy.wait(2000)
//       cy.get('#heading0').click({force: true})
//       cy.wait(10000)
//       cy.visit('https://fcbayern.plnt.tv/men/games/2025-26/unionberlin-vs-bayernmunich-3-dec-2025/player-plus?widget=single-player#20388')
//       cy.wait(10000)
//       cy.get('#last_game > .player-stats-outer > :nth-child(1) > .checkbox_img > label').click({force: true})
//       cy.wait(2000)
//       cy.get('#last_game > .text-center > .btn').click({force: true})
//       cy.wait(2000)
//       cy.get('.btn-close').click({ force: true })
//       cy.wait(2000)
//       cy.get('#season-to-date-tab').click({force: true})
//       cy.wait(2000)
//       cy.get('#season_to_date > .player-stats-outer > :nth-child(1) > .checkbox_img > label').click({ force: true })
//       cy.wait(2000)
//       cy.get('#last_game > .text-center > .btn').click({force: true})
//       cy.wait(1000)
//       cy.get('.vjs-play-control').click({force: true})
//       cy.wait(3000)
//       cy.get('.btn-close').click({ force: true })

  
//     });
//   });
  