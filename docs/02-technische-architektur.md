---

sidebar_position: 3
title: Technische Architektur
---

# Technische Architektur

## 1. Architekturprinzipien

1. **Eine Datenwahrheit.** Kuratierte Inhalte, Quellen und Rechtsreferenzen liegen in
   TypeScript-Datenmodulen und werden über Drizzle in SQLite gespiegelt. Die Web-App
   liest ausschließlich aus diesem Datenmodell.
2. **Statisch hostbar.** GitHub Pages kann keinen Bun-Server betreiben. Deshalb erzeugt
   die Pipeline einen statischen Datensatz (`dataset.json`), den die Web-App über
   TanStack Query lädt. Lokal steht zusätzlich eine Hono-API bereit.
3. **Quellen als First-Class-Objekte.** Jede Quelle hat ID, Herausgeber, URL, Typ,
   Abrufzeitpunkt, HTTP-Status, Inhalts-Hash und Extraktionsergebnis.
4. **Feldbezogene Provenienz.** Die Verknüpfung `plant_sources` enthält die abgedeckten
   Felder. So ist sichtbar, welche Quelle Bild, Klima, Ernte oder Recht belegt.
5. **Reproduzierbarkeit.** Netzwerkabhängige Schritte schreiben Snapshots. Der Build
   kann aus dem Repository und dem Seed reproduziert werden.
6. **Typsicherheit über Grenzen.** Shared Types beschreiben API- und Exportformat.
   Drizzle-Typen werden in Query-Mapper übersetzt.

## 2. Monorepo-Struktur

```text
pflanzen-nah/
├── apps/
│   ├── web/                 React + Vite + TanStack Query
│   │   ├── src/
│   │   │   ├── components/  Layout, Karten, Filter, Timeline, Quellen
│   │   │   ├── pages/       Marketing, Explorer, Detail, Quellen, Methodik
│   │   │   ├── lib/         Datenclient, Filter, Formatierung
│   │   │   └── styles.css   Designsystem
│   │   ├── e2e/             Playwright-Spezifikationen
│   │   └── public/          Bilder, Fonts, statischer Datensatz
│   ├── api/                 Hono-API (Bun)
│   │   ├── src/app.ts       Reine App für Tests
│   │   └── src/index.ts     Server-Bootstrap
│   └── docs/                Docusaurus
├── packages/
│   ├── db/                  Drizzle-Schema, Client, Migrationen, Seed
│   ├── shared/              Typen, Statuslogik, Filter, Formatierung
│   └── data/                Quellenregister, kuratierte Pflanzen, Pipeline
├── docs/                    Kanonische Projekt- und Produktdokumentation
├── data/                    Lokale SQLite-Datenbank (nicht versioniert)
├── scripts/                 Orchestrierung, Smoke-Tests, Screenshots
└── .github/workflows/       CI und Pages-Deployment
```

**Workspaces** werden über Bun verwaltet (`"workspaces": ["apps/*", "packages/*"]`).
Alle Pakete verwenden `@pflanzen-nah/*` als Namespace.

## 3. Laufzeitarchitektur

### 3.1 Lokale Entwicklung

```mermaid
flowchart LR
  Browser -->|http://localhost:5173| Vite[Vite Dev Server<br/>React + TanStack Query]
  Vite -->|/api Proxy| API[Hono API<br/>Bun :3001]
  API --> DB[(SQLite<br/>Drizzle ORM)]
  Pipeline[Ingest / Enrich / Seed] --> DB
  Pipeline --> Snapshots[JSON-Snapshots]
  Pipeline --> Assets[Bilder + Credits]
```

- Vite proxyt `/api` auf die Hono-API.
- TanStack Query lädt `/api/dataset` und cached es im Client.
- Die API liest über Drizzle aus `data/pflanzen.db`.
- Die Pipeline schreibt Snapshots, Bilder und die Datenbank.

### 3.2 Production / GitHub Pages

```mermaid
flowchart LR
  CI[GitHub Actions] --> Seed[Seed + Export]
  Seed --> JSON[dataset.json]
  Seed --> DB[(SQLite<br/>Build-Artefakt)]
  CI --> Build[Vite Build]
  JSON --> Build
  Build --> Pages[GitHub Pages]
  Docs[Docusaurus Build] --> Pages
  Browser --> Pages
```

- `VITE_DATA_MODE=static` lässt den Datenclient `dataset.json` laden.
- Es gibt keinen Server zur Laufzeit; die Seite ist vollständig statisch.
- Deep-Links werden über eine `404.html`-Kopie von `index.html` aufgelöst.
- Die Doku wird nach `dist/docs/` kopiert.

## 4. Datenfluss der Pipeline

```mermaid
flowchart TD
  A[official-sources.ts] --> B[Ingest]
  B -->|HTTP GET + Timeout| C[Amtliche HTML-Seiten]
  C --> D[Text-Extraktion]
  D --> E[Pflanzennennungen]
  D --> F[Snapshot + SHA-256]
  G[curated plants.ts] --> H[Seed]
  E --> H
  I[Commons API] --> J[Bild + Lizenz]
  K[Wikipedia API] --> L[Kurztext]
  M[GBIF API] --> N[Taxonomie]
  O[Kew POWO] --> P[Verbreitung]
  J --> Q[WebP + Credits]
  H --> R[(SQLite)]
  F --> R
  J --> R
  L --> R
  N --> R
  P --> R
  R --> S[Static Export]
  S --> T[dataset.json]
```

### Schritte

1. **Quellen registrieren** (`packages/data/src/official-sources.ts`)
   Jede Quelle erhält eine stabile ID, Typ, Herausgeber, URL, Parser und Lizenz.
2. **Auslesen** (`packages/data/src/ingest.ts`)
   HTML wird mit Timeout und User-Agent geladen, zu Text normalisiert, gehasht und
   auf Pflanzennennungen geprüft. Ergebnis: `snapshots/sources/<id>.json`.
3. **Anreichern** (`packages/data/src/enrich.ts`)
   Pro Pflanze werden Wikimedia-Commons-Bilder, Wikipedia-Zusammenfassungen und
   GBIF-Taxonomie abgerufen. Bilder werden auf 960 px skaliert, als WebP gespeichert
   und mit Urheber/Lizenz versehen.
4. **Seeden** (`packages/data/src/seed.ts`)
   Kuratierte Pflanzen, Phasen, Ernte, Quellen und Rechtsreferenzen werden idempotent
   in SQLite geschrieben.
5. **Exportieren** (`packages/data/src/export.ts`)
   Die API-Form wird als `apps/web/public/data/dataset.json` geschrieben.

## 5. Datenmodell (Überblick)

```mermaid
erDiagram
  PLANTS ||--o{ PLANT_PHASES : has
  PLANTS ||--|| PLANT_HARVESTS : has
  PLANTS ||--o{ LEGAL_REFERENCES : regulated_by
  PLANTS ||--o{ PLANT_SOURCES : cites
  SOURCES ||--o{ PLANT_SOURCES : supports
  SOURCES ||--o{ LEGAL_REFERENCES : grounds
  INGEST_RUNS ||--o{ SOURCES : reads
```

| Tabelle            | Zweck                                                    |
| ------------------ | -------------------------------------------------------- |
| `plants`           | Stammdaten, Botanik, Anbau, Klima, Bild, Status          |
| `plant_phases`     | Entwicklungsphasen mit Dauer, Temperatur, Licht, Feuchte |
| `plant_harvests`   | Ernte, Trocknung, Lagerung                               |
| `sources`          | Amtliche und ergänzende Quellen inkl. Abrufmetadaten     |
| `plant_sources`    | Feldbezogene Quellenzuordnung                            |
| `legal_references` | Mehrere Rechtsgrundlagen pro Pflanze mit Originalzitat   |
| `ingest_runs`      | Protokoll der Pipeline-Läufe                             |

Details: [Datenmodell](./datenmodell.md).

## 6. Tech-Stack-Entscheidungen

### ADR-01: Bun als Runtime und Toolchain

**Entscheidung:** Bun für Installation, Skripte, SQLite-Treiber und Tests.

**Begründung:** Ein Tool für Runtime, Package Manager und `bun:sqlite`; schnelle
Startzeiten; native TypeScript-Ausführung für Pipeline-Skripte.

**Konsequenz:** Produktionsserver ist an Bun gebunden. GitHub Pages umgeht das durch
den statischen Export. CI nutzt `oven-sh/setup-bun`.

### ADR-02: SQLite + Drizzle statt externer Datenbank

**Entscheidung:** SQLite-Datei, Schema und Migrationen mit Drizzle ORM.

**Begründung:** Kein Infrastrukturaufwand, ideal für einen kuratierten Datensatz,
typsichere Queries, gute Testbarkeit mit `:memory:`.

**Konsequenz:** Keine horizontal skalierbare Schreiblast. Für dieses statische
Nachschlagewerk unkritisch.

### ADR-03: Statischer Export für GitHub Pages

**Entscheidung:** Die Web-App lädt im Production-Build `dataset.json`; die API ist
ein lokales/optionales Betriebsangebot.

**Begründung:** GitHub Pages hostet nur statische Dateien. Ein separater API-Host
wäre zusätzliche Komplexität und Kosten.

**Konsequenz:** Filterung und Suche laufen clientseitig. Bei einem deutlich größeren
Datensatz wäre ein externer API-Host oder eine Suche im Build nötig.

### ADR-04: TanStack Query als einzige Datenzugriffsschicht

**Entscheidung:** Sowohl API- als auch Static-Modus implementieren denselben
`fetchDataset`-Vertrag und werden über TanStack Query gecacht.

**Begründung:** Einheitliche Lade-, Fehler- und Retry-Zustände; späterer Wechsel
zwischen Modi ohne UI-Änderungen.

### ADR-05: Docusaurus als eigenes Workspace

**Entscheidung:** Doku als Docusaurus-App, die die kanonischen Markdown-Dateien aus
`docs/` einbindet.

**Begründung:** Keine Duplikate zwischen Projektplanung und veröffentlichter Doku.
Docusaurus liefert Suche, Sidebar, Versionierung und Dark Mode.

### ADR-06: Tests auf drei Ebenen

- **bun:test** für Shared-Logik und API/DB (native `bun:sqlite`).
- **Vitest + Testing Library** für React-Komponenten (jsdom).
- **Playwright** für E2E gegen den statischen Production-Build.

## 7. API-Design

Basis: `/api`.

| Methode | Pfad                         | Antwort                                     |
| ------- | ---------------------------- | ------------------------------------------- |
| GET     | `/health`                    | `{ status, version, timestamp }`            |
| GET     | `/meta`                      | Kennzahlen und Datenstand                   |
| GET     | `/plants?q=&status=&family=` | Liste (optional gefiltert)                  |
| GET     | `/plants/:slug`              | Pflanze inkl. Phasen, Ernte, Quellen, Recht |
| GET     | `/sources`                   | Quellenregister                             |
| GET     | `/dataset`                   | Vollständiger Export                        |

Fehlerformat:

```json
{ "error": { "code": "PLANT_NOT_FOUND", "message": "Pflanze nicht gefunden." } }
```

## 8. Frontend-Architektur

- **Routing:** React Router mit `basename={import.meta.env.BASE_URL}`.
- **Daten:** `useDataset()` → TanStack Query → API oder statisches JSON.
- **Filter:** reine Funktionen in `@pflanzen-nah/shared`, unit-getestet.
- **Komponenten:**
  - `SiteHeader`, `SiteFooter`, `SkipLink`
  - `PlantCard`, `StatusBadge`, `ProvenanceBadge`
  - `FilterBar`, `ActiveFilters`, `SearchField`
  - `PhaseTimeline`, `CultivationGrid`, `HarvestPanel`
  - `LegalBox`, `SourceTable`, `ImageCredit`
- **Styling:** eigenes CSS-Designsystem mit Tokens; keine Utility-Framework-Abhängigkeit.
- **Zustand:** URL-Suchparameter für Filter, lokaler State nur für UI-Details.

## 9. Sicherheit und Missbrauchsschutz

- Keine Dosierungs-, Extraktions-, Synthese- oder Ertragsoptimierungsanleitungen.
- Keine Formulare, keine Nutzerkonten, keine personenbezogenen Daten.
- Externe Links mit `rel="noopener noreferrer"`.
- Strikte Content-Security-Policy im Production-Build, soweit mit GitHub Pages
  vereinbar (Meta-Tag).
- Quelltexte werden als Daten behandelt, nicht als ausführbarer Inhalt gerendert.
- Bilder werden lokal ausgeliefert; keine Third-Party-Tracker.
- Eingaben werden nur clientseitig gefiltert und nie in SQL interpoliert.

## 10. Performance

- Statischer Datensatz einmalig geladen (~200–400 KB), danach im Query-Cache.
- Bilder als WebP, 960 px, `loading="lazy"`, feste Seitenverhältnisse.
- Selbst gehostete variable Fonts, `font-display: swap`.
- Kein Client-State-Management-Framework, keine schweren UI-Libs.
- Vite-Code-Splitting pro Route.

## 11. Testing-Strategie

| Ebene       | Werkzeug                 | Fokus                                                        |
| ----------- | ------------------------ | ------------------------------------------------------------ |
| Unit        | bun:test                 | Statuslogik, Filter, Formatierung, Datenvalidierung          |
| Integration | bun:test + Hono          | API-Routen gegen `:memory:`-SQLite                           |
| Komponente  | Vitest + Testing Library | FilterBar, StatusBadge, EmptyState                           |
| E2E         | Playwright               | Startseite, Explorer, Suche, Filter, Detail, Quellen, Mobile |
| Statisch    | Build-Smoke-Test         | Export enthält alle Pflanzen und Quellen                     |

## 12. Deployment

- **CI:** Installation, Migration, Seed, Export, Typecheck, Lint, Tests, Build.
- **Pages:** Bei Push auf `main` werden Web-App und Doku gebaut, zusammengeführt und
  über `actions/deploy-pages` veröffentlicht.
- **Base-Path:** `VITE_BASE_PATH` (App) und `DOCUSAURUS_BASE_URL` (Doku) sind
  konfigurierbar; lokal `/`.
- **Refresh:** Manueller Workflow `data-refresh` kann Snapshots erneuern und einen
  Pull Request öffnen (optional, deaktiviert per Default).

## 13. Risiken und Gegenmaßnahmen

| Risiko                       | Auswirkung              | Gegenmaßnahme                                                          |
| ---------------------------- | ----------------------- | ---------------------------------------------------------------------- |
| Gesetzesänderung             | Veraltete Statusangaben | Abrufdatum, Quellenlink, klare Disclaimer, manueller Refresh           |
| Quellseite ändert HTML       | Parser schlägt fehl     | Robuste Text-Extraktion, Status „partial/error“, Build blockiert nicht |
| Bildlizenz unklar            | Rechtliches Risiko      | Nur Commons-Metadaten mit Lizenz; Credit sichtbar                      |
| Falsche botanische Angabe    | Vertrauensverlust       | Kuratierung, Quellen pro Feld, bekannte Lücken markieren               |
| Scope-Ausweitung             | Unübersichtlichkeit     | Harte Aufnahmekriterien und dokumentierte Ausschlüsse                  |
| Statischer Datensatz zu groß | Langsame Ladezeit       | 35 Pflanzen, ein JSON, WebP, Code-Splitting                            |
