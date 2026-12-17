import {test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { ProductDetailsPage } from '../pages/ProductDetailsPage.js';
import { AccountPage } from '../pages/AccountPage.js';
import { SignupPage } from '../pages/SignupPage.js';
import { TestDataGenerator } from '../utils/testDataGenerator.js';
import { CSVHelper } from '../utils/CSVHelper.js';
import { LoginPage } from '../pages/LoginPage.js';
import { CSVReader } from '../utils/CSVReader.js';

export const test =base.extend({
    homePageFixture: async({page}, use)=>{
        const homepage= new HomePage(page);
        await use(homepage);
    },

    productsPageFixture: async({page}, use)=>{
        const productpage= new ProductsPage(page);
        await use(productpage);
    },

    productDetailsPageFixture: async({page}, use)=>{
        const productdetailpage= new ProductDetailsPage(page);
        await use(productdetailpage);
    },

    accountPageFixture: async({page}, use)=>{
        const accountPage= new AccountPage (page);
        await use(accountPage);
    },
    signUpPageFixture: async({page}, use)=>{
        const signUpPage= new SignupPage(page);
        await use(signUpPage);
    },
    testDataGeneratorFixture: async({page}, use)=>{
       const testdatagenerator = new TestDataGenerator();
       await use(testdatagenerator);
    },
    csvHelperFixture: async({page},use)=>{
        const csvhelper =new CSVHelper();
        await use(csvhelper);
    },
    loginPageFixture: async({page}, use)=>{
        const loginpage= new LoginPage(page);
        await use(loginpage)
    },
    csvReaderFixture: async({page}, use)=>{
        const csvreader = new CSVReader();
        await use(csvreader)
    }
})