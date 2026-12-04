import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/schema.ts",
  out: "./migrations",
  dbCredentials: {
    url: process.env.DATABASE_PATH ?? "../../data/pflanzen.db",
  },
  strict: true,
  verbose: true,
});
