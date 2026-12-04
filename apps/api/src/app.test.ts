import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import {
  closeDatabase,
  createMemoryDatabase,
  migrateDatabase,
  type DatabaseHandle,
} from "@pflanzen-nah/db";
import { seedDatabase } from "@pflanzen-nah/data";
import { createApp } from "./app";

let handle: DatabaseHandle;
let app: ReturnType<typeof createApp>;

beforeAll(async () => {
  handle = createMemoryDatabase();
  migrateDatabase(handle);
  await seedDatabase(handle);
  app = createApp({ db: handle.db });
});

afterAll(() => {
  closeDatabase(handle);
});

describe("PflanzenNah API", () => {
  it("returns a health response", async () => {
    const response = await app.request("http://localhost/api/health");
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.status).toBe("ok");
    expect(body.version).toBe("0.1.0");
  });

  it("serves the complete dataset", async () => {
    const response = await app.request("http://localhost/api/dataset");
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.plants).toHaveLength(35);
    expect(body.sources.filter((source: { kind: string }) => source.kind === "official")).toHaveLength(
      9,
    );
    expect(body.meta.prescriptionCount).toBe(29);
    expect(body.meta.controlledCount).toBe(6);
    expect(body.meta.imageCount).toBe(35);
  });

  it("searches plants by German common name", async () => {
    const response = await app.request("http://localhost/api/plants?q=eisenhut");
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.count).toBe(1);
    expect(body.plants[0].slug).toBe("aconitum-napellus");
  });

  it("filters the controlled group", async () => {
    const response = await app.request("http://localhost/api/plants?status=controlled");
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.count).toBe(6);
    expect(
      body.plants.every((plant: { legal: { status: string } }) =>
        ["controlled_prohibited", "controlled_tradeable"].includes(plant.legal.status),
      ),
    ).toBe(true);
  });

  it("returns a plant with phases, sources and legal references", async () => {
    const response = await app.request("http://localhost/api/plants/atropa-belladonna");
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.scientificName).toBe("Atropa belladonna");
    expect(body.phases.length).toBeGreaterThanOrEqual(4);
    expect(body.sources.length).toBeGreaterThanOrEqual(2);
    expect(body.legal.references[0].sourceId).toBe("amvv-anlage-1");
    expect(body.image.src).toContain("atropa-belladonna.webp");
  });

  it("returns 404 for an unknown plant", async () => {
    const response = await app.request("http://localhost/api/plants/not-a-plant");
    expect(response.status).toBe(404);
    const body = await response.json();
    expect(body.error.code).toBe("PLANT_NOT_FOUND");
  });

  it("lists sources and marks official sources as read", async () => {
    const response = await app.request("http://localhost/api/sources");
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.count).toBeGreaterThan(100);
    const official = body.sources.filter(
      (source: { kind: string }) => source.kind === "official",
    );
    expect(official).toHaveLength(9);
    expect(official.every((source: { status: string }) => source.status === "read")).toBe(true);
    expect(official.every((source: { contentHash: string }) => Boolean(source.contentHash))).toBe(
      true,
    );
  });

  it("returns a structured 404 for unknown endpoints", async () => {
    const response = await app.request("http://localhost/api/nope");
    expect(response.status).toBe(404);
    const body = await response.json();
    expect(body.error.code).toBe("NOT_FOUND");
  });
});
