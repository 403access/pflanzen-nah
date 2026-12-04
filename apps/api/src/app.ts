import type { AppDatabase } from "@pflanzen-nah/db";
import { loadDataset } from "@pflanzen-nah/db";
import {
  DEFAULT_FILTERS,
  filterPlants,
  LEGAL_STATUS_META,
  type PlantFilters,
  type StatusFilter,
  sortPlants,
} from "@pflanzen-nah/shared";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

export interface AppDependencies {
  db: AppDatabase;
  version?: string;
  corsOrigin?: string;
}

const STATUS_VALUES = new Set<string>([
  "all",
  "prescription",
  "controlled",
  ...Object.keys(LEGAL_STATUS_META),
]);

function parseStatus(value: string | undefined): StatusFilter {
  if (value && STATUS_VALUES.has(value)) return value as StatusFilter;
  return "all";
}

export function createApp({ db, version = "0.1.0", corsOrigin }: AppDependencies) {
  const app = new Hono();

  app.use("*", logger());
  app.use(
    "*",
    cors({
      origin: corsOrigin ?? process.env.CORS_ORIGIN ?? "http://localhost:5173",
      allowMethods: ["GET", "OPTIONS"],
      maxAge: 86400,
    }),
  );
  app.use("*", async (c, next) => {
    await next();
    c.header("X-Content-Type-Options", "nosniff");
    c.header("Referrer-Policy", "strict-origin-when-cross-origin");
  });

  app.get("/api/health", (c) =>
    c.json({
      status: "ok",
      version,
      timestamp: new Date().toISOString(),
    }),
  );

  app.get("/api/meta", (c) => {
    const dataset = loadDataset(db);
    c.header("Cache-Control", "public, max-age=300");
    return c.json(dataset.meta);
  });

  app.get("/api/plants", (c) => {
    const url = new URL(c.req.url);
    const filters: PlantFilters = {
      ...DEFAULT_FILTERS,
      q: url.searchParams.get("q") ?? "",
      status: parseStatus(url.searchParams.get("status") ?? undefined),
      family: url.searchParams.get("family") ?? "all",
      lifeForm: url.searchParams.get("lifeForm") ?? "all",
      indoorOutdoor:
        (url.searchParams.get("indoorOutdoor") as PlantFilters["indoorOutdoor"] | null) ?? "all",
      climateZone: url.searchParams.get("climateZone") ?? "all",
    };
    const dataset = loadDataset(db);
    const filtered = sortPlants(filterPlants(dataset.plants, filters), "name");
    c.header("Cache-Control", "public, max-age=300");
    return c.json({
      plants: filtered,
      count: filtered.length,
      total: dataset.plants.length,
    });
  });

  app.get("/api/plants/:slug", (c) => {
    const slug = c.req.param("slug");
    const dataset = loadDataset(db);
    const plant = dataset.plants.find((entry) => entry.slug === slug);
    if (!plant) {
      return c.json(
        {
          error: {
            code: "PLANT_NOT_FOUND",
            message: "Pflanze nicht gefunden.",
          },
        },
        404,
      );
    }
    c.header("Cache-Control", "public, max-age=300");
    return c.json(plant);
  });

  app.get("/api/sources", (c) => {
    const dataset = loadDataset(db);
    c.header("Cache-Control", "public, max-age=300");
    return c.json({ sources: dataset.sources, count: dataset.sources.length });
  });

  app.get("/api/dataset", (c) => {
    const dataset = loadDataset(db);
    c.header("Cache-Control", "public, max-age=300");
    return c.json(dataset);
  });

  app.notFound((c) =>
    c.json(
      {
        error: {
          code: "NOT_FOUND",
          message: "Endpunkt nicht gefunden.",
        },
      },
      404,
    ),
  );

  app.onError((error, c) => {
    console.error("[api]", error);
    return c.json(
      {
        error: {
          code: "INTERNAL_ERROR",
          message: "Interner Fehler bei der Datenabfrage.",
        },
      },
      500,
    );
  });

  return app;
}
