import { BasePage } from "./BasePage.js";

export class HomePage extends BasePage{
    constructor(page){
        super(page);
        this.shopAllLink= this.page.getByRole('link', {name: "Shop All"});
    }


    async navigateToProducts(){
        await this.shopAllLink.click();
    }
}