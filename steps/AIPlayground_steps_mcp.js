const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const AIPlaygroundPage = require('../pages/AIPlaygroundPage_mcp');

Given('User launches the website {string}', async function(url) {
  this.aiPlaygroundPage = new AIPlaygroundPage(this.page);
  await this.aiPlaygroundPage.navigateTo(url);
});

When('User clicks the link {string}', async function(linkText) {
  await this.aiPlaygroundPage.clickLink(linkText);
});

Then('User should see the section {string}', { timeout: 10 * 1000 }, async function(sectionName) {
  await this.aiPlaygroundPage.verifySectionVisible(sectionName);
});

When('User clicks the button {string}', async function(buttonText) {
  await this.aiPlaygroundPage.clickButton(buttonText);
});

Then('User should verify the button is still available', async function() {
  await this.aiPlaygroundPage.verifyCatchMeButtonStillAvailable();
});
