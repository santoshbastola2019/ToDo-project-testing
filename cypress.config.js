const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl:
      "https://61efe41b61d5000008577c36--fervent-einstein-405a63.netlify.app",

    reporter: "mochawesome",
    reporterOptions: {
      reportDir: "cypress/reports",
      overwrite: false, // keep multiple JSONs per spec
      html: false, // HTML generated after merging
      json: true,
    },

    setupNodeEvents(on, config) {
      // Register Mochawesome plugin
      require("cypress-mochawesome-reporter/plugin")(on);

      // Disable screenshots & videos completely
      on("before:run", () => {
        config.screenshotsFolder = false;
        config.video = false;
      });

      return config;
    },

    // Disable screenshots/videos globally just in case
    screenshotsFolder: false,
    video: false,
  },
});
