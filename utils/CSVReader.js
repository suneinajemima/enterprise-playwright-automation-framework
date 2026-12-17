
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';

export class CSVReader {

    constructor() {
        this.csvFilePath = path.resolve(
            process.cwd(),
            'test-data',
            'generated',
            'registered-users.csv'
        );
    }

    readAllUsers() {

        // Check whether the CSV file exists
        if (!fs.existsSync(this.csvFilePath)) {
            throw new Error('CSV file does not exist');
        }

        // Read CSV file content
        const fileContent = fs.readFileSync(
            this.csvFilePath,
            'utf-8'
        );

        // Convert CSV content into JavaScript objects
        const users = parse(fileContent, {
            columns: true,
            skip_empty_lines: true,
            trim: true
        });

        return users;
    }

    // getSuccessfulUsers() {
    //     const users = this.readAllUsers();

    //     return users.filter(
    //         user => user['Signup Status'] === 'SUCCESS'
    //     );
    // }

    // getUserByEmail(email) {
    //     const users = this.getSuccessfulUsers();

    //     return users.find(
    //         user => user.Email === email
    //     );
    // }
}
