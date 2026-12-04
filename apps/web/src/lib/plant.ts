import type { Dataset, Plant, Source } from "@pflanzen-nah/shared";
import { assetUrl } from "./env";

export function plantImageSrc(plant: Plant): string | null {
  return plant.image ? assetUrl(plant.image.src) : null;
}

export function plantPath(plant: Plant): string {
  return `/pflanzen/${plant.slug}`;
}

export function sourceMap(sources: Source[]): Map<string, Source> {
  return new Map(sources.map((source) => [source.id, source]));
}

export function legalSourceIds(plant: Plant): Set<string> {
  return new Set(plant.legal.references.map((reference) => reference.sourceId));
}

export function relatedPlants(plants: Plant[], plant: Plant, limit = 3): Plant[] {
  return plants
    .filter((entry) => entry.slug !== plant.slug && entry.family === plant.family)
    .slice(0, limit);
}

export function sourceById(dataset: Dataset, id: string): Source | undefined {
  return dataset.sources.find((source) => source.id === id);
}

const FIELD_LABELS: Record<string, string> = {
  "legal.status": "Rechtsstatus",
  "legal.references": "Rechtsgrundlage",
  "legal.notes": "Rechtliche Einordnung",
  "botany.description": "Beschreibung",
  "botany.nativeRange": "Verbreitung",
  "botany.habitat": "Habitat",
  "botany.height": "Höhe",
  "botany.hardinessZone": "Winterhärte",
  "cultivation.light": "Licht",
  "cultivation.temperature": "Temperatur",
  "cultivation.soil": "Boden",
  "cultivation.soilPh": "Boden-pH",
  "cultivation.water": "Wasser",
  image: "Bild",
  scientificName: "Wissenschaftlicher Name",
  family: "Familie",
  genus: "Gattung",
  author: "Erstbeschreibung",
};

export function fieldLabel(field: string): string {
  return FIELD_LABELS[field] ?? field.replaceAll(".", " · ");
}

export function sourceMentions(dataset: Dataset, source: Source): Plant[] {
  return source.mentions
    .map((slug) => dataset.plants.find((plant) => plant.slug === slug))
    .filter((plant): plant is Plant => Boolean(plant));
}

export function sourceKindLabel(kind: Source["kind"]): string {
  if (kind === "official") return "Amtlich";
  if (kind === "image") return "Bild";
  if (kind === "botanical") return "Botanik";
  return "Referenz";
}
