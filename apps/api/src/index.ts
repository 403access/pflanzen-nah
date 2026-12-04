import { createDatabase, migrateDatabase } from "@pflanzen-nah/db";
import { createApp } from "./app";

const port = Number(process.env.PORT ?? 3001);
const handle = createDatabase();
migrateDatabase(handle);

const plantCount =
  (handle.sqlite.query("select count(*) as value from plants").get() as { value: number } | null)
    ?.value ?? 0;
if (plantCount === 0) {
  console.warn(
    "[api] Datenbank ist leer. Bitte `bun run setup` ausführen, damit Pflanzen und Quellen verfügbar sind.",
  );
}

const app = createApp({ db: handle.db });

const server = Bun.serve({
  port,
  fetch: app.fetch,
});

console.log(`[api] PflanzenNah API läuft auf http://localhost:${server.port}/api/health`);

function shutdown(): void {
  console.log("[api] Server wird beendet.");
  server.stop();
  handle.sqlite.close();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
