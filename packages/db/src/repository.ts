import { asc } from "drizzle-orm";
import type {
  Dataset,
  DatasetMeta,
  IndoorOutdoor,
  LegalStatus,
  Plant,
  Source,
  SourceKind,
  SourceStatus,
} from "@pflanzen-nah/shared";
import { SITE } from "@pflanzen-nah/shared";
import type { AppDatabase } from "./client";
import * as schema from "./schema";

function toImage(row: typeof schema.plants.$inferSelect): Plant["image"] {
  if (!row.imageSrc || !row.imageAlt || !row.imageCredit || !row.imageLicense) return null;
  if (!row.imageLicenseUrl || !row.imageSourceUrl || !row.imageWidth || !row.imageHeight) {
    return null;
  }
  return {
    src: row.imageSrc,
    alt: row.imageAlt,
    credit: row.imageCredit,
    license: row.imageLicense,
    licenseUrl: row.imageLicenseUrl,
    sourceUrl: row.imageSourceUrl,
    width: row.imageWidth,
    height: row.imageHeight,
  };
}

function toSource(row: typeof schema.sources.$inferSelect): Source {
  return {
    id: row.id,
    title: row.title,
    publisher: row.publisher,
    url: row.url,
    kind: row.kind as SourceKind,
    authority: row.authority,
    description: row.description,
    license: row.license,
    retrievedAt: row.retrievedAt,
    httpStatus: row.httpStatus,
    contentHash: row.contentHash,
    charCount: row.charCount,
    status: row.status as SourceStatus,
    mentions: row.mentions,
    error: row.error,
  };
}

export function loadDataset(
  db: AppDatabase,
  generatedAt = new Date().toISOString(),
): Dataset {
  const plantRows = db
    .select()
    .from(schema.plants)
    .orderBy(asc(schema.plants.commonNameDe))
    .all();
  const phaseRows = db
    .select()
    .from(schema.plantPhases)
    .orderBy(asc(schema.plantPhases.plantId), asc(schema.plantPhases.sortOrder))
    .all();
  const harvestRows = db.select().from(schema.plantHarvests).all();
  const sourceRows = db
    .select()
    .from(schema.sources)
    .orderBy(asc(schema.sources.kind), asc(schema.sources.title))
    .all();
  const plantSourceRows = db.select().from(schema.plantSources).all();
  const legalRows = db
    .select()
    .from(schema.legalReferences)
    .orderBy(asc(schema.legalReferences.plantId), asc(schema.legalReferences.id))
    .all();

  const phasesByPlant = new Map<number, typeof phaseRows>();
  for (const phase of phaseRows) {
    const list = phasesByPlant.get(phase.plantId) ?? [];
    list.push(phase);
    phasesByPlant.set(phase.plantId, list);
  }
  const harvestByPlant = new Map(harvestRows.map((row) => [row.plantId, row]));
  const sourcesByPlant = new Map<number, typeof plantSourceRows>();
  for (const link of plantSourceRows) {
    const list = sourcesByPlant.get(link.plantId) ?? [];
    list.push(link);
    sourcesByPlant.set(link.plantId, list);
  }
  const legalByPlant = new Map<number, typeof legalRows>();
  for (const reference of legalRows) {
    const list = legalByPlant.get(reference.plantId) ?? [];
    list.push(reference);
    legalByPlant.set(reference.plantId, list);
  }

  const plants: Plant[] = plantRows.map((row) => {
    const harvest = harvestByPlant.get(row.id);
    if (!harvest) throw new Error(`Missing harvest for plant ${row.slug}`);
    const phases = phasesByPlant.get(row.id) ?? [];
    const links = sourcesByPlant.get(row.id) ?? [];
    const references = legalByPlant.get(row.id) ?? [];
    return {
      slug: row.slug,
      scientificName: row.scientificName,
      commonNameDe: row.commonNameDe,
      commonNameEn: row.commonNameEn,
      family: row.family,
      genus: row.genus,
      author: row.author,
      synonyms: row.synonyms,
      summary: row.summary,
      botany: {
        description: row.description,
        lifeForm: row.lifeForm,
        lifecycle: row.lifecycle,
        height: row.height,
        spread: row.spread,
        growthRate: row.growthRate,
        nativeRange: row.nativeRange,
        habitat: row.habitat,
        hardinessZone: row.hardinessZone,
        climateZone: row.climateZone,
      },
      cultivation: {
        light: row.light,
        temperature: {
          minC: row.tempMinC,
          optimalMinC: row.tempOptimalMinC,
          optimalMaxC: row.tempOptimalMaxC,
          maxC: row.tempMaxC,
          note: row.tempNote,
        },
        humidity: row.humidity,
        soil: row.soil,
        soilPh: row.soilPh,
        water: row.water,
        nutrients: row.nutrients,
        indoorOutdoor: row.indoorOutdoor as IndoorOutdoor,
        propagation: row.propagation,
        sowing: row.sowing,
        planting: row.planting,
        care: row.care,
        pruning: row.pruning,
        pests: row.pests,
        diseases: row.diseases,
      },
      phases: phases.map((phase) => ({
        key: phase.key,
        label: phase.label,
        duration: phase.duration,
        temperature: phase.temperature,
        humidity: phase.humidity,
        light: phase.light,
        notes: phase.notes,
      })),
      harvest: {
        parts: harvest.parts,
        time: harvest.time,
        method: harvest.method,
        yield: harvest.yield,
        drying: harvest.drying,
        storage: harvest.storage,
      },
      activeCompounds: row.activeCompounds,
      toxicity: row.toxicity,
      warnings: row.warnings,
      interestingFacts: row.interestingFacts,
      image: toImage(row),
      legal: {
        status: row.legalStatus as LegalStatus,
        notes: row.legalNotes,
        references: references.map((reference) => ({
          sourceId: reference.sourceId,
          instrument: reference.instrument,
          provision: reference.provision,
          excerpt: reference.excerpt,
          note: reference.note,
          ...(reference.status ? { status: reference.status as LegalStatus } : {}),
        })),
      },
      sources: links.map((link) => ({
        sourceId: link.sourceId,
        fields: link.fields,
        note: link.note,
      })),
      updatedAt: row.updatedAt,
    };
  });

  const sources: Source[] = sourceRows.map(toSource);

  const prescriptionCount = plants.filter(
    (plant) =>
      plant.legal.status !== "controlled_prohibited" &&
      plant.legal.status !== "controlled_tradeable",
  ).length;
  const controlledCount = plants.length - prescriptionCount;
  const meta: DatasetMeta = {
    generatedAt,
    lastVerifiedAt: SITE.lastVerifiedAt,
    version: SITE.version,
    plantCount: plants.length,
    prescriptionCount,
    controlledCount,
    officialSourceCount: sources.filter((source) => source.kind === "official").length,
    sourceCount: sources.length,
    imageCount: plants.filter((plant) => plant.image).length,
    phaseCount: plants.reduce((sum, plant) => sum + plant.phases.length, 0),
  };

  return { meta, plants, sources };
}
