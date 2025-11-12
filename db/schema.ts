import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: integer({ mode: 'number' }).primaryKey({ autoIncrement: true }).notNull(),
  username: text().unique().notNull(),
  password: text().notNull(),
  createdAt: integer({ mode: 'timestamp' }).notNull().default(new Date()),
  updatedAt: integer({ mode: 'timestamp' })
    .notNull()
    .default(new Date())
    .$onUpdate(() => new Date()),
});
