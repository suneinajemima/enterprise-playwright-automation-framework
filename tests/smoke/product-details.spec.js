import { expect } from '@playwright/test'
import { config } from '../../config/environment.js';
import { test } from '../../fixtures/pageFixture.js';


test('Verify product details page @smoke', async ({ page, homePageFixture, productsPageFixture, productDetailsPageFixture }) => {

    await homePageFixture.navigate('/');
    await homePageFixture.navigateToProducts();
    await productsPageFixture.openProductDetails('Automatic Espresso Machine');
    await expect(page).toHaveURL(`${config.baseURL}/products/automatic-espresso-machine`);
    await expect(page).toHaveTitle('Automatic Espresso Machine | Spree Commerce Demo | Suneina');
    await expect(productDetailsPageFixture.getProductHeading('Automatic Espresso Machine')).toBeVisible();
    await expect(productDetailsPageFixture.getProductPrice('$879.99')).toBeVisible();
    await expect(productDetailsPageFixture.addToCart).toBeVisible();

}

)