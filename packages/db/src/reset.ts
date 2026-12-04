import { rmSync } from "node:fs";
import { resolveDatabasePath } from "./client";

const databasePath = resolveDatabasePath();
if (databasePath === ":memory:") {
  console.log("[db] In-Memory-Datenbank muss nicht zurückgesetzt werden.");
} else {
  for (const suffix of ["", "-wal", "-shm"]) {
    rmSync(`${databasePath}${suffix}`, { force: true });
  }
  console.log(`[db] Datenbank entfernt: ${databasePath}`);
}
