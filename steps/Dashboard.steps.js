const {Given, When, Then} = require('@cucumber/cucumber');
const DashboardPage = require('../pages/DashboardPage');

Then('User should be redirected to the Dashboard page', {timeout:15*1000},async function () {
    this.dashboardPage = new DashboardPage(this.page);
    await this.dashboardPage.verifyDashboardPageTitle('ProtoCommerce');
});

Then('User sees all the products on the screen', async function(){
    await this.dashboardPage.printAllProductDetails();
});

Then('User selects Add to cart for {string} device',async function(deviceName){
    await this.dashboardPage.addToCart(deviceName);
});

Then('User clicks checkout button', async function(){
    await this.dashboardPage.clickCheckout();
});