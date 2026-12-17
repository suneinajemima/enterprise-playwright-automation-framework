
import { BasePage } from './BasePage.js';

export class SignupPage extends BasePage {

    constructor(page) {
        super(page);

        this.firstNameInput = page.getByLabel('First name');
        this.lastNameInput = page.getByLabel('Last name');
        this.emailInput = page.getByLabel('Email');
        this.passwordInput = page.getByLabel('Password', { exact: true });
        this.confirmPasswordInput = page.getByLabel('Confirm Password');
        this.termsCheckbox = page.getByRole('checkbox');
        this.createAccountButton = page.getByRole('button', {
            name: 'Create Account',
            exact: true
        });
    }

    async registerUser(user) {
        
        await this.firstNameInput.fill(user["First Name"]);
        await this.lastNameInput.fill(user["Last Name"]);
        await this.emailInput.fill(user["Email id"]);
        await this.passwordInput.fill(user["Password"]);
        await this.confirmPasswordInput.fill(user["Password"]);
        await this.termsCheckbox.check();
        await this.createAccountButton.click();
    }
}
