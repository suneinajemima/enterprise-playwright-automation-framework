import{expect} from '@playwright/test'
import { config } from '../../config/environment';
import {test} from '../../fixtures/pageFixture.js'


test('Verify signin functionality', async({csvReaderFixture,page, loginPageFixture,accountPageFixture })=>{
  
  await loginPageFixture.navigate(`${config.baseURL}/account`);
  
  const users = csvReaderFixture.readAllUsers();
  const lastRow = users.at(-1);
  expect(lastRow).toBeDefined();
  await loginPageFixture.signin(lastRow);
  await expect(accountPageFixture.accountHeading).toBeVisible();
  await expect(accountPageFixture.displayedEmail).toHaveText(lastRow.Email);
  await accountPageFixture.signOut();
  await expect(page).toHaveURL(/\/account/)



})