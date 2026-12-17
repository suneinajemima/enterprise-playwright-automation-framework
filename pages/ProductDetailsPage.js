import { BasePage } from "./BasePage.js";

export class ProductDetailsPage extends BasePage{
    constructor(page){
        super(page);
        this.addToCart= this.page.getByRole('button', {name: 'Add to Cart'})  
    }


    getProductHeading(productName){
        return this.page.getByRole('heading', { name: productName, exact: true })
    }
    getProductPrice(price){
        return this.page.locator('span.text-3xl').filter({ hasText: price })
    }
}
