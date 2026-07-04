const { expect } = require('@playwright/test');

class AIPlaygroundPage_mcp {
  constructor(page) {
    this.page = page;
  }

  async navigateTo(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await expect(this.page).toHaveURL(new RegExp('webdriveruniversity\.com'));
  }

  async clickLink(linkText) {
    const link = this.page.locator('a, button').filter({ hasText: linkText }).first();
    await expect(link).toBeVisible();
    await link.click();
  }

  async verifySectionVisible(sectionName) {
    const sectionHeading = this.page.getByText(sectionName, { exact: true }).first();
    await sectionHeading.scrollIntoViewIfNeeded();
    await expect(sectionHeading).toBeVisible();
  }

  async clickButton(buttonText) {
    const button = this.page.locator('button, a').filter({ hasText: buttonText }).first();
    await expect(button).toBeVisible();
    await button.click();
  }

  async verifyCatchMeButtonStillAvailable() {
    const button = this.page.locator('button').filter({ hasText: 'Catch me' }).first();
    await expect(button).toBeVisible();
  }
}

module.exports = AIPlaygroundPage_mcp;
