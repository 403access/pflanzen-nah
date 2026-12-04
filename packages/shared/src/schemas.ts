import { z } from "zod";

/**
 * Four prescription-related statuses plus two controlled statuses.
 * The German labels live in `status.ts`.
 */
export const legalStatusSchema = z.enum([
  "prescription_only",
  "conditionally_prescription_only",
  "narcotic_prescription_only",
  "medical_prescription_only",
  "controlled_prohibited",
  "controlled_tradeable",
]);

export type LegalStatus = z.infer<typeof legalStatusSchema>;

export const statusGroupSchema = z.enum(["prescription", "controlled"]);
export type StatusGroup = z.infer<typeof statusGroupSchema>;

export const indoorOutdoorSchema = z.enum(["indoor", "outdoor", "both"]);
export type IndoorOutdoor = z.infer<typeof indoorOutdoorSchema>;

export const sourceKindSchema = z.enum(["official", "image", "botanical", "reference"]);
export type SourceKind = z.infer<typeof sourceKindSchema>;

export const sourceStatusSchema = z.enum(["read", "cached", "error", "pending"]);
export type SourceStatus = z.infer<typeof sourceStatusSchema>;

export const plantPhaseSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  duration: z.string().min(1),
  temperature: z.string().min(1),
  humidity: z.string().min(1),
  light: z.string().min(1),
  notes: z.string().min(1),
});

export type PlantPhase = z.infer<typeof plantPhaseSchema>;

export const plantHarvestSchema = z.object({
  parts: z.string().min(1),
  time: z.string().min(1),
  method: z.string().min(1),
  yield: z.string().min(1),
  drying: z.string().min(1),
  storage: z.string().min(1),
});

export type PlantHarvest = z.infer<typeof plantHarvestSchema>;

export const plantImageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  credit: z.string().min(1),
  license: z.string().min(1),
  licenseUrl: z.string().url(),
  sourceUrl: z.string().url(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export type PlantImage = z.infer<typeof plantImageSchema>;

export const legalReferenceSchema = z.object({
  sourceId: z.string().min(1),
  instrument: z.string().min(1),
  provision: z.string().min(1),
  excerpt: z.string().min(1),
  note: z.string().min(1),
  status: legalStatusSchema.optional(),
});

export type LegalReference = z.infer<typeof legalReferenceSchema>;

export const plantSourceLinkSchema = z.object({
  sourceId: z.string().min(1),
  fields: z.array(z.string().min(1)).min(1),
  note: z.string().min(1),
});

export type PlantSourceLink = z.infer<typeof plantSourceLinkSchema>;

export const plantBotanySchema = z.object({
  description: z.string().min(1),
  lifeForm: z.string().min(1),
  lifecycle: z.string().min(1),
  height: z.string().min(1),
  spread: z.string().min(1),
  growthRate: z.string().min(1),
  nativeRange: z.string().min(1),
  habitat: z.string().min(1),
  hardinessZone: z.string().min(1),
  climateZone: z.string().min(1),
});

export type PlantBotany = z.infer<typeof plantBotanySchema>;

export const plantCultivationSchema = z.object({
  light: z.string().min(1),
  temperature: z.object({
    minC: z.number(),
    optimalMinC: z.number(),
    optimalMaxC: z.number(),
    maxC: z.number(),
    note: z.string().min(1),
  }),
  humidity: z.string().min(1),
  soil: z.string().min(1),
  soilPh: z.string().min(1),
  water: z.string().min(1),
  nutrients: z.string().min(1),
  indoorOutdoor: indoorOutdoorSchema,
  propagation: z.string().min(1),
  sowing: z.string().min(1),
  planting: z.string().min(1),
  care: z.string().min(1),
  pruning: z.string().min(1),
  pests: z.string().min(1),
  diseases: z.string().min(1),
});

export type PlantCultivation = z.infer<typeof plantCultivationSchema>;

export const plantLegalSchema = z.object({
  status: legalStatusSchema,
  notes: z.string().min(1),
  references: z.array(legalReferenceSchema).min(1),
});

export type PlantLegal = z.infer<typeof plantLegalSchema>;

export const plantSchema = z.object({
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case"),
  scientificName: z.string().min(1),
  commonNameDe: z.string().min(1),
  commonNameEn: z.string().min(1),
  family: z.string().min(1),
  genus: z.string().min(1),
  author: z.string().min(1),
  synonyms: z.array(z.string()),
  summary: z.string().min(1),
  botany: plantBotanySchema,
  cultivation: plantCultivationSchema,
  phases: z.array(plantPhaseSchema).min(4),
  harvest: plantHarvestSchema,
  activeCompounds: z.array(z.string()).min(1),
  toxicity: z.string().min(1),
  warnings: z.array(z.string()).min(1),
  interestingFacts: z.array(z.string()).min(1),
  image: plantImageSchema.nullable(),
  legal: plantLegalSchema,
  sources: z.array(plantSourceLinkSchema).min(2),
  updatedAt: z.string().min(1),
});

export type Plant = z.infer<typeof plantSchema>;

export const sourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  publisher: z.string().min(1),
  url: z.string().url(),
  kind: sourceKindSchema,
  authority: z.string().min(1),
  description: z.string().min(1),
  license: z.string().min(1),
  retrievedAt: z.string().nullable(),
  httpStatus: z.number().int().nullable(),
  contentHash: z.string().nullable(),
  charCount: z.number().int().nullable(),
  status: sourceStatusSchema,
  mentions: z.array(z.string()),
  error: z.string().nullable(),
});

export type Source = z.infer<typeof sourceSchema>;

export const datasetMetaSchema = z.object({
  generatedAt: z.string().min(1),
  lastVerifiedAt: z.string().min(1),
  version: z.string().min(1),
  plantCount: z.number().int().nonnegative(),
  prescriptionCount: z.number().int().nonnegative(),
  controlledCount: z.number().int().nonnegative(),
  officialSourceCount: z.number().int().nonnegative(),
  sourceCount: z.number().int().nonnegative(),
  imageCount: z.number().int().nonnegative(),
  phaseCount: z.number().int().nonnegative(),
});

export type DatasetMeta = z.infer<typeof datasetMetaSchema>;

export const datasetSchema = z.object({
  meta: datasetMetaSchema,
  plants: z.array(plantSchema),
  sources: z.array(sourceSchema),
});

export type Dataset = z.infer<typeof datasetSchema>;
