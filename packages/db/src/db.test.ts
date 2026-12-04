import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import {
  closeDatabase,
  createMemoryDatabase,
  type DatabaseHandle,
  migrateDatabase,
} from "./client";

let handle: DatabaseHandle;

beforeAll(() => {
  handle = createMemoryDatabase();
  migrateDatabase(handle);
});

afterAll(() => {
  closeDatabase(handle);
});

describe("database schema", () => {
  it("creates all application tables", () => {
    const rows = handle.sqlite
      .query("select name from sqlite_master where type = 'table' order by name")
      .all() as Array<{ name: string }>;
    const names = rows.map((row) => row.name);
    expect(names).toContain("plants");
    expect(names).toContain("plant_phases");
    expect(names).toContain("plant_harvests");
    expect(names).toContain("sources");
    expect(names).toContain("plant_sources");
    expect(names).toContain("legal_references");
    expect(names).toContain("ingest_runs");
  });

  it("enables foreign keys", () => {
    const pragma = handle.sqlite.query("pragma foreign_keys").get() as { foreign_keys: number };
    expect(pragma.foreign_keys).toBe(1);
  });

  it("enforces the unique plant slug", () => {
    handle.sqlite
      .query(
        "insert into plants (slug, scientific_name, common_name_de, common_name_en, family, genus, author, synonyms, summary, description, life_form, lifecycle, height, spread, growth_rate, native_range, habitat, hardiness_zone, climate_zone, light, temp_min_c, temp_optimal_min_c, temp_optimal_max_c, temp_max_c, temp_note, humidity, soil, soil_ph, water, nutrients, indoor_outdoor, propagation, sowing, planting, care, pruning, pests, diseases, activeCompounds, toxicity, warnings, interestingFacts, legal_status, legal_notes, updated_at, created_at) values ('test', 'Test', 'Test', 'Test', 'Test', 'Test', 'L.', '[]', 's', 'd', 'l', 'lc', 'h', 'sp', 'g', 'nr', 'ha', 'hz', 'cz', 'li', 0, 1, 2, 3, 'n', 'hu', 'so', 'ph', 'wa', 'nu', 'outdoor', 'pr', 'so', 'pl', 'ca', 'ru', 'pe', 'di', '[]', 'tox', '[]', '[]', 'prescription_only', 'note', '2026-12-04', '2026-12-04')",
      )
      .run();
    expect(() =>
      handle.sqlite
        .query(
          "insert into plants (slug, scientific_name, common_name_de, common_name_en, family, genus, author, synonyms, summary, description, life_form, lifecycle, height, spread, growth_rate, native_range, habitat, hardiness_zone, climate_zone, light, temp_min_c, temp_optimal_min_c, temp_optimal_max_c, temp_max_c, temp_note, humidity, soil, soil_ph, water, nutrients, indoor_outdoor, propagation, sowing, planting, care, pruning, pests, diseases, activeCompounds, toxicity, warnings, interestingFacts, legal_status, legal_notes, updated_at, created_at) values ('test', 'Test', 'Test', 'Test', 'Test', 'Test', 'L.', '[]', 's', 'd', 'l', 'lc', 'h', 'sp', 'g', 'nr', 'ha', 'hz', 'cz', 'li', 0, 1, 2, 3, 'n', 'hu', 'so', 'ph', 'wa', 'nu', 'outdoor', 'pr', 'so', 'pl', 'ca', 'ru', 'pe', 'di', '[]', 'tox', '[]', '[]', 'prescription_only', 'note', '2026-12-04', '2026-12-04')",
        )
        .run(),
    ).toThrow();
  });
});
