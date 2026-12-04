---

sidebar_position: 4
title: High-Level-Roadmap
---

# High-Level-Roadmap

Die Roadmap ist in acht Phasen gegliedert. Jede Phase hat ein überprüfbares
Exit-Kriterium und eigene Detail-Roadmaps unter [Roadmaps](/category/roadmaps/).

```mermaid
gantt
  title PflanzenNah – Umsetzung
  dateFormat  YYYY-MM-DD
  axisFormat  %d.%m.
  section Fundament
  H0 Planung & Scope           :done, h0, 2026-12-04, 1d
  H1 Repository & Tooling      :done, h1, after h0, 1d
  section Daten
  H2 Datenmodell & DB          :h2, after h1, 1d
  H3 Quellen & Anreicherung    :h3, after h2, 2d
  section Anwendung
  H4 API                       :h4, after h3, 1d
  H5 Web-App                   :h5, after h4, 3d
  section Auslieferung
  H6 Doku & Deployment         :h6, after h5, 1d
  H7 Tests & Qualität          :h7, after h6, 1d
  H8 Launch & Übergabe         :h8, after h7, 1d
```

## Phasenübersicht

| Phase  | Ziel                            | Wichtigste Artefakte                           | Exit-Kriterium                                                  |
| ------ | ------------------------------- | ---------------------------------------------- | --------------------------------------------------------------- |
| **H0** | Problem, Scope und Definitionen | Projektbeschreibung, Feature-Liste             | Scope und Ausschlüsse sind dokumentiert                         |
| **H1** | Reproduzierbares Repository     | Git, Workspaces, Tooling, Lizenzen             | `bun install` und leerer Build funktionieren                    |
| **H2** | Datenmodell und Migrationen     | Drizzle-Schema, Migration, DB-Client           | Tabellen entstehen aus Migration; Seed idempotent               |
| **H3** | Quellen auslesen und anreichern | Quellenregister, Snapshots, Bilder, Credits    | Alle 9 amtlichen Quellen haben Status; 35 Pflanzen angereichert |
| **H4** | API                             | Hono-App, Endpunkte, Tests                     | Alle Endpunkte liefern typisierte Daten; 404 korrekt            |
| **H5** | Web-App                         | Marketing, Explorer, Detail, Quellen, Methodik | Kernflows funktionieren lokal und statisch                      |
| **H6** | Doku und Hosting                | Docusaurus, GitHub Actions, Pages              | App und Doku sind öffentlich erreichbar                         |
| **H7** | Tests und Qualität              | Unit-, API-, Komponenten-, E2E-Tests           | `bun run check` ist grün; ≥ 8 E2E-Szenarien                     |
| **H8** | Launch und Übergabe             | README, Screenshots, Changelog, finale Prüfung | Alle Erfolgskriterien erfüllt                                   |

## H0 – Planung und Scope

**Ziel:** Eindeutig festlegen, was „verschreibungspflichtige Pflanze“ bedeutet und was
die Anwendung leistet.

**Deliverables**

- Projektbeschreibung
- Feature-Beschreibung mit Akzeptanzkriterien
- Technische Architektur
- High-Level- und Detail-Roadmaps

**Abhängigkeiten:** keine.

**Risiken:** Unklarer Pflanzenbegriff, Vermischung von Verschreibungs- und
Betäubungsmittelrecht.

**Gegenmaßnahme:** Vier Statusgruppen, dokumentierte Aufnahmekriterien, separate
Gruppe für kontrollierte Pflanzen.

**Exit:** Ein Außenstehender kann nach Lesen der Dokumente erklären, warum eine Pflanze
aufgenommen oder ausgeschlossen ist.

## H1 – Repository und Tooling

**Ziel:** Ein frischer Checkout ist in wenigen Befehlen lauffähig.

**Deliverables**

- Bun-Workspaces, TypeScript-Basiskonfiguration
- Biome, EditorConfig, Git-Attribute
- Root-Skripte und `.env.example`
- Lizenz- und Beitragsdateien

**Abhängigkeiten:** H0.

**Exit:** `bun install`, `bun run typecheck` und `bun run lint` funktionieren.

## H2 – Datenmodell und Datenbank

**Ziel:** Das gesamte fachliche Modell ist typsicher abbildbar.

**Deliverables**

- Drizzle-Schema für 7 Tabellen
- Migration und Migrationsjournal
- DB-Client für Datei und `:memory:`
- Seed-Grundgerüst
- Shared Types

**Abhängigkeiten:** H1.

**Exit:** `bun run db:migrate` und `bun run db:seed` laufen in einem frischen Checkout.

## H3 – Quellen, Daten und Anreicherung

**Ziel:** Die amtlichen Quellen werden tatsächlich gelesen und jede Pflanze erhält
belastbare Zusatzquellen.

**Deliverables**

- Quellenregister mit 9 amtlichen Quellen
- Ingest-Skript mit Snapshots, Hash und Extraktion
- Kuratierte 35 Pflanzenprofile
- Commons-/Wikipedia-/GBIF-Anreicherung
- 35 lokale WebP-Bilder mit Credits
- Statischer Export

**Abhängigkeiten:** H2.

**Exit:** Jede Pflanze hat mindestens eine amtliche Rechtsreferenz, ein Bild, vier
Phasen und eine Quellenmatrix.

## H4 – API

**Ziel:** Die Daten sind lokal und für Tests über eine stabile HTTP-Schnittstelle
verfügbar.

**Deliverables**

- Hono-App mit 6 Endpunkten
- Fehler- und Cache-Header
- API-Tests mit temporärer SQLite-DB
- OpenAPI-/Markdown-Dokumentation

**Abhängigkeiten:** H2, H3.

**Exit:** `bun run dev:api` liefert alle Endpunkte; Tests decken 200/404 ab.

## H5 – Web-App

**Ziel:** Eine schnelle, barrierearme und gestalterisch eigenständige Anwendung.

**Deliverables**

- Designsystem und Layout
- Marketing-Startseite
- Explorer mit Suche und Filtern
- Detailseiten mit Timeline und Quellenmatrix
- Quellenregister und Methodik
- 404-Seite
- Responsive und Dark-Mode-fähig (optional)

**Abhängigkeiten:** H4 (API) und H3 (Export).

**Exit:** Alle Kernflows funktionieren im statischen Build; Tastaturbedienung und
Alt-Texte sind vorhanden.

## H6 – Dokumentation und Deployment

**Ziel:** Projektwissen und Anwendung sind öffentlich erreichbar.

**Deliverables**

- Docusaurus-Konfiguration und Sidebar
- Kanonische Docs in `docs/`
- GitHub-Actions-CI
- Pages-Deploy inkl. SPA-Fallback
- README mit Screenshot

**Abhängigkeiten:** H5.

**Exit:** Push auf `main` veröffentlicht App und Doku; Deep-Links funktionieren.

## H7 – Tests und Qualität

**Ziel:** Änderungen sind abgesichert und Regressionen werden früh erkannt.

**Deliverables**

- Unit-Tests für Shared-Logik
- API-Integrationstests
- Komponenten-Tests
- 8+ Playwright-Szenarien
- Accessibility-Smoke-Test
- CI-Gate

**Abhängigkeiten:** H4, H5.

**Exit:** `bun run check` ist grün; CI blockiert fehlerhafte Pull Requests.

## H8 – Launch und Übergabe

**Ziel:** Das Projekt ist benutzbar, dokumentiert und wartbar.

**Deliverables**

- Screenshot und Social Preview
- Changelog und Version
- Beitrags- und Sicherheitshinweise
- Finale Deployment-Prüfung
- Bekannte Einschränkungen

**Abhängigkeiten:** H6, H7.

**Exit:** Alle Erfolgskriterien aus der Projektbeschreibung sind erfüllt oder bewusst
als Einschränkung dokumentiert.

## Commit-Strategie

Für jede Aufgabe bzw. sinnvolle Teilaufgabe wird ein eigener Commit erstellt.
Format: `typ(scope): beschreibung`.

| Typ     | Verwendung                              |
| ------- | --------------------------------------- |
| `chore` | Tooling, Konfiguration, Repository      |
| `docs`  | Planung, Doku, README                   |
| `feat`  | Neues Feature                           |
| `data`  | Quellen, Kuratierung, Snapshots, Bilder |
| `test`  | Tests                                   |
| `fix`   | Fehlerbehebung                          |
| `ci`    | Workflows                               |
| `style` | reine Gestaltung                        |

Geplante Commit-Reihenfolge:

1. `chore: initialize repository with project conventions`
2. `docs: add project description and scope definition`
3. `docs: define product features and acceptance criteria`
4. `docs: document technical architecture and ADRs`
5. `docs: add high-level roadmap`
6. `docs: add detailed roadmaps for H1–H3`
7. `docs: add detailed roadmaps for H4–H7`
8. `chore: configure bun workspaces and tooling`
9. `feat(db): add drizzle schema for plants, sources and legal references`
10. `feat(db): add migrations, database client and idempotent seed`
11. `feat(shared): add domain types, status logic and filters`
12. `data: add official source registry`
13. `data: implement source ingestion with snapshots and hashes`
14. `data: add curated profiles for 35 regulated plants`
15. `data: enrich plants with images and botanical references`
16. `data: export static dataset for github pages`
17. `feat(api): expose plants, sources and dataset endpoints`
18. `feat(web): add design system and application shell`
19. `feat(web): build marketing landing page`
20. `feat(web): build searchable plant explorer`
21. `feat(web): build plant detail pages with provenance`
22. `feat(web): add sources and methodology pages`
23. `feat(docs): configure docusaurus documentation site`
24. `ci: add test pipeline and github pages deployment`
25. `test: add unit and api integration tests`
26. `test: add playwright e2e coverage`
27. `docs: add readme, contributing and final project notes`
