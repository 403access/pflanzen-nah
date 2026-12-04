import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dir, "..");
const SOURCE = path.join(ROOT, "docs");
const DESTINATION = path.join(ROOT, "apps", "docs", "docs");

await rm(DESTINATION, { recursive: true, force: true });
await mkdir(DESTINATION, { recursive: true });
await cp(SOURCE, DESTINATION, { recursive: true });

async function countMarkdown(directory: string): Promise<number> {
  const entries = await readdir(directory, { withFileTypes: true });
  let count = 0;
  for (const entry of entries) {
    if (entry.isDirectory()) count += await countMarkdown(path.join(directory, entry.name));
    else if (entry.name.endsWith(".md") || entry.name.endsWith(".mdx")) count += 1;
  }
  return count;
}

console.log(
  `[docs] ${await countMarkdown(DESTINATION)} Markdown-Dateien nach apps/docs/docs synchronisiert.`,
);
