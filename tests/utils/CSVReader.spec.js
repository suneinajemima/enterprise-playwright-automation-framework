
import { test, expect } from '@playwright/test';
import { CSVReader } from '../../utils/CSVReader.js';

test('Verify CSV reader functionality', () => {

    const csvReader = new CSVReader();

    const users = csvReader.readAllUsers();

    console.log('All users:', users);

    // const successfulUsers = csvReader.getSuccessfulUsers();

    // console.log('Successful users:', successfulUsers);

    // expect(users.length).toBeGreaterThan(0);
    // expect(successfulUsers.length).toBeGreaterThan(0);

    // const user = csvReader.getUserByEmail('john.smith@example.com');

    // expect(user).toBeDefined();

    // console.log('Selected user:', user);
});
