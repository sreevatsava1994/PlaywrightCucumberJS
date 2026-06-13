// const {Given, When, Then} = require('@cucumber/cucumber');
// const {test, expect} = require('@playwright/test');
// const {chromium} = require('playwright');

// Given('User launches {string}', {timeout: 20*1000},async function(URL) {
//     // this.browser = await chromium.launch({headless:false});
//     // this.context = await this.browser.newContext();
//     // this.page = await this.context.newPage();
//     await this.page.goto(URL);
//     let title = 'LoginPage Practise | Rahul Shetty Academy';
//     await expect(this.page).toHaveTitle(title);
// });

// When('User enters valid username and password as {string} and {string}', async function(username, password) {
//     await this.page.locator('#username').fill(username);
//     await this.page.locator('#password').fill(password);
// });

// When('User selects {string} radio button',{timeout: 10*1000},async function(radioBtn){
//     let radioBtnLocator = '//span[contains(text(),"'+radioBtn+'")]';
//     await this.page.locator(radioBtnLocator).check();
//     if(radioBtn === 'User'){
//         console.log('Message on screen: ', await this.page.locator('.modal-body').textContent());
//     }
//     await this.page.locator('#okayBtn').click();
// });

// When('User selects {string} dropdown', async function(drpDown){
//     // This locator is used to identify the first select statement in the DOM
//     let selectLocator = await this.page.locator('select').first();
//     await selectLocator.selectOption({label: drpDown});
// });

// When('User checks terms and conditions checkbox', async function(){
//     await this.page.locator('#terms').check();
// })

// When('User clicks on the {string} button', async function (submitBtn) {
//     await this.page.locator('input[id="signInBtn"]').click();
// });

// Then('User should be redirected to the Dashboard page', {timeout:15*1000},async function () {
//   await expect(this.page).toHaveTitle('ProtoCommerce');
// });