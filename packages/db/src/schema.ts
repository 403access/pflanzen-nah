import { relations } from "drizzle-orm";
import { index, integer, primaryKey, real, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

const jsonText = <T>() => text({ mode: "json" }).$type<T>();

export const plants = sqliteTable(
  "plants",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    slug: text("slug").notNull().unique(),
    scientificName: text("scientific_name").notNull(),
    commonNameDe: text("common_name_de").notNull(),
    commonNameEn: text("common_name_en").notNull(),
    family: text("family").notNull(),
    genus: text("genus").notNull(),
    author: text("author").notNull(),
    synonyms: jsonText<string[]>().notNull(),
    summary: text("summary").notNull(),

    // Botanik
    description: text("description").notNull(),
    lifeForm: text("life_form").notNull(),
    lifecycle: text("lifecycle").notNull(),
    height: text("height").notNull(),
    spread: text("spread").notNull(),
    growthRate: text("growth_rate").notNull(),
    nativeRange: text("native_range").notNull(),
    habitat: text("habitat").notNull(),
    hardinessZone: text("hardiness_zone").notNull(),
    climateZone: text("climate_zone").notNull(),

    // Anbau
    light: text("light").notNull(),
    tempMinC: real("temp_min_c").notNull(),
    tempOptimalMinC: real("temp_optimal_min_c").notNull(),
    tempOptimalMaxC: real("temp_optimal_max_c").notNull(),
    tempMaxC: real("temp_max_c").notNull(),
    tempNote: text("temp_note").notNull(),
    humidity: text("humidity").notNull(),
    soil: text("soil").notNull(),
    soilPh: text("soil_ph").notNull(),
    water: text("water").notNull(),
    nutrients: text("nutrients").notNull(),
    indoorOutdoor: text("indoor_outdoor").notNull(),
    propagation: text("propagation").notNull(),
    sowing: text("sowing").notNull(),
    planting: text("planting").notNull(),
    care: text("care").notNull(),
    pruning: text("pruning").notNull(),
    pests: text("pests").notNull(),
    diseases: text("diseases").notNull(),

    // Inhaltsstoffe und Sicherheit
    activeCompounds: jsonText<string[]>().notNull(),
    toxicity: text("toxicity").notNull(),
    warnings: jsonText<string[]>().notNull(),
    interestingFacts: jsonText<string[]>().notNull(),

    // Bild
    imageSrc: text("image_src"),
    imageAlt: text("image_alt"),
    imageCredit: text("image_credit"),
    imageLicense: text("image_license"),
    imageLicenseUrl: text("image_license_url"),
    imageSourceUrl: text("image_source_url"),
    imageWidth: integer("image_width"),
    imageHeight: integer("image_height"),

    // Recht
    legalStatus: text("legal_status").notNull(),
    legalNotes: text("legal_notes").notNull(),

    updatedAt: text("updated_at").notNull(),
    createdAt: text("created_at").notNull(),
  },
  (table) => [
    index("plants_family_idx").on(table.family),
    index("plants_status_idx").on(table.legalStatus),
    index("plants_name_idx").on(table.commonNameDe),
  ],
);

export const plantPhases = sqliteTable(
  "plant_phases",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    plantId: integer("plant_id")
      .notNull()
      .references(() => plants.id, { onDelete: "cascade" }),
    key: text("key").notNull(),
    label: text("label").notNull(),
    duration: text("duration").notNull(),
    temperature: text("temperature").notNull(),
    humidity: text("humidity").notNull(),
    light: text("light").notNull(),
    notes: text("notes").notNull(),
    sortOrder: integer("sort_order").notNull(),
  },
  (table) => [
    uniqueIndex("plant_phases_plant_key_idx").on(table.plantId, table.key),
    index("plant_phases_plant_idx").on(table.plantId),
  ],
);

export const plantHarvests = sqliteTable(
  "plant_harvests",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    plantId: integer("plant_id")
      .notNull()
      .unique()
      .references(() => plants.id, { onDelete: "cascade" }),
    parts: text("parts").notNull(),
    time: text("time").notNull(),
    method: text("method").notNull(),
    yield: text("yield").notNull(),
    drying: text("drying").notNull(),
    storage: text("storage").notNull(),
  },
  (table) => [index("plant_harvests_plant_idx").on(table.plantId)],
);

export const sources = sqliteTable(
  "sources",
  {
    id: text("id").primaryKey(),
    title: text("title").notNull(),
    publisher: text("publisher").notNull(),
    url: text("url").notNull(),
    kind: text("kind").notNull(),
    authority: text("authority").notNull(),
    description: text("description").notNull(),
    license: text("license").notNull(),
    retrievedAt: text("retrieved_at"),
    httpStatus: integer("http_status"),
    contentHash: text("content_hash"),
    charCount: integer("char_count"),
    status: text("status").notNull(),
    mentions: jsonText<string[]>().notNull(),
    error: text("error"),
  },
  (table) => [index("sources_kind_idx").on(table.kind), index("sources_status_idx").on(table.status)],
);

export const plantSources = sqliteTable(
  "plant_sources",
  {
    plantId: integer("plant_id")
      .notNull()
      .references(() => plants.id, { onDelete: "cascade" }),
    sourceId: text("source_id")
      .notNull()
      .references(() => sources.id, { onDelete: "cascade" }),
    fields: jsonText<string[]>().notNull(),
    note: text("note").notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.plantId, table.sourceId] }),
    index("plant_sources_source_idx").on(table.sourceId),
  ],
);

export const legalReferences = sqliteTable(
  "legal_references",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    plantId: integer("plant_id")
      .notNull()
      .references(() => plants.id, { onDelete: "cascade" }),
    sourceId: text("source_id")
      .notNull()
      .references(() => sources.id, { onDelete: "cascade" }),
    instrument: text("instrument").notNull(),
    provision: text("provision").notNull(),
    excerpt: text("excerpt").notNull(),
    note: text("note").notNull(),
    status: text("status"),
  },
  (table) => [
    uniqueIndex("legal_references_plant_provision_idx").on(
      table.plantId,
      table.sourceId,
      table.provision,
    ),
    index("legal_references_plant_idx").on(table.plantId),
  ],
);

export const ingestRuns = sqliteTable("ingest_runs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  startedAt: text("started_at").notNull(),
  finishedAt: text("finished_at"),
  status: text("status").notNull(),
  sourceCount: integer("source_count").notNull(),
  mentionCount: integer("mention_count").notNull(),
  log: jsonText<Array<{ sourceId: string; status: string; message: string }>>().notNull(),
});

export const plantsRelations = relations(plants, ({ many, one }) => ({
  phases: many(plantPhases),
  harvest: one(plantHarvests),
  legalReferences: many(legalReferences),
  plantSources: many(plantSources),
}));

export const plantPhasesRelations = relations(plantPhases, ({ one }) => ({
  plant: one(plants, { fields: [plantPhases.plantId], references: [plants.id] }),
}));

export const plantHarvestsRelations = relations(plantHarvests, ({ one }) => ({
  plant: one(plants, { fields: [plantHarvests.plantId], references: [plants.id] }),
}));

export const sourcesRelations = relations(sources, ({ many }) => ({
  plantSources: many(plantSources),
  legalReferences: many(legalReferences),
}));

export const plantSourcesRelations = relations(plantSources, ({ one }) => ({
  plant: one(plants, { fields: [plantSources.plantId], references: [plants.id] }),
  source: one(sources, { fields: [plantSources.sourceId], references: [sources.id] }),
}));

export const legalReferencesRelations = relations(legalReferences, ({ one }) => ({
  plant: one(plants, { fields: [legalReferences.plantId], references: [plants.id] }),
  source: one(sources, { fields: [legalReferences.sourceId], references: [sources.id] }),
}));

export type PlantRow = typeof plants.$inferSelect;
export type PlantInsert = typeof plants.$inferInsert;
export type PlantPhaseRow = typeof plantPhases.$inferSelect;
export type PlantPhaseInsert = typeof plantPhases.$inferInsert;
export type PlantHarvestRow = typeof plantHarvests.$inferSelect;
export type PlantHarvestInsert = typeof plantHarvests.$inferInsert;
export type SourceRow = typeof sources.$inferSelect;
export type SourceInsert = typeof sources.$inferInsert;
export type PlantSourceRow = typeof plantSources.$inferSelect;
export type PlantSourceInsert = typeof plantSources.$inferInsert;
export type LegalReferenceRow = typeof legalReferences.$inferSelect;
export type LegalReferenceInsert = typeof legalReferences.$inferInsert;
export type IngestRunRow = typeof ingestRuns.$inferSelect;
export type IngestRunInsert = typeof ingestRuns.$inferInsert;
