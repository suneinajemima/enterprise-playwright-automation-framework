
import { createObjectCsvWriter } from 'csv-writer';
import fs from 'node:fs';
import path from 'node:path';

export class CSVHelper {

    constructor() {
        this.csvFilePath = path.resolve(
            process.cwd(),
            'test-data',
            'generated',
            'registered-users.csv'
        );
    }

    async initializeCSV() {

        await fs.promises.mkdir(
            path.dirname(this.csvFilePath),
            { recursive: true }
        );

        const csvWriter = createObjectCsvWriter({
            path: this.csvFilePath,
            header: [
                { id: 'firstName', title: 'First Name' },
                { id: 'lastName', title: 'Last Name' },
                { id: 'email', title: 'Email' },
                { id: 'password', title: 'Password' },
                { id: 'status', title: 'Signup Status' },
                { id: 'createdAt', title: 'Created At' }
            ],
            append: fs.existsSync(this.csvFilePath)
        });

        return csvWriter;
    }

    async saveUserData(user, status) {

        // Get the configured CSV writer
        const csvWriter = await this.initializeCSV();

        // Prepare the user record
        const record = {
            firstName: user[["First Name"]],
            lastName: user["Last Name"],
            email: user["Email id"],
            password: user["Password"],
            status: status,
            createdAt: new Date().toISOString()
        };

        // Write the record into CSV
        await csvWriter.writeRecords([record]);

        console.log(`User data saved: ${user["Email id"]}`);
    }
}
