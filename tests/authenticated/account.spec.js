
import { expect } from '@playwright/test';
import { test } from '../../fixtures/pageFixture.js';
import { config } from '../../config/environment.js';

test('Verify authenticated user account details', async ({
    accountPageFixture,
    csvReaderFixture
}) => {

    // Read all users from CSV
    const users = csvReaderFixture.readAllUsers();


    // Validate that successful users exist
    expect(users.length).toBeGreaterThan(0);

    // Get the latest successful user
    const lastUser = users.at(-1);

    // Navigate to account page
    await accountPageFixture.navigate(`${config.baseURL}/account`);

    // Validate account overview
    await expect(accountPageFixture.accountHeading).toBeVisible();

    // Validate logged-in user's email
    await expect(accountPageFixture.displayedEmail).toHaveText(lastUser.Email);

});
