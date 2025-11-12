import { drizzle } from 'drizzle-orm/better-sqlite3';
import path from 'path';
import * as schema from './schema';

const dbPath = path.join(process.cwd(), 'db', 'db.sqlite');

const db = drizzle(dbPath, { schema });

export default db;
