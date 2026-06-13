const {Given,When,Then} = require('@cucumber/cucumber');
const checkoutPage = require('../pages/CheckoutPage');
const CheckoutPage = require('../pages/CheckoutPage');

Then('User verifies {string} is displayed in Checkout page', async function(deviceName){
    this.checkoutPage = new CheckoutPage(this.page);
    await this.checkoutPage.verifyProductInCheckout(deviceName);
});

Then('User clicks {string} button',async function(btnName){
    await this.checkoutPage.clickCheckout(btnName);
});