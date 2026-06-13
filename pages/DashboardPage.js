const {test, expect} = require('@playwright/test');
class DashboardPage{
    constructor(page){
        this.page = page;
    }
    async verifyDashboardPageTitle(titleName){
        await expect(this.page).toHaveTitle(titleName);
        await expect(this.page.locator('.container > .navbar-brand')).toHaveText('ProtoCommerce Home');
    }

    async printAllProductDetails(){
        let cardTitles = await this.page.locator('div.card-body');
        let countTitles = await cardTitles.count();
        console.log("Count: "+ countTitles);
        for(let i=0;i<countTitles;i++){
            // let name = await cardTitles.nth(i).locator('.card-title').textContent();
            let name = await cardTitles.nth(i).locator('.card-title').innerText();
            let price = await cardTitles.nth(i).locator('h5').textContent();
            console.log(`Name: ${name} Price: ${price}`);
            // console.log("Name: "+name+" Price: "+price);     
        }
    }

    async addToCart(deviceName){
        let cartLocator = 'app-card:has(div.card-body a:has-text("'+deviceName+'")) button';
        await this.page.locator(cartLocator).click();
        console.log("Added device: "+deviceName);
    }

    async clickCheckout(){
        await this.page.locator('a:has-text("Checkout")').click();
    }
}
module.exports = DashboardPage;