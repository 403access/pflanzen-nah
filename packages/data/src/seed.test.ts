import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import {
  closeDatabase,
  createMemoryDatabase,
  type DatabaseHandle,
  loadDataset,
  migrateDatabase,
} from "@pflanzen-nah/db";
import { seedDatabase } from "./seed";
import { validateDataset } from "./validate";

let handle: DatabaseHandle;

beforeAll(async () => {
  handle = createMemoryDatabase();
  migrateDatabase(handle);
  await seedDatabase(handle);
});

afterAll(() => {
  closeDatabase(handle);
});

describe("seed and repository", () => {
  it("writes 35 plants, 148 sources and 157 phases", () => {
    const dataset = loadDataset(handle.db, "2026-12-04T00:00:00.000Z");
    expect(dataset.plants).toHaveLength(35);
    expect(dataset.sources).toHaveLength(148);
    expect(dataset.meta.phaseCount).toBe(157);
    expect(dataset.meta.imageCount).toBe(35);
  });

  it("marks all official sources as read with hash and retrieval date", () => {
    const dataset = loadDataset(handle.db);
    const official = dataset.sources.filter((source) => source.kind === "official");
    expect(official).toHaveLength(9);
    for (const source of official) {
      expect(source.status).toBe("read");
      expect(source.contentHash?.length).toBe(64);
      expect(source.retrievedAt).toBeTruthy();
    }
  });

  it("passes dataset validation", () => {
    const dataset = loadDataset(handle.db);
    const issues = validateDataset(dataset);
    expect(issues.filter((issue) => issue.severity === "error")).toEqual([]);
  });

  it("is idempotent", async () => {
    const before = loadDataset(handle.db);
    await seedDatabase(handle);
    const after = loadDataset(handle.db);
    expect(after.plants).toHaveLength(before.plants.length);
    expect(after.sources).toHaveLength(before.sources.length);
    expect(after.meta.phaseCount).toBe(before.meta.phaseCount);
  });

  it("preserves legal references and field provenance", () => {
    const dataset = loadDataset(handle.db);
    const atropa = dataset.plants.find((plant) => plant.slug === "atropa-belladonna");
    expect(atropa?.legal.references).toHaveLength(1);
    expect(atropa?.sources.length).toBeGreaterThanOrEqual(4);
    const legalLink = atropa?.sources.find((link) => link.sourceId === "amvv-anlage-1");
    expect(legalLink?.fields).toContain("legal.status");
    expect(atropa?.image?.license).toContain("CC");
  });
});
