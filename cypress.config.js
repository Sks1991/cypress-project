    // cypress.config.js
    const { defineConfig } = require("cypress");

    module.exports = defineConfig({
      reporter: 'cypress-mochawesome-reporter',
      reporterOptions: {
        charts: true,
        reportPageTitle: 'Cypress Test Report',
        embeddedScreenshots: true,
        inlineAssets: true, // Embeds assets directly into the HTML
      },
      e2e: {
        setupNodeEvents(on, config) {
          require('cypress-mochawesome-reporter/plugin')(on);
        },
      },
    });