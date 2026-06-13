const{test,expect} = require('@playwright/test');
class CheckoutPage{
    constructor(page){
        this.page = page;
    }
    async verifyProductInCheckout(deviceName){
        // await this.page.locator('.media-body > h4.media-heading');
        await expect(await this.page.locator('.media-body > h4.media-heading')).toHaveText(deviceName);
    }

    async clickCheckout(btnName){
        await this.page.locator('button.btn-success:has-text("'+btnName+'")').click();
    }
}
module.exports = CheckoutPage;