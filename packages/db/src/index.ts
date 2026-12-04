export * from "./schema";
export {
  REPO_ROOT,
  DEFAULT_DATABASE_PATH,
  MIGRATIONS_FOLDER,
  resolveDatabasePath,
  createDatabase,
  createMemoryDatabase,
  migrateDatabase,
  closeDatabase,
  getDatabase,
  type AppDatabase,
  type DatabaseHandle,
} from "./client";
