import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { closeDatabase, createDatabase, loadDataset, migrateDatabase } from "@pflanzen-nah/db";
import { datasetSchema, SITE } from "@pflanzen-nah/shared";

const OUTPUT_DIR = path.resolve(import.meta.dir, "../../../apps/web/public/data");

async function main(): Promise<void> {
  const handle = createDatabase();
  try {
    migrateDatabase(handle);
    // Keep the export reproducible: the human-facing status is
    // `lastVerifiedAt`, while generatedAt can be pinned for builds.
    const generatedAt =
      process.env.BUILD_TIMESTAMP ?? `${SITE.lastVerifiedAt}T00:00:00.000Z`;
    const dataset = datasetSchema.parse(loadDataset(handle.db, generatedAt));

    const withoutImage = dataset.plants.filter((plant) => !plant.image);
    if (withoutImage.length > 0) {
      throw new Error(
        `Export abgebrochen: ${withoutImage.length} Pflanzen ohne Bild (${withoutImage
          .map((plant) => plant.slug)
          .join(", ")}). Bitte data:enrich ausführen.`,
      );
    }

    await mkdir(OUTPUT_DIR, { recursive: true });
    await writeFile(path.join(OUTPUT_DIR, "dataset.json"), `${JSON.stringify(dataset, null, 2)}\n`);
    await writeFile(
      path.join(OUTPUT_DIR, "plants.json"),
      `${JSON.stringify(dataset.plants, null, 2)}\n`,
    );
    await writeFile(
      path.join(OUTPUT_DIR, "sources.json"),
      `${JSON.stringify(dataset.sources, null, 2)}\n`,
    );
    await writeFile(
      path.join(OUTPUT_DIR, "meta.json"),
      `${JSON.stringify(dataset.meta, null, 2)}\n`,
    );

    console.log(
      `[export] ${dataset.meta.plantCount} Pflanzen, ${dataset.meta.sourceCount} Quellen (${dataset.meta.officialSourceCount} amtlich), ${dataset.meta.imageCount} Bilder, ${dataset.meta.phaseCount} Phasen -> ${OUTPUT_DIR}/dataset.json`,
    );
  } finally {
    closeDatabase(handle);
  }
}

if (import.meta.main) {
  await main();
}
