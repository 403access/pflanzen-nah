import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
const shell = readFileSync(path.join(WEB_DIST, "index.html"), "utf8");
cpSync(path.join(WEB_DIST, "index.html"), path.join(WEB_DIST, "404.html"));

function writeShell(route: string): void {
  const directory = path.join(WEB_DIST, route);
  mkdirSync(directory, { recursive: true });
  writeFileSync(path.join(directory, "index.html"), shell);
}

// Pre-render route shells so known deep links return HTTP 200 on Pages instead
// of the 404 fallback. React still hydrates the route on the client.
writeShell("pflanzen");
writeShell("quellen");
writeShell("methodik");

const datasetPath = path.join(WEB_DIST, "data", "dataset.json");
const routes = ["", "pflanzen", "quellen", "methodik"];
if (existsSync(datasetPath)) {
  const dataset = JSON.parse(readFileSync(datasetPath, "utf8")) as {
    plants: Array<{ slug: string }>;
  };
  for (const plant of dataset.plants) {
    const route = path.join("pflanzen", plant.slug);
    writeShell(route);
    routes.push(route);
  }
}

const origin = `https://403access.github.io${BASE_PATH}`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>${origin}${route}${route ? "/" : ""}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(path.join(WEB_DIST, "sitemap.xml"), sitemap);

writeFileSync(path.join(WEB_DIST, ".nojekyll"), "");

const pagesUrl = `https://403access.github.io${BASE_PATH}`;
console.log(`\n[pages] Fertig.`);
console.log(`[pages] App:  ${pagesUrl}`);
console.log(`[pages] Docs: ${pagesUrl}docs/`);
console.log(`[pages] SPA:  ${pagesUrl}pflanzen/`);
