import { test, expect } from '@playwright/test';
import { config } from '../../config/environment.js';

test('Product API validation', async ({ request }) => {
    const response = await request.get(`${config.apiURL}/products`, {
        headers: {
            'X-Spree-Api-Key': config.apiKey
        }
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    for (const product of responseBody.data) {
        console.log(product.name);

        expect.soft(product.id).toBeTruthy();
        expect.soft(product.name).toBeTruthy();
        expect.soft(product.slug).toBeTruthy();

        expect.soft(product.in_stock).toBe(true);
        expect.soft(product.purchasable).toBe(true);
        expect.soft(product.available).toBe(true);

        expect.soft(product.price).toBeTruthy();
        expect.soft(product.price.currency).toBe('USD');
        expect.soft(Number(product.price.amount)).toBeGreaterThan(0);

        expect.soft(Array.isArray(product.tags)).toBe(true);
        expect.soft(product.tags.length).toBeGreaterThan(0);

        expect.soft(product).toHaveProperty('original_price');
        expect.soft(product.original_price).toBeNull();
    }
});

test('Negative API testing',async({request})=>{
    const response = await request.get(`${config.apiURL}/products`);
    expect(response.status()).toBe(401);
})

test('Invalid API key testing',async({request})=>{
    const response = await request.get(`${config.apiURL}/products`,{
        headers: {
            'X-Spree-Api-Key': 'invalid_key_123'
        }});
    expect(response.status()).toBe(401);
})