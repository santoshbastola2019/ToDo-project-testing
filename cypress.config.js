const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl:
      "https://61efe41b61d5000008577c36--fervent-einstein-405a63.netlify.app",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
