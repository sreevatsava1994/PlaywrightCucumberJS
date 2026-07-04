const {devices} = require('@playwright/test');

const config = {
  testDir: './tests',
  testMatch: '**/*.spec.js',
  retries:0,
  // Max time one test can run for
  timeout: 30*1000,
  expect:{
    timeout:5000
  },
  reporter: 'html',
  // Shared settings for all the projects below.
  use:{
    browserName:'chromium',
    headless:false,
    screenshot:'on',
    trace:'on'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], headless:false },
    }
  ]
};

module.exports=config;