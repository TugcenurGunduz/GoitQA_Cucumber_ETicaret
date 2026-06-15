const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const preprocessor = require('@badeball/cypress-cucumber-preprocessor');
const createEsbuildPlugin = require('@badeball/cypress-cucumber-preprocessor/esbuild');

module.exports = defineConfig({
  e2e: {
    // Güvenlik duvarlarını aşmak için tarayıcı kimliği
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    
    async setupNodeEvents(on, config) {
      // Sizin sürümünüzün desteklediği orijinal metot ile değiştirildi:
      await preprocessor.addCucumberPreprocessorPlugin(on, config);

      // ESBuild preprocessor'ı yapılandır
      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin.default(config)],
        })
      );

      return config;
    },

    // Test Yapılandırmaları
    specPattern: 'cypress/e2e/features/**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    baseUrl: 'https://www.edu.goit.global/account/login',
    viewportWidth: 1280,
    viewportHeight: 720,
    
    // Zaman Aşımı (Timeout) Ayarları
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    
    // Medya ve Dosya Klasörleri
    video: true,
    screenshotOnRunFailure: true,
    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/videos',
    downloadsFolder: 'cypress/downloads',
    fixturesFolder: 'cypress/fixtures',
    
    // Güvenlik ve Deneysel Özellikler
    chromeWebSecurity: false,
    experimentalStudio: true,
    
    env: {
      ENVIRONMENT: 'test'
    }
  },
  component: {
    devServer: {
      framework: 'create-react-app',
      bundler: 'webpack'
    }
  }
});