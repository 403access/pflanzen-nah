import { datasetSchema } from "@pflanzen-nah/shared";
import { curatedPlants } from "./curated";
import { OFFICIAL_SOURCES } from "./official-sources";

export interface ValidationIssue {
  severity: "error" | "warning";
  message: string;
}

export function validateDataset(input: unknown): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const parsed = datasetSchema.safeParse(input);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      issues.push({
        severity: "error",
        message: `${issue.path.join(".")}: ${issue.message}`,
      });
    }
    return issues;
  }

  const dataset = parsed.data;
  const slugs = new Set<string>();
  const scientificNames = new Set<string>();
  const officialIds = new Set(OFFICIAL_SOURCES.map((source) => source.id));
  const sourceIds = new Set(dataset.sources.map((source) => source.id));
  const mentions = new Set(dataset.plants.map((plant) => plant.slug));

  if (dataset.plants.length !== curatedPlants.length) {
    issues.push({
      severity: "error",
      message: `Erwartet ${curatedPlants.length} Pflanzen, exportiert ${dataset.plants.length}.`,
    });
  }

  for (const plant of dataset.plants) {
    if (slugs.has(plant.slug)) {
      issues.push({ severity: "error", message: `Doppelter Slug: ${plant.slug}` });
    }
    slugs.add(plant.slug);

    if (scientificNames.has(plant.scientificName)) {
      issues.push({
        severity: "error",
        message: `Doppelter wissenschaftlicher Name: ${plant.scientificName}`,
      });
    }
    scientificNames.add(plant.scientificName);

    if (!plant.image) {
      issues.push({ severity: "error", message: `${plant.slug}: kein Bild` });
    } else if (!plant.image.credit || !plant.image.license) {
      issues.push({
        severity: "error",
        message: `${plant.slug}: Bild ohne Urheber oder Lizenz`,
      });
    }
    if (plant.phases.length < 4) {
      issues.push({ severity: "error", message: `${plant.slug}: weniger als 4 Phasen` });
    }
    if (new Set(plant.phases.map((phase) => phase.key)).size !== plant.phases.length) {
      issues.push({ severity: "error", message: `${plant.slug}: doppelte Phasen-Keys` });
    }
    if (plant.legal.references.length === 0) {
      issues.push({ severity: "error", message: `${plant.slug}: keine Rechtsreferenz` });
    }
    for (const reference of plant.legal.references) {
      if (!officialIds.has(reference.sourceId)) {
        issues.push({
          severity: "error",
          message: `${plant.slug}: unbekannte amtliche Quelle ${reference.sourceId}`,
        });
      }
    }
    if (plant.sources.length < 2) {
      issues.push({ severity: "error", message: `${plant.slug}: weniger als 2 Quellen` });
    }
    for (const link of plant.sources) {
      if (!sourceIds.has(link.sourceId)) {
        issues.push({
          severity: "error",
          message: `${plant.slug}: Quellenlink ${link.sourceId} fehlt im Register`,
        });
      }
    }
    const legalSourceIds = new Set(plant.legal.references.map((reference) => reference.sourceId));
    for (const legalSourceId of legalSourceIds) {
      if (!plant.sources.some((link) => link.sourceId === legalSourceId)) {
        issues.push({
          severity: "warning",
          message: `${plant.slug}: Rechtsquelle ${legalSourceId} ist nicht in der Quellenmatrix`,
        });
      }
    }
    if (!plant.legal.references.some((reference) => reference.status === plant.legal.status)) {
      issues.push({
        severity: "warning",
        message: `${plant.slug}: Gesamtstatus ${plant.legal.status} hat keine passende Referenz`,
      });
    }
  }

  for (const source of dataset.sources) {
    if (source.kind === "official" && source.status !== "read") {
      issues.push({
        severity: "error",
        message: `Amtliche Quelle ${source.id} wurde nicht erfolgreich gelesen (${source.status}).`,
      });
    }
    if (source.kind === "official" && (!source.contentHash || !source.retrievedAt)) {
      issues.push({
        severity: "error",
        message: `Amtliche Quelle ${source.id} hat keinen Hash oder Abrufzeitpunkt.`,
      });
    }
    for (const mention of source.mentions) {
      if (!mentions.has(mention)) {
        issues.push({
          severity: "warning",
          message: `Quelle ${source.id} nennt unbekannte Pflanze ${mention}.`,
        });
      }
    }
  }

  const prescription = dataset.plants.filter(
    (plant) =>
      plant.legal.status !== "controlled_prohibited" &&
      plant.legal.status !== "controlled_tradeable",
  ).length;
  if (dataset.meta.prescriptionCount !== prescription) {
    issues.push({
      severity: "error",
      message: `Meta-Zahl verschreibungspflichtig (${dataset.meta.prescriptionCount}) != ${prescription}.`,
    });
  }
  if (dataset.meta.plantCount !== dataset.plants.length) {
    issues.push({ severity: "error", message: "Meta-Pflanzenzahl stimmt nicht." });
  }
  if (dataset.meta.phaseCount !== dataset.plants.reduce((sum, p) => sum + p.phases.length, 0)) {
    issues.push({ severity: "error", message: "Meta-Phasenzahl stimmt nicht." });
  }

  return issues;
}

async function main(): Promise<void> {
  const { readFile } = await import("node:fs/promises");
  const path = await import("node:path");
  const datasetPath = path.resolve(
    import.meta.dir,
    "../../../apps/web/public/data/dataset.json",
  );
  const dataset = JSON.parse(await readFile(datasetPath, "utf8"));
  const issues = validateDataset(dataset);
  const errors = issues.filter((issue) => issue.severity === "error");
  const warnings = issues.filter((issue) => issue.severity === "warning");

  for (const issue of issues) {
    console.log(`[${issue.severity}] ${issue.message}`);
  }
  console.log(
    `[validate] ${dataset.plants.length} Pflanzen, ${dataset.sources.length} Quellen, ${errors.length} Fehler, ${warnings.length} Warnungen.`,
  );
  if (errors.length > 0) process.exitCode = 1;
}

if (import.meta.main) {
  await main();
}
