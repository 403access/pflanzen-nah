import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export const SNAPSHOT_DIR = path.resolve(import.meta.dir, "../snapshots/sources");

export interface SourceSnapshot {
  id: string;
  url: string;
  fetchedAt: string;
  httpStatus: number;
  contentHash: string;
  charCount: number;
  text: string;
  mentions: string[];
  status: "read" | "error";
  error: string | null;
}

export function snapshotPath(id: string): string {
  return path.join(SNAPSHOT_DIR, `${id}.json`);
}

export async function readSourceSnapshot(id: string): Promise<SourceSnapshot | null> {
  try {
    return JSON.parse(await readFile(snapshotPath(id), "utf8")) as SourceSnapshot;
  } catch {
    return null;
  }
}

export async function writeSourceSnapshot(snapshot: SourceSnapshot): Promise<void> {
  await mkdir(SNAPSHOT_DIR, { recursive: true });
  await writeFile(snapshotPath(snapshot.id), `${JSON.stringify(snapshot, null, 2)}\n`);
}

export async function listSourceSnapshots(): Promise<SourceSnapshot[]> {
  const { readdir } = await import("node:fs/promises");
  try {
    const files = await readdir(SNAPSHOT_DIR);
    const snapshots: SourceSnapshot[] = [];
    for (const file of files.filter((entry) => entry.endsWith(".json"))) {
      const snapshot = await readSourceSnapshot(file.replace(/\.json$/, ""));
      if (snapshot) snapshots.push(snapshot);
    }
    return snapshots;
  } catch {
    return [];
  }
}
