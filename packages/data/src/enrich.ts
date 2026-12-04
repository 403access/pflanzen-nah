import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { PlantImage } from "@pflanzen-nah/shared";
import sharp from "sharp";
import { curatedPlants } from "./curated";

const DATA_ROOT = path.resolve(import.meta.dir, "..");
const ENRICHMENT_DIR = path.join(DATA_ROOT, "enrichment");
const WEB_IMAGES_DIR = path.resolve(DATA_ROOT, "../../apps/web/public/images/plants");

/**
 * Wikimedia Commons lead images are usually good, but a few species use
 * historical plates or habitat shots as the article image. These overrides pick
 * a more useful diagnostic photo while keeping attribution automatic.
 */
const PREFERRED_IMAGES: Record<string, string> = {
  "convallaria-majalis": "File:Convallaria majalis inflorescence - Keila.jpg",
  "erythroxylum-coca": "File:Coca (Erythroxylum coca) en Meta (Colombia) 2.jpg",
  "catha-edulis": "File:Catha edulis in Tropengewächshäuser des Botanischen Gartens.jpg",
  "strophanthus-kombe": "File:Strophanthus kombe00.jpg",
  "strychnos-nux-vomica": "File:Strychnos nux-vomica (6941682288).jpg",
  "veratrum-album": "File:Veratrum album RF.jpg",
  "citrullus-colocynthis": "File:Citrullus colocynthis kz01.jpg",
  "convolvulus-scammonia": "File:Convolvulus scammonia.JPG",
};

const UA =
  process.env.INGEST_USER_AGENT ??
  "PflanzenNah/0.1 (educational plant database; +https://github.com/403access/pflanzen-nah)";
const TIMEOUT = Number(process.env.INGEST_TIMEOUT_MS ?? 25000);

export interface WikipediaRecord {
  title: string;
  url: string;
  extract: string;
  status: number;
}

export interface EnrichmentRecord {
  slug: string;
  scientificName: string;
  generatedAt: string;
  wikipedia: {
    de: WikipediaRecord | null;
    en: WikipediaRecord | null;
  };
  gbif: {
    usageKey: number;
    scientificName: string;
    family: string;
    genus: string;
    rank: string;
    status: string;
    confidence: number;
    url: string;
  } | null;
  pfaf: {
    url: string;
    status: number;
    featured: boolean;
  } | null;
  image: PlantImage | null;
  imageCandidates?: string[];
}

interface CommonsImageInfo {
  title: string;
  url: string;
  thumburl?: string;
  descriptionurl?: string;
  width: number;
  height: number;
  mime: string;
  extmetadata?: Record<string, { value: string }>;
}

async function fetchWithTimeout(url: string, init?: RequestInit): Promise<Response> {
  return fetch(url, {
    ...init,
    headers: {
      "user-agent": UA,
      accept: "application/json, text/html;q=0.9, */*;q=0.8",
      ...(init?.headers ?? {}),
    },
    signal: AbortSignal.timeout(TIMEOUT),
  });
}

function stripHtml(value: string | undefined): string {
  if (!value) return "";
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTitleFromWikipediaUrl(url: string): string {
  const parsed = new URL(url);
  return decodeURIComponent(parsed.pathname.split("/").pop() ?? "");
}

function normalizeWikiRecord(
  json: unknown,
  lang: "de" | "en",
  fallbackTitle: string,
  status: number,
): WikipediaRecord | null {
  if (status !== 200 || typeof json !== "object" || json === null) return null;
  const data = json as { title?: string; extract?: string };
  if (!data.extract) return null;
  return {
    title: data.title ?? fallbackTitle,
    url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(data.title ?? fallbackTitle)}`,
    extract: data.extract,
    status,
  };
}

async function fetchWikipedia(
  lang: "de" | "en",
  scientificName: string,
): Promise<WikipediaRecord | null> {
  const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
    scientificName,
  )}`;
  try {
    const response = await fetchWithTimeout(url);
    const json = await response.json().catch(() => null);
    return normalizeWikiRecord(json, lang, scientificName, response.status);
  } catch {
    return null;
  }
}

async function fetchGbif(scientificName: string): Promise<EnrichmentRecord["gbif"]> {
  const matchUrl = `https://api.gbif.org/v1/species/match?name=${encodeURIComponent(
    scientificName,
  )}&strict=true`;
  try {
    const response = await fetchWithTimeout(matchUrl);
    const match = (await response.json()) as {
      usageKey?: number;
      scientificName?: string;
      family?: string;
      genus?: string;
      rank?: string;
      status?: string;
      confidence?: number;
    };
    if (match.usageKey && match.rank === "SPECIES") {
      return {
        usageKey: match.usageKey,
        scientificName: match.scientificName ?? scientificName,
        family: match.family ?? "",
        genus: match.genus ?? "",
        rank: match.rank,
        status: match.status ?? "ACCEPTED",
        confidence: match.confidence ?? 0,
        url: `https://www.gbif.org/species/${match.usageKey}`,
      };
    }
    const searchUrl = `https://api.gbif.org/v1/species/search?q=${encodeURIComponent(
      scientificName,
    )}&rank=SPECIES&limit=1`;
    const searchResponse = await fetchWithTimeout(searchUrl);
    const search = (await searchResponse.json()) as {
      results?: Array<{
        key?: number;
        scientificName?: string;
        family?: string;
        genus?: string;
        rank?: string;
        taxonomicStatus?: string;
        confidence?: number;
      }>;
    };
    const result = search.results?.[0];
    if (!result?.key) return null;
    return {
      usageKey: result.key,
      scientificName: result.scientificName ?? scientificName,
      family: result.family ?? "",
      genus: result.genus ?? "",
      rank: result.rank ?? "SPECIES",
      status: result.taxonomicStatus ?? "ACCEPTED",
      confidence: result.confidence ?? 0,
      url: `https://www.gbif.org/species/${result.key}`,
    };
  } catch {
    return null;
  }
}

async function fetchPfaf(scientificName: string): Promise<EnrichmentRecord["pfaf"]> {
  const url = `https://pfaf.org/user/Plant.aspx?LatinName=${encodeURIComponent(
    scientificName,
  ).replace(/%20/g, "+")}`;
  try {
    const response = await fetchWithTimeout(url);
    const html = await response.text();
    const text = stripHtml(html);
    const featured =
      response.status === 200 &&
      text.includes("Physical Characteristics") &&
      /(?:is an? (?:evergreen )?(?:annual|biennial|perennial|shrub|tree|bulb)|growing to)/i.test(
        text,
      );
    return { url, status: response.status, featured };
  } catch {
    return { url, status: 0, featured: false };
  }
}

function scoreCommonsImage(info: CommonsImageInfo): number {
  const title = info.title.toLowerCase();
  let score = 0;
  if (info.width >= 1000) score += 3;
  else if (info.width >= 600) score += 2;
  if (info.height >= 600) score += 2;
  if (info.mime === "image/jpeg") score += 2;
  if (info.mime === "image/png") score += 1;
  if (/(map|distribution|range|diagram|drawing|illustration|logo|icon|chart)/.test(title)) {
    score -= 8;
  }
  if (/(flower|bluete|blüte|habit|plant|leaf|leaves|fruit|kapsel)/.test(title)) score += 2;
  return score;
}

async function commonsByTitle(title: string): Promise<CommonsImageInfo | null> {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("format", "json");
  url.searchParams.set("titles", title);
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url|extmetadata|size|mime");
  url.searchParams.set("iiurlwidth", "1400");
  url.searchParams.set("origin", "*");
  try {
    const response = await fetchWithTimeout(url.toString());
    const json = (await response.json()) as {
      query?: { pages?: Record<string, { title?: string; imageinfo?: CommonsImageInfo[] }> };
    };
    const pages = Object.values(json.query?.pages ?? {});
    const info = pages[0]?.imageinfo?.[0];
    if (!info) return null;
    return { ...info, title: pages[0]?.title ?? title };
  } catch {
    return null;
  }
}

async function commonsSearch(scientificName: string): Promise<CommonsImageInfo[]> {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("format", "json");
  url.searchParams.set("generator", "search");
  url.searchParams.set("gsrsearch", `${scientificName} filetype:bitmap`);
  url.searchParams.set("gsrnamespace", "6");
  url.searchParams.set("gsrlimit", "12");
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url|extmetadata|size|mime");
  url.searchParams.set("iiurlwidth", "1400");
  url.searchParams.set("origin", "*");
  try {
    const response = await fetchWithTimeout(url.toString());
    const json = (await response.json()) as {
      query?: { pages?: Record<string, { title?: string; imageinfo?: CommonsImageInfo[] }> };
    };
    return Object.values(json.query?.pages ?? {})
      .map((page) => {
        const info = page.imageinfo?.[0];
        return info ? { ...info, title: page.title ?? info.title } : null;
      })
      .filter((info): info is CommonsImageInfo => Boolean(info))
      .sort((a, b) => scoreCommonsImage(b) - scoreCommonsImage(a));
  } catch {
    return [];
  }
}

function licenseUrlFor(license: string, fallback: string): string {
  const normalized = license.toLowerCase();
  if (normalized.includes("cc0")) return "https://creativecommons.org/publicdomain/zero/1.0/";
  if (normalized.includes("public domain")) {
    return "https://creativecommons.org/publicdomain/mark/1.0/";
  }
  const match = normalized.match(/cc by(-sa)? ([0-9.]+)/);
  if (match) {
    const variant = match[1] ?? "";
    const version = match[2] ?? "4.0";
    return `https://creativecommons.org/licenses/by${variant}/${version}/`;
  }
  return fallback;
}

async function buildImage(
  slug: string,
  scientificName: string,
  commonNameDe: string,
  candidate: CommonsImageInfo,
): Promise<PlantImage | null> {
  const meta = candidate.extmetadata ?? {};
  const license = stripHtml(meta.LicenseShortName?.value) || "Wikimedia Commons";
  const credit =
    stripHtml(meta.Artist?.value) || stripHtml(meta.Credit?.value) || "Wikimedia Commons";
  const sourceUrl = candidate.descriptionurl ?? candidate.url;
  const remoteUrl = candidate.thumburl ?? candidate.url;
  if (!remoteUrl) return null;

  try {
    const response = await fetchWithTimeout(remoteUrl);
    if (!response.ok) return null;
    const buffer = Buffer.from(await response.arrayBuffer());
    const outputPath = path.join(WEB_IMAGES_DIR, `${slug}.webp`);
    const info = await sharp(buffer)
      .rotate()
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(outputPath);
    return {
      src: `images/plants/${slug}.webp`,
      alt: `${commonNameDe} (${scientificName})`,
      credit,
      license,
      licenseUrl: licenseUrlFor(license, sourceUrl),
      sourceUrl,
      width: info.width,
      height: info.height,
    };
  } catch {
    return null;
  }
}

async function findImage(plant: (typeof curatedPlants)[number]): Promise<PlantImage | null> {
  const preferredTitle = PREFERRED_IMAGES[plant.slug];
  if (preferredTitle) {
    const preferred = await commonsByTitle(preferredTitle);
    if (preferred) {
      const image = await buildImage(
        plant.slug,
        plant.scientificName,
        plant.commonNameDe,
        preferred,
      );
      if (image) return image;
    }
  }

  const candidates: CommonsImageInfo[] = [];

  for (const lang of ["de", "en"] as const) {
    const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
      plant.scientificName,
    )}`;
    try {
      const response = await fetchWithTimeout(url);
      if (!response.ok) continue;
      const json = (await response.json()) as {
        originalimage?: { source?: string };
        thumbnail?: { source?: string };
      };
      const source = json.originalimage?.source ?? json.thumbnail?.source;
      if (!source) continue;
      const title = `File:${extractTitleFromWikipediaUrl(source)}`;
      const info = await commonsByTitle(title);
      if (info) candidates.push(info);
    } catch {
      // Continue with Commons search.
    }
  }

  candidates.push(...(await commonsSearch(plant.scientificName)));

  const usable = candidates
    .filter((candidate) => candidate.mime?.startsWith("image/"))
    .filter((candidate) => candidate.width >= 500 && candidate.height >= 350)
    .filter((candidate) => {
      const license = stripHtml(candidate.extmetadata?.LicenseShortName?.value);
      return license && !/fair use|all rights reserved/i.test(license);
    })
    .sort((a, b) => scoreCommonsImage(b) - scoreCommonsImage(a));

  for (const candidate of usable.slice(0, 5)) {
    const image = await buildImage(plant.slug, plant.scientificName, plant.commonNameDe, candidate);
    if (image) return image;
  }
  return null;
}

async function loadExisting(slug: string): Promise<EnrichmentRecord | null> {
  try {
    return JSON.parse(await readFile(path.join(ENRICHMENT_DIR, `${slug}.json`), "utf8"));
  } catch {
    return null;
  }
}

async function main(): Promise<void> {
  const forceAll = process.argv.includes("--force");
  const onlyArg = process.argv.find((arg) => arg.startsWith("--only="));
  const only = onlyArg
    ? new Set(
        onlyArg
          .replace("--only=", "")
          .split(",")
          .map((value) => value.trim()),
      )
    : null;
  await mkdir(ENRICHMENT_DIR, { recursive: true });
  await mkdir(WEB_IMAGES_DIR, { recursive: true });

  const credits: Array<{
    slug: string;
    scientificName: string;
    credit: string;
    license: string;
    licenseUrl: string;
    sourceUrl: string;
    src: string;
  }> = [];

  for (const plant of curatedPlants) {
    if (only && !only.has(plant.slug)) {
      const existing = await loadExisting(plant.slug);
      if (existing?.image) {
        credits.push({
          slug: plant.slug,
          scientificName: plant.scientificName,
          credit: existing.image.credit,
          license: existing.image.license,
          licenseUrl: existing.image.licenseUrl,
          sourceUrl: existing.image.sourceUrl,
          src: existing.image.src,
        });
      }
      continue;
    }

    const force = forceAll || Boolean(only?.has(plant.slug));
    const existing = force ? null : await loadExisting(plant.slug);
    if (existing?.image && !force) {
      console.log(`[enrich] ${plant.slug}: aus Cache`);
      credits.push({
        slug: plant.slug,
        scientificName: plant.scientificName,
        credit: existing.image.credit,
        license: existing.image.license,
        licenseUrl: existing.image.licenseUrl,
        sourceUrl: existing.image.sourceUrl,
        src: existing.image.src,
      });
      continue;
    }

    console.log(`[enrich] ${plant.slug}: Wikipedia, GBIF, PFAF, Bild ...`);
    const [de, en, gbif, pfaf] = await Promise.all([
      fetchWikipedia("de", plant.scientificName),
      fetchWikipedia("en", plant.scientificName),
      fetchGbif(plant.scientificName),
      fetchPfaf(plant.scientificName),
    ]);
    const image = await findImage(plant);

    const record: EnrichmentRecord = {
      slug: plant.slug,
      scientificName: plant.scientificName,
      generatedAt: new Date().toISOString(),
      wikipedia: { de, en },
      gbif,
      pfaf,
      image,
    };
    await writeFile(
      path.join(ENRICHMENT_DIR, `${plant.slug}.json`),
      `${JSON.stringify(record, null, 2)}\n`,
    );
    if (image) {
      credits.push({
        slug: plant.slug,
        scientificName: plant.scientificName,
        credit: image.credit,
        license: image.license,
        licenseUrl: image.licenseUrl,
        sourceUrl: image.sourceUrl,
        src: image.src,
      });
    }
    console.log(
      `[enrich] ${plant.slug}: wiki=${de ? "de" : en ? "en" : "-"} gbif=${
        gbif ? "ok" : "-"
      } pfaf=${pfaf?.featured ? "ok" : "-"} image=${image ? "ok" : "FEHLT"}`,
    );
    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  await writeFile(
    path.join(WEB_IMAGES_DIR, "CREDITS.json"),
    `${JSON.stringify(credits, null, 2)}\n`,
  );
  console.log(`[enrich] ${credits.length} Bildnachweise geschrieben.`);
}

if (import.meta.main) {
  await main();
}
