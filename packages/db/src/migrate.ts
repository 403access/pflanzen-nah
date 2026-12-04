import { closeDatabase, createDatabase, migrateDatabase } from "./client";

const handle = createDatabase();
try {
  migrateDatabase(handle);
  console.log(`[db] Migrationen angewendet: ${handle.path}`);
} finally {
  closeDatabase(handle);
}
