
import { test, expect } from '@playwright/test';
import { CSVHelper } from '../../utils/CSVHelper.js';

test('Verify CSV user data storage', async () => {

    const csvHelper = new CSVHelper();

    const user = {
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@example.com',
        password: 'Test@1234'
    };

    await csvHelper.saveUserData(user, 'SUCCESS');

    console.log('CSV record created successfully');
});
