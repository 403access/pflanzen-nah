---

sidebar_position: 9
title: Entwicklung
---

# Entwicklung

## Voraussetzungen

- Bun ≥ 1.2 (getestet mit 1.4.4)
- Node.js ≥ 20 nur für Tooling, das Bun nicht abdeckt
- Git
- Optional: Playwright-Browser für E2E

## Einrichtung

```bash
git clone https://github.com/403access/pflanzen-nah.git
cd pflanzen-nah
bun install
bun run setup
bun run dev
```

`setup` führt Migration, Seed und statischen Export aus. Danach:

| Dienst  | URL                                                                             |
| ------- | ------------------------------------------------------------------------------- |
| Web-App | [http://localhost:5173](http://localhost:5173)                                  |
| API     | [http://localhost:3001/api/health](http://localhost:3001/api/health)            |
| Doku    | [http://localhost:3002/docs/](http://localhost:3002/docs/) (`bun run dev:docs`) |

## Struktur

```text
apps/
  web/      React, Vite, TanStack Query, Playwright
  api/      Hono, Bun, Drizzle
  docs/     Docusaurus
packages/
  db/       Schema, Migrationen, Repository
  shared/   Typen, Statuslogik, Filter, Formatierung
  data/     Quellen, kuratierte Pflanzen, Pipeline
docs/       Kanonische Projekt- und Produktdokumentation
```

## Skripte

| Befehl                  | Beschreibung                            |
| ----------------------- | --------------------------------------- |
| `bun run dev`           | Setup + API + Web parallel              |
| `bun run dev:api`       | Nur API                                 |
| `bun run dev:web`       | Nur Web                                 |
| `bun run dev:docs`      | Docusaurus-Dev-Server                   |
| `bun run db:generate`   | Drizzle-Migration erzeugen              |
| `bun run db:migrate`    | Migrationen anwenden                    |
| `bun run db:reset`      | Lokale DB löschen                       |
| `bun run data:ingest`   | Amtliche Quellen abrufen                |
| `bun run data:enrich`   | Bilder und Referenzen anreichern        |
| `bun run data:seed`     | Daten in SQLite schreiben               |
| `bun run data:export`   | Statischen Datensatz erzeugen           |
| `bun run data:validate` | Datensatz validieren                    |
| `bun run data:refresh`  | Komplette Pipeline                      |
| `bun run test`          | Alle Tests                              |
| `bun run check`         | Lint, Typecheck, Tests                  |
| `bun run build`         | Daten, statische Web-App und Doku bauen |

## Konventionen

- **TypeScript strict**, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`.
- **Biome** für Linting und Formatierung; keine ESLint-/Prettier-Dopplung.
- **Drizzle** für alle Datenbankzugriffe; kein handgeschriebenes SQL in der API.
- **Shared Types** für API, Export und UI.
- **Deutsche UI-Texte**, englische Code-Bezeichner und Commit-Typen.
- **Keine Secrets** im Repository; `.env.example` dokumentiert Variablen.

## Neue Pflanze hinzufügen

1. Profil in `packages/data/src/plants/prescription-*.ts` oder `controlled.ts`
   ergänzen.
2. `definePlant` mit Quellenoptionen aufrufen.
3. Pflanze in `packages/data/src/curated.ts` registrieren.
4. Rechtsreferenz mit Quelle und Originalzitat hinterlegen.
5. `bun run data:enrich --only=<slug> --force` für Bild und Referenzdaten.
6. `bun run data:seed && bun run data:export && bun run data:validate`.
7. Tests und Build ausführen.

## Neue Quelle hinzufügen

1. Eintrag in `packages/data/src/official-sources.ts` ergänzen.
2. Mention-Pattern für die betroffenen Pflanzen hinterlegen.
3. `bun run data:ingest` ausführen und Snapshot prüfen.
4. Rechtsreferenzen in den Pflanzenprofilen ergänzen.
5. Datenvalidierung und Tests laufen lassen.

## Umgebungsvariablen

Siehe `.env.example`:

| Variable              | Bedeutung                  |
| --------------------- | -------------------------- |
| `PORT`                | API-Port (Default 3001)    |
| `DATABASE_PATH`       | Pfad zur SQLite-Datei      |
| `CORS_ORIGIN`         | erlaubter Web-Origin       |
| `VITE_API_URL`        | API-Basis für die Web-App  |
| `VITE_DATA_MODE`      | `api` oder `static`        |
| `VITE_BASE_PATH`      | Base-Path für GitHub Pages |
| `DOCUSAURUS_BASE_URL` | Base-Path der Doku         |
| `INGEST_USER_AGENT`   | User-Agent der Pipeline    |
| `INGEST_TIMEOUT_MS`   | Timeout der Quellenabrufe  |

## Troubleshooting

| Problem                     | Lösung                                          |
| --------------------------- | ----------------------------------------------- |
| API liefert leere Daten     | `bun run setup` ausführen                       |
| Bilder fehlen               | `bun run data:enrich --force`; Credits prüfen   |
| `bun:sqlite` nicht gefunden | Skript mit `bun`, nicht mit `node`, ausführen   |
| Doku baut nicht             | `bun run dev:docs` und TypeScript-Fehler prüfen |
| E2E findet Server nicht     | `bun run build:pages` und Preview-Port prüfen   |
