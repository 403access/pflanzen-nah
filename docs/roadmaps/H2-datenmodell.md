---

sidebar_position: 2
title: H2 – Datenmodell und Datenbank
---

# H2 – Datenmodell und Datenbank

**Übergeordnete Phase:** [High-Level-Roadmap](../03-roadmap-high-level.md)  
**Ziel:** Das fachliche Modell ist vollständig, typsicher und migrierbar.

## Aufgaben

| ID   | Aufgabe                    | Ergebnis                               | Commit                                                                  |
| ---- | -------------------------- | -------------------------------------- | ----------------------------------------------------------------------- |
| H2.1 | Drizzle-Schema entwerfen   | Tabellen, Enums, JSON-Felder, Indizes  | `feat(db): add drizzle schema for plants, sources and legal references` |
| H2.2 | Migration erzeugen         | SQL-Migration und Journal              | `feat(db): generate initial sqlite migration`                           |
| H2.3 | DB-Client bereitstellen    | Datei- und `:memory:`-Client           | `feat(db): add database client and migrator`                            |
| H2.4 | Seed-Gerüst implementieren | Idempotentes Upsert                    | `feat(db): add idempotent seed foundation`                              |
| H2.5 | Shared Types und Mapper    | API-/Export-Typen, Domain-Mapper       | `feat(shared): add domain types and status logic`                       |
| H2.6 | Schema-Tests               | Tabellen, Constraints, Seed-Idempotenz | `test(db): cover schema constraints and seed idempotency`               |

## Tabellen

1. `plants` – Stammdaten, Botanik, Klima, Anbau, Bild, Status
2. `plant_phases` – Entwicklungsphasen
3. `plant_harvests` – Ernte und Lagerung
4. `sources` – Quellen mit Abrufmetadaten
5. `plant_sources` – n:m mit Feldzuordnung
6. `legal_references` – n:m Rechtsgrundlagen mit Originalzitat
7. `ingest_runs` – Pipeline-Protokoll

## Designentscheidungen

- Primärschlüssel: `integer primary key autoincrement` für interne IDs, `slug` unique
  für stabile URLs.
- Zeitstempel als ISO-Text (`text`), um Export und SQLite konsistent zu halten.
- Listen und strukturierte Objekte als JSON-Text mit Drizzle `{ mode: 'json' }`.
- `plant_sources.fields` ist ein JSON-Array von Feldpfaden, z. B. `["image","nativeRange"]`.
- Rechtsreferenzen sind separat, weil eine Pflanze mehrere Grundlagen haben kann
  (z. B. _Catha edulis_: Cathinon Anlage I, Cathin Anlage III).
- Löschkaskaden für abhängige Datensätze.

## Akzeptanzkriterien

- [ ] `bun run db:generate` erzeugt eine nachvollziehbare Migration.
- [ ] `bun run db:migrate` legt alle Tabellen und Indizes an.
- [ ] `bun run db:seed` ist idempotent.
- [ ] Ein zweiter Seed-Lauf erzeugt keine Duplikate.
- [ ] API- und Exporttypen sind aus Shared Types abgeleitet.
- [ ] `:memory:`-Datenbank funktioniert in Tests.

## Risiken

| Risiko                       | Gegenmaßnahme                                |
| ---------------------------- | -------------------------------------------- |
| JSON-Felder ohne Validierung | Zod-Validierung im Seed/Export               |
| Migrationsdrift              | Migrationen versionieren, nie manuell ändern |
| SQLite-Typen weichen ab      | Mapper und Tests für Zahlen/Nullwerte        |

## Exit-Kriterium

Die komplette kuratierte Datenmenge kann ohne manuelle SQL-Schritte in eine frische
Datenbank geschrieben und wieder ausgelesen werden.
