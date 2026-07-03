import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const examplePath = path.join(__dirname, '../data/db.example.json');
const testDbPath = path.join(__dirname, '../data/db.test.json');

fs.copyFileSync(examplePath, testDbPath);

console.log('Testovací databáze db.test.json byla resetována.');