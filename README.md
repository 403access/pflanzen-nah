# PflanzenNah

**Regulierte Pflanzen. Klar dokumentiert.**

PflanzenNah ist ein offenes, quellenbasiertes Nachschlagewerk zu Pflanzen, deren
Zubereitungen in Deutschland verschreibungspflichtig oder betäubungsmittelrechtlich
reguliert sind. Die Anwendung macht amtliche Grundlagen, botanische Steckbriefe,
Anbau- und Klimadaten, Entwicklungsphasen, Ernteinformationen und Bildquellen
nachvollziehbar.

> **Kein medizinischer oder rechtlicher Rat.** Die Inhalte dienen der Information und
> ersetzen keine ärztliche, apothekerliche oder juristische Beratung.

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

- Web-App: <http://localhost:5173>
- API: <http://localhost:3001/api/health>
- Doku: `bun run dev:docs` → <http://localhost:3002/docs/>

## Wichtige Befehle

| Befehl | Beschreibung |
| --- | --- |
| `bun run setup` | Migration, Seed und statischer Export |
| `bun run dev` | API und Web-App parallel starten |
| `bun run data:ingest` | Amtliche Quellen abrufen und Snapshot schreiben |
| `bun run data:enrich` | Bilder und botanische Referenzdaten anreichern |
| `bun run data:refresh` | Komplette Datenpipeline ausführen |
| `bun run test` | Unit-, API- und E2E-Tests |
| `bun run check` | Lint, Typecheck und alle Tests |
| `bun run build` | Web-App, statische Daten und Doku bauen |

Die vollständige Dokumentation liegt in [`docs/`](./docs) und wird über GitHub Pages
veröffentlicht.

## Daten und Quellen

Die Primärliste basiert auf:

- **AMVV Anlage 1** – Stoffe und Zubereitungen, die verschreibungspflichtig sind
- **BtMG Anlagen I–III** – Betäubungsmittel, einschließlich verschreibungsfähiger Stoffe
- **MedCanG / CanG** – medizinisches und nichtmedizinisches Cannabis
- **BfArM** – Bundesopiumstelle und Betäubungsmittelinformationen

Ergänzende Quellen für Taxonomie, Verbreitung, Bilder und Botanik:

- **Kew Plants of the World Online**
- **GBIF**
- **Wikimedia Commons**
- **Wikipedia** (DE/EN)

Jede Aussage im Datenmodell ist einer Quelle zugeordnet. Abrufzeitpunkt,
Inhalts-Hash und Extraktionsstatus werden gespeichert.

## Lizenz

- Code: [MIT](./LICENSE)
- Kuratierte Texte und Daten: [CC BY-SA 4.0](./LICENSE-DATA)
- Bilder: jeweils angegebene Lizenz der Urheber:innen (Wikimedia Commons)

Amtliche Gesetzestexte sind gemeinfrei. Die Nutzung der Quellen richtet sich nach
den Bedingungen der jeweiligen Anbieter.
