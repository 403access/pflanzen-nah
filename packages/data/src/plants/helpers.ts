import {
  SITE,
  type LegalStatus,
  type Plant,
  type PlantImage,
  type PlantSourceLink,
} from "@pflanzen-nah/shared";

export interface SourceOptions {
  wikiDe?: boolean;
  wikiEn?: boolean;
  pfaf?: boolean;
}

export type CuratedPlantInput = Omit<Plant, "sources" | "updatedAt" | "image"> & {
  image?: PlantImage | null;
};

export function legalRef(
  sourceId: string,
  instrument: string,
  provision: string,
  excerpt: string,
  note: string,
  status?: LegalStatus,
) {
  return { sourceId, instrument, provision, excerpt, note, ...(status ? { status } : {}) };
}

function mergeSource(
  sources: Map<string, PlantSourceLink>,
  sourceId: string,
  fields: string[],
  note: string,
): void {
  const existing = sources.get(sourceId);
  if (existing) {
    existing.fields = [...new Set([...existing.fields, ...fields])];
    if (!existing.note.includes(note)) existing.note = `${existing.note}; ${note}`;
    return;
  }
  sources.set(sourceId, { sourceId, fields, note });
}

/**
 * Adds the standard source matrix so every curated plant has legal, taxonomic,
 * botanical and image provenance without repeating the same links 35 times.
 */
export function definePlant(input: CuratedPlantInput, options: SourceOptions = {}): Plant {
  const { wikiDe = true, wikiEn = false, pfaf = false } = options;
  const sources = new Map<string, PlantSourceLink>();

  for (const reference of input.legal.references) {
    mergeSource(
      sources,
      reference.sourceId,
      ["legal.status", "legal.references"],
      "Amtliche Rechtsgrundlage mit Originalzitat",
    );
  }

  if (wikiDe) {
    mergeSource(
      sources,
      `wikipedia-de:${input.slug}`,
      ["botany.description", "botany.nativeRange", "botany.habitat"],
      "Botanische Übersicht, Verbreitung und Habitat",
    );
  }
  if (wikiEn) {
    mergeSource(
      sources,
      `wikipedia-en:${input.slug}`,
      ["botany.description", "botany.nativeRange", "botany.habitat"],
      "Ergänzende botanische Übersicht (englisch)",
    );
  }

  mergeSource(
    sources,
    `gbif:${input.slug}`,
    ["scientificName", "family", "genus", "author"],
    "Taxonomische Prüfung über das GBIF-Backbone",
  );

  if (pfaf) {
    mergeSource(
      sources,
      `pfaf:${input.slug}`,
      [
        "botany.height",
        "botany.hardinessZone",
        "cultivation.light",
        "cultivation.temperature",
        "cultivation.soil",
        "cultivation.soilPh",
        "cultivation.water",
      ],
      "Kultivierungsdaten und Winterhärte",
    );
  }

  mergeSource(
    sources,
    `commons:${input.slug}`,
    ["image"],
    "Bildnachweis und Lizenz",
  );

  return {
    ...input,
    image: input.image ?? null,
    sources: [...sources.values()],
    updatedAt: SITE.lastVerifiedAt,
  };
}
