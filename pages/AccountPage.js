
import { BasePage } from './BasePage.js';

export class AccountPage extends BasePage {

    constructor(page) {
        super(page);

        this.accountHeading = page.getByRole('heading', {
            name: 'Account Overview'
        });

        this.signOutLink = page.getByRole('button', {
            name: 'Sign Out'
        });
        this.displayedEmail= page.locator('.text-sm.text-sm.text-gray-500.truncate');
    }

    async signOut() {
        await this.signOutLink.click();
    }
}
