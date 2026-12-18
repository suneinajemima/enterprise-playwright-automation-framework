import { test, expect } from '@playwright/test'
import { BasePage } from '../../pages/BasePage';

test('Verify Spree storefront homepage @smoke', async ({ page }) => {

    const basepage = new BasePage(page);
    await basepage.navigate('/');
    const reponse = await page.goto('/');
    expect(reponse.status()).toBe(200);
    await expect(page).toHaveTitle(/.+/);
    await expect(page.getByRole('link', { name: /products/i }).first()).toBeVisible();
})