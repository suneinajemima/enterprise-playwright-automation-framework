import{ expect} from '@playwright/test';
import { config } from '../../config/environment.js';
import {test} from '../../fixtures/pageFixture.js'

test('Validate sign up functionality', async({csvHelperFixture, testDataGeneratorFixture, signUpPageFixture, accountPageFixture,page})=>{
    
    const user= testDataGeneratorFixture.generateUser();
    let signupSuccessful= false;
    try{
        await signUpPageFixture.navigate(`${config.baseURL}/account/register`);
        await signUpPageFixture.registerUser(user);
        await expect(page).toHaveURL(/\/account$/);
        await expect(accountPageFixture.accountHeading).toBeVisible();
        signupSuccessful = true;
    }
    catch (error) {
    console.error('Sign up failed:', error);
    throw error;}
     if(signupSuccessful==true){
        await csvHelperFixture.saveUserData(user,'SUCCESS');
        await accountPageFixture.signOut();
        await expect(page).toHaveURL(/\/account/)
     }

     
    

})
