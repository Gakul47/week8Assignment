import dotenv from 'dotenv';
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve .env relative to this backend folder, not the terminal's current directory.
const backendDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const envPath = resolve(backendDir, '.env');
const defaultValues = [
  'PORT=5001',
  'MONGODB_URI=mongodb://127.0.0.1:27017/todo_fullstack_db',
  'JWT_EXPIRES_IN=1d',
  'CLIENT_ORIGIN=http://localhost:5173'
];

if (!existsSync(envPath)) {
  const secret = randomBytes(64).toString('hex');
  writeFileSync(envPath, [...defaultValues, `JWT_SECRET=${secret}`, ''].join('\n'), { mode: 0o600 });
  console.log('Created backend/.env and generated a private JWT secret automatically.');
}

dotenv.config({ path: envPath });

// Replace an empty/example/too-short secret so first startup works safely.
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32 || /replace_with|your_generated|paste_your/i.test(process.env.JWT_SECRET)) {
  const secret = randomBytes(64).toString('hex');
  const current = readFileSync(envPath, 'utf8');
  const updated = /^JWT_SECRET=.*$/m.test(current)
    ? current.replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${secret}`)
    : `${current.trimEnd()}\nJWT_SECRET=${secret}\n`;
  writeFileSync(envPath, updated, { mode: 0o600 });
  process.env.JWT_SECRET = secret;
  console.log('Generated a new private JWT secret in backend/.env.');
}

// Load defaults for settings omitted from a user's local .env file.
process.env.PORT ||= '5001';
process.env.MONGODB_URI ||= 'mongodb://127.0.0.1:27017/todo_fullstack_db';
process.env.JWT_EXPIRES_IN ||= '1d';
process.env.CLIENT_ORIGIN ||= 'http://localhost:5173';
