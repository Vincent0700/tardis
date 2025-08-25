import path from 'path';
import { defineConfig } from 'drizzle-kit';
import 'dotenv/config';

const DATA_DIR = process.env.DATA_DIR!;
 
export default defineConfig({
  schema: './src/database/models/*.ts',
  out: './drizzle',
  dialect: 'sqlite',
  dbCredentials: {
    url: path.resolve(DATA_DIR, 'sqlite.db'),
  }
});
