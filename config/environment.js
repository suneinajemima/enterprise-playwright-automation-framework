
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Select environment; default to QA
const environment = process.env.TEST_ENV || 'qa';

// Load the selected environment file
const envPath = path.resolve(
  __dirname,
  'environments',
  `${environment}.env`
);

// Load the file only if it exists (local runs).
// On CI there is no file: values come from GitHub secrets as environment variables.
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

// Validate required variables
const requiredVariables = ['BASE_URL', 'API_URL', 'API_KEY'];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing required environment variable: ${variable}`);
  }
}

// Export configuration
export const config = {
  environment,
  baseURL: process.env.BASE_URL,
  apiURL: process.env.API_URL,
  apiKey: process.env.API_KEY
};

console.log(`Environment: ${config.environment}`);
console.log(`Base URL: ${config.baseURL}`);
console.log(`API URL: ${config.apiURL}`);
