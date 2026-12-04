import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { eq, notInArray } from "drizzle-orm";
import {
  closeDatabase,
  createDatabase,
  migrateDatabase,
  type DatabaseHandle,
} from "@pflanzen-nah/db";
import * as schema from "@pflanzen-nah/db/schema";
import { SITE, plantSchema, sourceSchema, type Plant, type Source } from "@pflanzen-nah/shared";
import { curatedPlants } from "./curated";
import type { EnrichmentRecord } from "./enrich";
import { OFFICIAL_SOURCES } from "./official-sources";
import { readSourceSnapshot } from "./source-snapshot";

const ENRICHMENT_DIR = path.resolve(import.meta.dir, "../enrichment");

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

async function readEnrichment(slug: string): Promise<EnrichmentRecord | null> {
  try {
    return JSON.parse(
      await readFile(path.join(ENRICHMENT_DIR, `${slug}.json`), "utf8"),
    ) as EnrichmentRecord;
  } catch {
    return null;
  }
}

function officialSourceRecords(
  snapshots: Map<string, Awaited<ReturnType<typeof readSourceSnapshot>>>,
): Source[] {
  return OFFICIAL_SOURCES.map((definition) => {
    const snapshot = snapshots.get(definition.id) ?? null;
    return sourceSchema.parse({
      id: definition.id,
      title: definition.title,
      publisher: definition.publisher,
      url: definition.url,
      kind: definition.kind,
      authority: definition.authority,
      description: definition.description,
      license: definition.license,
      retrievedAt: snapshot?.fetchedAt ?? null,
      httpStatus: snapshot?.httpStatus ?? null,
      contentHash: snapshot?.contentHash ?? null,
      charCount: snapshot?.charCount ?? null,
      status: snapshot?.status ?? "pending",
      mentions: snapshot?.mentions ?? [],
      error: snapshot?.error ?? null,
    });
  });
}

function enrichmentSource(
  plant: Plant,
  sourceId: string,
  enrichment: EnrichmentRecord | null,
): Source {
  const prefix = sourceId.split(":")[0];
  const generatedAt = enrichment?.generatedAt ?? null;
  const wiki = (lang: "de" | "en") => {
    const record = lang === "de" ? enrichment?.wikipedia.de : enrichment?.wikipedia.en;
    return sourceSchema.parse({
      id: sourceId,
      title: `Wikipedia (${lang.toUpperCase()}) – ${plant.scientificName}`,
      publisher: "Wikimedia Foundation",
      url:
        record?.url ??
        `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(plant.scientificName)}`,
      kind: "botanical",
      authority: "Wikipedia",
      description: `Enzyklopädischer Überblick zu ${plant.scientificName}, ${plant.commonNameDe}.`,
      license: "CC BY-SA – Autoren und Lizenz auf der Quellseite",
      retrievedAt: record ? generatedAt : null,
      httpStatus: record?.status ?? null,
      contentHash: record ? sha256(record.extract) : null,
      charCount: record?.extract.length ?? null,
      status: record ? "read" : "pending",
      mentions: record ? [plant.slug] : [],
      error: null,
    });
  };

  if (prefix === "wikipedia-de") return wiki("de");
  if (prefix === "wikipedia-en") return wiki("en");

  if (prefix === "gbif") {
    const record = enrichment?.gbif;
    return sourceSchema.parse({
      id: sourceId,
      title: `GBIF – ${plant.scientificName}`,
      publisher: "Global Biodiversity Information Facility",
      url:
        record?.url ??
        `https://www.gbif.org/species/search?q=${encodeURIComponent(plant.scientificName)}`,
      kind: "botanical",
      authority: "GBIF",
      description: "Taxonomische Prüfung und Referenz für die wissenschaftliche Einordnung.",
      license: "CC BY 4.0 (GBIF-Daten)",
      retrievedAt: record ? generatedAt : null,
      httpStatus: record ? 200 : null,
      contentHash: record ? sha256(JSON.stringify(record)) : null,
      charCount: record ? JSON.stringify(record).length : null,
      status: record ? "read" : "pending",
      mentions: record ? [plant.slug] : [],
      error: null,
    });
  }

  if (prefix === "pfaf") {
    const record = enrichment?.pfaf;
    return sourceSchema.parse({
      id: sourceId,
      title: `Plants For A Future – ${plant.scientificName}`,
      publisher: "Plants For A Future",
      url:
        record?.url ??
        `https://pfaf.org/user/Plant.aspx?LatinName=${encodeURIComponent(
          plant.scientificName,
        ).replace(/%20/g, "+")}`,
      kind: "botanical",
      authority: "Plants For A Future",
      description:
        "Kultivierungsdaten, Winterhärte, Licht- und Bodenansprüche aus der PFAF-Datenbank.",
      license: "PFAF – Nutzung mit Quellenangabe",
      retrievedAt: record ? generatedAt : null,
      httpStatus: record?.status ?? null,
      contentHash: record ? sha256(`${record.url}:${record.status}`) : null,
      charCount: null,
      status: record ? (record.featured ? "read" : "cached") : "pending",
      mentions: record ? [plant.slug] : [],
      error: null,
    });
  }

  if (prefix === "commons") {
    const image = enrichment?.image;
    return sourceSchema.parse({
      id: sourceId,
      title: `Wikimedia Commons – ${plant.scientificName}`,
      publisher: "Wikimedia Commons",
      url:
        image?.sourceUrl ??
        `https://commons.wikimedia.org/wiki/Special:Search?search=${encodeURIComponent(
          plant.scientificName,
        )}`,
      kind: "image",
      authority: "Wikimedia Commons",
      description: "Bildquelle mit Urheber, Lizenz und Dateiseite.",
      license: image?.license ?? "Siehe Bildnachweis",
      retrievedAt: image ? generatedAt : null,
      httpStatus: image ? 200 : null,
      contentHash: image ? sha256(image.sourceUrl) : null,
      charCount: null,
      status: image ? "read" : "pending",
      mentions: image ? [plant.slug] : [],
      error: null,
    });
  }

  throw new Error(`Unknown enrichment source prefix: ${sourceId}`);
}

function plantValues(plant: Plant, image: Plant["image"]) {
  return {
    slug: plant.slug,
    scientificName: plant.scientificName,
    commonNameDe: plant.commonNameDe,
    commonNameEn: plant.commonNameEn,
    family: plant.family,
    genus: plant.genus,
    author: plant.author,
    synonyms: plant.synonyms,
    summary: plant.summary,
    description: plant.botany.description,
    lifeForm: plant.botany.lifeForm,
    lifecycle: plant.botany.lifecycle,
    height: plant.botany.height,
    spread: plant.botany.spread,
    growthRate: plant.botany.growthRate,
    nativeRange: plant.botany.nativeRange,
    habitat: plant.botany.habitat,
    hardinessZone: plant.botany.hardinessZone,
    climateZone: plant.botany.climateZone,
    light: plant.cultivation.light,
    tempMinC: plant.cultivation.temperature.minC,
    tempOptimalMinC: plant.cultivation.temperature.optimalMinC,
    tempOptimalMaxC: plant.cultivation.temperature.optimalMaxC,
    tempMaxC: plant.cultivation.temperature.maxC,
    tempNote: plant.cultivation.temperature.note,
    humidity: plant.cultivation.humidity,
    soil: plant.cultivation.soil,
    soilPh: plant.cultivation.soilPh,
    water: plant.cultivation.water,
    nutrients: plant.cultivation.nutrients,
    indoorOutdoor: plant.cultivation.indoorOutdoor,
    propagation: plant.cultivation.propagation,
    sowing: plant.cultivation.sowing,
    planting: plant.cultivation.planting,
    care: plant.cultivation.care,
    pruning: plant.cultivation.pruning,
    pests: plant.cultivation.pests,
    diseases: plant.cultivation.diseases,
    activeCompounds: plant.activeCompounds,
    toxicity: plant.toxicity,
    warnings: plant.warnings,
    interestingFacts: plant.interestingFacts,
    imageSrc: image?.src ?? null,
    imageAlt: image?.alt ?? null,
    imageCredit: image?.credit ?? null,
    imageLicense: image?.license ?? null,
    imageLicenseUrl: image?.licenseUrl ?? null,
    imageSourceUrl: image?.sourceUrl ?? null,
    imageWidth: image?.width ?? null,
    imageHeight: image?.height ?? null,
    legalStatus: plant.legal.status,
    legalNotes: plant.legal.notes,
    updatedAt: plant.updatedAt,
  };
}

export async function seedDatabase(handle: DatabaseHandle): Promise<{
  plants: number;
  sources: number;
  phases: number;
}> {
  const snapshots = new Map(
    await Promise.all(
      OFFICIAL_SOURCES.map(async (source) => {
        const snapshot = await readSourceSnapshot(source.id);
        return [source.id, snapshot] as const;
      }),
    ),
  );

  const enrichments = new Map<string, EnrichmentRecord | null>();
  for (const plant of curatedPlants) {
    enrichments.set(plant.slug, await readEnrichment(plant.slug));
  }

  const sourceMap = new Map<string, Source>();
  for (const source of officialSourceRecords(snapshots)) {
    sourceMap.set(source.id, source);
  }

  const preparedPlants = curatedPlants.map((plant) => {
    const parsed = plantSchema.parse(plant);
    const enrichment = enrichments.get(plant.slug) ?? null;
    const image = enrichment?.image ?? parsed.image;
    for (const link of parsed.sources) {
      if (!sourceMap.has(link.sourceId)) {
        const source = enrichmentSource(parsed, link.sourceId, enrichment);
        sourceMap.set(source.id, source);
      }
    }
    for (const reference of parsed.legal.references) {
      if (!sourceMap.has(reference.sourceId)) {
        throw new Error(
          `Plant ${parsed.slug} references unknown legal source ${reference.sourceId}`,
        );
      }
    }
    return { plant: parsed, image, enrichment };
  });

  const now = new Date().toISOString();
  let phaseCount = 0;

  handle.db.transaction((tx) => {
    for (const source of sourceMap.values()) {
      const { id, ...values } = source;
      tx.insert(schema.sources)
        .values(source)
        .onConflictDoUpdate({ target: schema.sources.id, set: values })
        .run();
    }

    tx.delete(schema.plants)
      .where(
        notInArray(
          schema.plants.slug,
          preparedPlants.map(({ plant }) => plant.slug),
        ),
      )
      .run();

    for (const { plant, image } of preparedPlants) {
      const existing = tx
        .select({ id: schema.plants.id })
        .from(schema.plants)
        .where(eq(schema.plants.slug, plant.slug))
        .get();

      const values = plantValues(plant, image);
      let plantId: number;
      if (existing) {
        tx.update(schema.plants).set(values).where(eq(schema.plants.id, existing.id)).run();
        plantId = existing.id;
      } else {
        const inserted = tx
          .insert(schema.plants)
          .values({ ...values, createdAt: now })
          .returning({ id: schema.plants.id })
          .get();
        if (!inserted) throw new Error(`Could not insert plant ${plant.slug}`);
        plantId = inserted.id;
      }

      tx.delete(schema.plantPhases).where(eq(schema.plantPhases.plantId, plantId)).run();
      tx.delete(schema.plantHarvests).where(eq(schema.plantHarvests.plantId, plantId)).run();
      tx.delete(schema.plantSources).where(eq(schema.plantSources.plantId, plantId)).run();
      tx.delete(schema.legalReferences)
        .where(eq(schema.legalReferences.plantId, plantId))
        .run();

      plant.phases.forEach((phase, index) => {
        tx.insert(schema.plantPhases)
          .values({
            plantId,
            key: phase.key,
            label: phase.label,
            duration: phase.duration,
            temperature: phase.temperature,
            humidity: phase.humidity,
            light: phase.light,
            notes: phase.notes,
            sortOrder: index,
          })
          .run();
        phaseCount += 1;
      });

      tx.insert(schema.plantHarvests)
        .values({ plantId, ...plant.harvest })
        .run();

      for (const link of plant.sources) {
        tx.insert(schema.plantSources)
          .values({
            plantId,
            sourceId: link.sourceId,
            fields: link.fields,
            note: link.note,
          })
          .run();
      }

      for (const reference of plant.legal.references) {
        tx.insert(schema.legalReferences)
          .values({
            plantId,
            sourceId: reference.sourceId,
            instrument: reference.instrument,
            provision: reference.provision,
            excerpt: reference.excerpt,
            note: reference.note,
            status: reference.status ?? null,
          })
          .run();
      }
    }

    tx.delete(schema.sources)
      .where(notInArray(schema.sources.id, [...sourceMap.keys()]))
      .run();
  });

  return {
    plants: preparedPlants.length,
    sources: sourceMap.size,
    phases: phaseCount,
  };
}

async function main(): Promise<void> {
  const handle = createDatabase();
  try {
    migrateDatabase(handle);
    const result = await seedDatabase(handle);
    console.log(
      `[seed] ${result.plants} Pflanzen, ${result.sources} Quellen, ${result.phases} Phasen -> ${handle.path}`,
    );
  } finally {
    closeDatabase(handle);
  }
}

if (import.meta.main) {
  await main();
}
