# PflanzenNah

**Regulierte Pflanzen. Klar dokumentiert.**

[![Live App](https://img.shields.io/badge/Live-App-153d2b)](https://403access.github.io/pflanzen-nah/)
[![Dokumentation](https://img.shields.io/badge/Doku-GitHub%20Pages-c9822f)](https://403access.github.io/pflanzen-nah/docs/)
[![CI](https://github.com/403access/pflanzen-nah/actions/workflows/ci.yml/badge.svg)](https://github.com/403access/pflanzen-nah/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/Code-MIT-153d2b)](./LICENSE)
[![Data: CC BY-SA 4.0](https://img.shields.io/badge/Data-CC%20BY--SA%204.0-c9822f)](./LICENSE-DATA)

PflanzenNah ist ein offenes, quellenbasiertes Nachschlagewerk zu Pflanzen, deren
Zubereitungen in Deutschland verschreibungspflichtig oder betäubungsmittelrechtlich
reguliert sind. Die Anwendung macht amtliche Grundlagen, botanische Steckbriefe,
Anbau- und Klimadaten, Entwicklungsphasen, Ernteinformationen und Bildquellen
nachvollziehbar.

> **Kein medizinischer oder rechtlicher Rat.** Die Inhalte dienen der Information und
> ersetzen keine ärztliche, apothekerliche oder juristische Beratung.

![Startseite von PflanzenNah](docs/assets/screenshot-home.webp)

## Was die App leistet

- **35 regulierte Pflanzen** aus 22 Familien, davon 29 in der verschreibungspflichtigen
  Gruppe und 6 kontrolliert, aber nicht verschreibbar.
- **9 amtliche Primärquellen**: AMVV, BtMG Anlagen I–III, BtMG §§ 1–2, MedCanG, KCanG
  und BfArM.
- **Quellenmatrix pro Pflanze**: Jede Feldgruppe nennt die belegende Quelle.
- **Botanik, Anbau, Klima, Boden, Phasen und Ernte** in strukturierter Form.
- **Bilder aus Wikimedia Commons** mit Urheber, Lizenz und Dateiseite.
- **Suche und Filter** nach Status, Familie, Lebensform, Standort und Klimazone.
- **Statischer Export** für GitHub Pages; lokal zusätzlich eine Hono-API.

| Explorer                                          | Detailseite                                        |
| ------------------------------------------------- | -------------------------------------------------- |
| ![Explorer](docs/assets/screenshot-explorer.webp) | ![Detailseite](docs/assets/screenshot-detail.webp) |

## Stack

- **Bun** – Runtime, Package Manager, Test Runner
- **React + TypeScript + Vite** – Web-App und Marketing-Seite
- **TanStack Query** – Datenabruf und Caching
- **Drizzle ORM + SQLite** – Schema, Migrationen, Abfragen
- **Hono** – API für lokale Entwicklung und Betrieb
- **Docusaurus** – Dokumentation
- **Playwright + Vitest + bun:test** – E2E-, Komponenten- und Integrationstests
- **GitHub Actions + GitHub Pages** – CI/CD und Hosting

## Schnellstart

```bash
bun install
bun run setup      # DB migrieren, Daten seeden, statische Daten exportieren
bun run dev        # API (Port 3001) + Web-App (Port 5173)
```

Danach:

- Web-App: [http://localhost:5173](http://localhost:5173)
- API: [http://localhost:3001/api/health](http://localhost:3001/api/health)
- Doku: `bun run dev:docs` → [http://localhost:3002/docs/](http://localhost:3002/docs/)

## Wichtige Befehle

| Befehl                  | Beschreibung                                          |
| ----------------------- | ----------------------------------------------------- |
| `bun run setup`         | Migration, Seed und statischer Export                 |
| `bun run dev`           | API und Web-App parallel starten                      |
| `bun run data:ingest`   | Amtliche Quellen abrufen und Snapshot schreiben       |
| `bun run data:enrich`   | Bilder und botanische Referenzdaten anreichern        |
| `bun run data:refresh`  | Komplette Datenpipeline ausführen                     |
| `bun run data:validate` | Datensatz und Quellen validieren                      |
| `bun run test`          | Unit-, API-, Komponenten- und E2E-Tests               |
| `bun run check`         | Lint, Typecheck und alle Tests                        |
| `bun run build:pages`   | Web-App, Doku und SPA-Fallback für GitHub Pages bauen |

## Architektur

```text
apps/
  web/      React + Vite + TanStack Query + Playwright
  api/      Hono + Bun + Drizzle
  docs/     Docusaurus (synchronisiert aus docs/)
packages/
  db/       Schema, Migrationen, Repository
  shared/   Typen, Statuslogik, Filter, Formatierung
  data/     Quellenregister, kuratierte Pflanzen, Pipeline
docs/       Kanonische Projekt-, Produkt- und Betriebsdokumentation
```

Die App nutzt lokal die API (`/api/dataset`). Im Production-Build liest TanStack Query
den statischen Datensatz `data/dataset.json`. Dadurch läuft die Anwendung vollständig
auf GitHub Pages, ohne Server.

Mehr dazu in der [technischen Architektur](docs/02-technische-architektur.md).

## Daten und Quellen

Die Primärliste basiert auf:

- **AMVV Anlage 1** – Stoffe und Zubereitungen, die verschreibungspflichtig sind
- **BtMG Anlagen I–III** – Betäubungsmittel, einschließlich verschreibungsfähiger Stoffe
- **MedCanG / KCanG** – medizinisches und nichtmedizinisches Cannabis
- **BfArM** – Bundesopiumstelle und Betäubungsmittelinformationen

Ergänzende Quellen für Taxonomie, Verbreitung, Bilder und Botanik:

- **Kew Plants of the World Online** (dokumentierte Referenz)
- **GBIF**
- **Wikimedia Commons**
- **Wikipedia** (DE/EN)
- **Plants For A Future**

Jede Aussage im Datenmodell ist einer Quelle zugeordnet. Abrufzeitpunkt,
Inhalts-Hash und Extraktionsstatus werden gespeichert.

## Dokumentation

- [Projektbeschreibung](docs/00-projektbeschreibung.md)
- [Feature-Beschreibung](docs/01-features.md)
- [Technische Architektur](docs/02-technische-architektur.md)
- [High-Level-Roadmap](docs/03-roadmap-high-level.md)
- [Datenmodell](docs/datenmodell.md)
- [Quellen & Methodik](docs/quellen-und-methodik.md)
- [API](docs/api.md)
- [Testing](docs/testing.md)
- [Deployment](docs/deployment.md)

## Projektstatus

- [x] Amtliche Quellen gelesen und gehasht
- [x] 35 Pflanzenprofile kuratiert
- [x] 35 Bilder mit Lizenz und Credit
- [x] SQLite + Drizzle + Migrationen
- [x] API mit Integrationstests
- [x] Marketing-Seite, Explorer und Detailseiten
- [x] Quellenregister und Methodik
- [x] Docusaurus-Dokumentation
- [x] Playwright-E2E (24 Szenarien)
- [x] GitHub Actions CI
- [x] GitHub Pages Deployment

## Lizenz

- Code: [MIT](./LICENSE)
- Kuratierte Texte und Daten: [CC BY-SA 4.0](./LICENSE-DATA)
- Bilder: jeweils angegebene Lizenz der Urheber:innen (Wikimedia Commons)

Amtliche Gesetzestexte sind gemeinfrei. Die Nutzung der Quellen richtet sich nach
den Bedingungen der jeweiligen Anbieter.

## Beitragen

Beiträge sind willkommen. Bitte lies [CONTRIBUTING.md](./CONTRIBUTING.md) und beachte
den [Verhaltenskodex](./CODE_OF_CONDUCT.md).
