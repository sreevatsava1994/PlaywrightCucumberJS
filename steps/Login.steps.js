const {Given, When, Then} = require('@cucumber/cucumber');
const LoginPage = require('../pages/LoginPage');


Given('User launches {string} and verify the title is {string}', {timeout: 20*1000},async function(URL,title) {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.navigatetoURL(URL,title);
});

When('User enters valid username and password as {string} and {string}', async function(username, password) {
    await this.loginPage.enterCredentials(username,password);
});

When('User selects {string} radio button',{timeout: 10*1000},async function(radioBtn){
    await this.loginPage.selectUserRole(radioBtn);
});

When('User selects {string} dropdown', async function(drpDown){
    await this.loginPage.selectUserProfession(drpDown);
});

When('User checks terms and conditions checkbox', async function(){
    await this.loginPage.selectTermsAndConditions();
})

When('User clicks on the {string} button', async function (submitBtn) {
    await this.loginPage.clickSubmitButton(submitBtn);
});

Then('User verifies the error message displayed as {string}', async function(message){
    await this.loginPage.validateLoginError(message);
});

