import { createHash } from "node:crypto";
import {
  closeDatabase,
  createDatabase,
  migrateDatabase,
  type DatabaseHandle,
} from "@pflanzen-nah/db";
import * as schema from "@pflanzen-nah/db/schema";
import { OFFICIAL_SOURCES } from "./official-sources";
import { writeSourceSnapshot, type SourceSnapshot } from "./source-snapshot";

const UA =
  process.env.INGEST_USER_AGENT ??
  "PflanzenNah/0.1 (educational plant database; +https://github.com/403access/pflanzen-nah)";
const TIMEOUT = Number(process.env.INGEST_TIMEOUT_MS ?? 25000);

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function decodeEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&#0?39;/g, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&shy;/gi, "");
}

function htmlToText(html: string): string {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|tr|li|h[1-6]|table|section|article)>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[ \t\f\v]+/g, " ")
    .replace(/\n\s*\n\s*\n+/g, "\n\n")
    .trim();
}

async function fetchSource(url: string): Promise<{
  status: number;
  text: string;
  error: string | null;
}> {
  try {
    const response = await fetch(url, {
      headers: {
        "user-agent": UA,
        accept: "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.8",
        "accept-language": "de-DE,de;q=0.9,en;q=0.8",
      },
      signal: AbortSignal.timeout(TIMEOUT),
    });
    const html = await response.text();
    return {
      status: response.status,
      text: htmlToText(html),
      error: response.ok ? null : `HTTP ${response.status}`,
    };
  } catch (error) {
    return { status: 0, text: "", error: String(error) };
  }
}

function detectMentions(
  text: string,
  patterns: (typeof OFFICIAL_SOURCES)[number]["mentions"],
): string[] {
  const haystack = text.toLowerCase();
  const found = new Set<string>();
  for (const pattern of patterns) {
    if (pattern.tokens.some((token) => haystack.includes(token.toLowerCase()))) {
      found.add(pattern.slug);
    }
  }
  return [...found].sort();
}

async function ingest(handle: DatabaseHandle): Promise<void> {
  const startedAt = new Date().toISOString();
  const log: Array<{ sourceId: string; status: string; message: string }> = [];
  let mentionCount = 0;

  for (const source of OFFICIAL_SOURCES) {
    const result = await fetchSource(source.url);
    const mentions = result.error ? [] : detectMentions(result.text, source.mentions);
    mentionCount += mentions.length;

    const snapshot: SourceSnapshot = {
      id: source.id,
      url: source.url,
      fetchedAt: new Date().toISOString(),
      httpStatus: result.status,
      contentHash: sha256(result.text || (result.error ?? "")),
      charCount: result.text.length,
      text: result.text,
      mentions,
      status: result.error ? "error" : "read",
      error: result.error,
    };
    await writeSourceSnapshot(snapshot);

    const message = result.error
      ? `Fehler: ${result.error}`
      : `${result.status} · ${result.text.length} Zeichen · ${mentions.length} Nennungen`;
    log.push({
      sourceId: source.id,
      status: snapshot.status,
      message,
    });
    console.log(`[ingest] ${source.id}: ${message}`);
    await new Promise((resolve) => setTimeout(resolve, 300));
  }

  handle.db
    .insert(schema.ingestRuns)
    .values({
      startedAt,
      finishedAt: new Date().toISOString(),
      status: log.some((entry) => entry.status === "error") ? "partial" : "success",
      sourceCount: OFFICIAL_SOURCES.length,
      mentionCount,
      log,
    })
    .run();

  const failed = log.filter((entry) => entry.status === "error").length;
  console.log(
    `[ingest] ${OFFICIAL_SOURCES.length} Quellen, ${mentionCount} Pflanzennennungen, ${failed} Fehler.`,
  );
}

async function main(): Promise<void> {
  const handle = createDatabase();
  try {
    migrateDatabase(handle);
    await ingest(handle);
  } finally {
    closeDatabase(handle);
  }
}

if (import.meta.main) {
  await main();
}
