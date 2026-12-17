import { BasePage } from "./BasePage.js";

export class ProductsPage extends BasePage {
    constructor(page) {
        super(page);
        this.allProductsHeading = this.page.getByRole('heading', { name: 'All Products' });
        this.productCard = this.page.locator(".group.relative");
    }

    getProductLink(productName) {
        return this.page.getByRole('link', { name: productName, exact: true }).first();
    }

    async openProductDetails(productName) {
        await this.getProductLink(productName).click();
    }
}