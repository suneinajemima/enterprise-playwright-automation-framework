import { BasePage } from "./BasePage";

export class LoginPage extends BasePage{
    constructor(page){
        super(page);
        this.userNameLocator= page.getByPlaceholder('you@example.com');
        this.passwordLocator=page.locator('#password');
        this.signInButton = page.getByRole('button', {'name': "Sign In"});
    }


    async signin(latestRow){
        await this.userNameLocator.fill(latestRow.Email);
        await this.passwordLocator.fill(latestRow.Password)
        await this.signInButton.click()
    }
}