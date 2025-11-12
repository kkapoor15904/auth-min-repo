import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite',
  dbCredentials: { url: './db/db.sqlite' },
  out: './db/outputs',
  schema: './db/schema.ts',
  verbose: true,
  strict: true,
});
