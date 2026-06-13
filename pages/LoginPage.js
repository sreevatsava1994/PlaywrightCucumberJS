const {test, expect} = require('@playwright/test');
class LoginPage{

    constructor(page){
        this.page = page;
    }

    async navigatetoURL(URL,title){
        await this.page.goto(URL);
        await expect(this.page).toHaveTitle(title);
    }

    async enterCredentials(username,password){
        await this.page.locator('#username').fill(username);
        await this.page.locator('#password').fill(password);
    }

    async selectUserRole(role){
        let radioBtnLocator = '//span[contains(text(),"'+role+'")]';
        await this.page.locator(radioBtnLocator).check();
        if(role === 'User'){
            console.log('Message on screen: ', await this.page.locator('.modal-body').textContent());
            await this.page.locator('#okayBtn').click();
        }
    }

    async selectUserProfession(profession){
        // This locator is used to identify the first select statement in the DOM
        let selectLocator = await this.page.locator('select').first();
        await selectLocator.selectOption({label: profession});
    }

    async selectTermsAndConditions(){
        await this.page.locator('#terms').check();
    }

    async clickSubmitButton(buttonName){
        // await this.page.locator('input[value="'+buttonName+'"]').click(); 
        await this.page.getByText('Sign In').click();
    }

    async validateLoginError(message){
        await expect(this.page.locator('div[style="display: block;"]')).toBeVisible();
        let errorText = await this.page.locator('div[style="display: block;"]').innerText();
        console.log("Error message is: ", errorText);
    }
}
module.exports = LoginPage;