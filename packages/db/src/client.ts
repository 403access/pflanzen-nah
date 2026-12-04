import { Database } from "bun:sqlite";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { type BunSQLiteDatabase, drizzle } from "drizzle-orm/bun-sqlite";
import { migrate } from "drizzle-orm/bun-sqlite/migrator";
import * as schema from "./schema";

export const REPO_ROOT = path.resolve(import.meta.dir, "../../..");
export const DEFAULT_DATABASE_PATH = path.join(REPO_ROOT, "data", "pflanzen.db");
export const MIGRATIONS_FOLDER = path.resolve(import.meta.dir, "../migrations");

export type AppDatabase = BunSQLiteDatabase<typeof schema>;

export interface DatabaseHandle {
  db: AppDatabase;
  sqlite: Database;
  path: string;
}

export function resolveDatabasePath(input?: string): string {
  const value = input ?? process.env.DATABASE_PATH ?? DEFAULT_DATABASE_PATH;
  if (value === ":memory:") return value;
  if (path.isAbsolute(value)) return value;
  return path.resolve(REPO_ROOT, value);
}

export function createDatabase(databasePath = resolveDatabasePath()): DatabaseHandle {
  if (databasePath !== ":memory:") {
    const directory = path.dirname(databasePath);
    if (!existsSync(directory)) mkdirSync(directory, { recursive: true });
  }

  const sqlite = new Database(databasePath, { create: true });
  sqlite.exec("PRAGMA journal_mode = WAL;");
  sqlite.exec("PRAGMA foreign_keys = ON;");
  sqlite.exec("PRAGMA busy_timeout = 5000;");

  const db = drizzle(sqlite, { schema });
  return { db, sqlite, path: databasePath };
}

export function createMemoryDatabase(): DatabaseHandle {
  const sqlite = new Database(":memory:");
  sqlite.exec("PRAGMA foreign_keys = ON;");
  const db = drizzle(sqlite, { schema });
  return { db, sqlite, path: ":memory:" };
}

export function migrateDatabase(handle: DatabaseHandle): void {
  migrate(handle.db, { migrationsFolder: MIGRATIONS_FOLDER });
}

export function closeDatabase(handle: DatabaseHandle): void {
  handle.sqlite.close();
}

let singleton: DatabaseHandle | null = null;

export function getDatabase(): DatabaseHandle {
  if (!singleton) singleton = createDatabase();
  return singleton;
}

export { schema };
