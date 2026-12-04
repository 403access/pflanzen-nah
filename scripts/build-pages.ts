import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dir, "..");
const WEB_DIST = path.join(ROOT, "apps", "web", "dist");
const DOCS_DIST = path.join(ROOT, "apps", "docs", "build");
const BASE_PATH = (process.env.VITE_BASE_PATH ?? "/pflanzen-nah/").replace(/\/?$/, "/");
const DOCS_BASE = process.env.DOCUSAURUS_BASE_URL ?? `${BASE_PATH}docs/`;

function run(command: string, env: Record<string, string> = {}): void {
  console.log(`\n[pages] $ ${command}`);
  execSync(command, {
    cwd: ROOT,
    stdio: "inherit",
    env: { ...process.env, ...env },
  });
}

run("bun run data:export");
run("bun run --cwd apps/web build", {
  VITE_DATA_MODE: "static",
  VITE_BASE_PATH: BASE_PATH,
});
run("bun run docs:sync");
execSync("bun run --cwd apps/docs build", {
  cwd: ROOT,
  stdio: "inherit",
  env: { ...process.env, DOCUSAURUS_BASE_URL: DOCS_BASE },
});

if (!existsSync(path.join(WEB_DIST, "index.html"))) {
  throw new Error("Web-Build fehlt: apps/web/dist/index.html");
}
if (!existsSync(path.join(DOCS_DIST, "index.html"))) {
  throw new Error("Doku-Build fehlt: apps/docs/build/index.html");
}

const docsTarget = path.join(WEB_DIST, "docs");
mkdirSync(docsTarget, { recursive: true });
cpSync(DOCS_DIST, docsTarget, { recursive: true });

// GitHub Pages serves 404.html for unknown deep links. The SPA handles routing
// after the fallback page loads.
cpSync(path.join(WEB_DIST, "index.html"), path.join(WEB_DIST, "404.html"));
writeFileSync(path.join(WEB_DIST, ".nojekyll"), "");

const pagesUrl = `https://403access.github.io${BASE_PATH}`;
console.log(`\n[pages] Fertig.`);
console.log(`[pages] App:  ${pagesUrl}`);
console.log(`[pages] Docs: ${pagesUrl}docs/`);
console.log(`[pages] SPA:  ${pagesUrl}pflanzen/`);
