import { expect } from '@playwright/test'
import { test } from '../../fixtures/pageFixture.js'
import { config } from '../../config/environment.js';


test('Verify product listing and product navigation @smoke', async ({ page, homePageFixture, productsPageFixture }) => {

    await homePageFixture.navigate('/');
    await homePageFixture.navigateToProducts();
    await expect(page).toHaveURL(`${config.baseURL}/products`);
    await expect(productsPageFixture.allProductsHeading).toBeVisible();
    await expect(productsPageFixture.productCard.first()).toBeVisible();
    await expect(productsPageFixture.getProductLink('Automatic Espresso Machine')).toBeVisible();
    await productsPageFixture.openProductDetails('Automatic Espresso Machine')

}
)
