const {After, Before} = require('@cucumber/cucumber');
const {chromium} = require('playwright');

// Before(async function(){
//     this.browser = await chromium.launch({headless:false});
//     this.context = await this.browser.newContext();
//     this.page = await this.context.newPage();
// });

Before(async function(){
    // Cloud mode: connect to Azure Playwright service
    this.browser = await chromium.connect({
      wsEndpoint: "wss://eastasia.api.playwright.microsoft.com/playwrightworkspaces/c71d38ac-5bed-4f7f-82ad-415b22524a20/browsers",
      headers: {
        "Authorization": `Bearer c71d38ac-5bed-4f7f-82ad-415b22524a20`
      }
    });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After({tags: '@CheckoutProducts', timeout: 10*1000},async function(){
    // if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
});