---

sidebar_position: 6
title: Datenmodell
---

# Datenmodell

## Überblick

PflanzenNah trennt Stammdaten, Entwicklungsphasen, Ernte, Quellen und
Rechtsgrundlagen. Die Daten liegen in SQLite und werden über Drizzle ORM
angesprochen. Der statische Export bildet dasselbe Modell als JSON ab.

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

## Tabellen

### `plants`

Stammdaten und alle skalaren Felder einer Pflanze.

| Feldgruppe | Beispiele                                                                                   |
| ---------- | ------------------------------------------------------------------------------------------- |
| Identität  | `slug`, `scientific_name`, `common_name_de`, `common_name_en`                               |
| Taxonomie  | `family`, `genus`, `author`, `synonyms`                                                     |
| Botanik    | `description`, `life_form`, `height`, `native_range`, `habitat`                             |
| Klima      | `light`, `temp_min_c`, `temp_optimal_min_c`, `temp_optimal_max_c`, `temp_max_c`, `humidity` |
| Boden      | `soil`, `soil_ph`, `water`, `nutrients`                                                     |
| Kultur     | `propagation`, `sowing`, `planting`, `care`, `pruning`, `pests`, `diseases`                 |
| Sicherheit | `active_compounds`, `toxicity`, `warnings`, `interesting_facts`                             |
| Bild       | `image_src`, `image_credit`, `image_license`, `image_source_url`                            |
| Recht      | `legal_status`, `legal_notes`                                                               |

`slug` ist eindeutig und stabil; er bestimmt die URL.

### `plant_phases`

Eine Zeile pro Entwicklungsphase, sortiert über `sort_order`.

| Feld          | Bedeutung                          |
| ------------- | ---------------------------------- |
| `key`         | stabiler Schlüssel, z. B. `bluete` |
| `label`       | Anzeigename                        |
| `duration`    | Dauer als Text                     |
| `temperature` | Temperaturbereich                  |
| `humidity`    | Luftfeuchtigkeit                   |
| `light`       | Lichtbedarf                        |
| `notes`       | Besonderheiten                     |

Der Unique-Index auf `(plant_id, key)` verhindert Dubletten.

### `plant_harvests`

Genau eine Erntezeile pro Pflanze mit `parts`, `time`, `method`, `yield`,
`drying` und `storage`.

### `sources`

Quellenregister inklusive Abrufmetadaten.

| Feld           | Bedeutung                                     |
| -------------- | --------------------------------------------- |
| `id`           | stabile ID, z. B. `amvv-anlage-1`             |
| `kind`         | `official`, `image`, `botanical`, `reference` |
| `authority`    | Herausgeber-Typ                               |
| `retrieved_at` | Abrufzeitpunkt                                |
| `http_status`  | HTTP-Status                                   |
| `content_hash` | SHA-256 des normalisierten Inhalts            |
| `char_count`   | Zeichenzahl                                   |
| `status`       | `read`, `cached`, `error`, `pending`          |
| `mentions`     | erkannte Pflanzen-Slugs                       |
| `error`        | Fehlermeldung bei Abrufproblemen              |

### `plant_sources`

n:m-Verknüpfung mit Feldzuordnung.

```json
{
  "plantId": 1,
  "sourceId": "amvv-anlage-1",
  "fields": ["legal.status", "legal.references"],
  "note": "Amtliche Rechtsgrundlage mit Originalzitat"
}
```

Die Felder sind Pfade im Exportobjekt. Dadurch kann die UI anzeigen, welche Quelle
beispielsweise `cultivation.light` oder `image` belegt.

### `legal_references`

Mehrere Rechtsgrundlagen pro Pflanze sind möglich, etwa bei _Catha edulis_
(Cathinon Anlage I, Cathin Anlage III) oder _Erythroxylum coca_ (Pflanze Anlage II,
Cocain Anlage III).

| Feld         | Bedeutung                          |
| ------------ | ---------------------------------- |
| `instrument` | `AMVV`, `BtMG`, `MedCanG`, `KCanG` |
| `provision`  | `Anlage 1`, `Anlage III`, `§ 3`    |
| `excerpt`    | Originalzitat                      |
| `note`       | Einordnung                         |
| `status`     | optionaler Status dieser Referenz  |

### `ingest_runs`

Protokolliert jeden Lauf von `data:ingest` mit Zeitpunkt, Status, Quellenzahl,
Nennungen und Log.

## Exportformat

`apps/web/public/data/dataset.json`:

```json
{
  "meta": {
    "generatedAt": "2026-12-04T...",
    "lastVerifiedAt": "2026-12-04",
    "version": "0.1.0",
    "plantCount": 35,
    "prescriptionCount": 29,
    "controlledCount": 6,
    "officialSourceCount": 9,
    "sourceCount": 148,
    "imageCount": 35,
    "phaseCount": 157
  },
  "plants": [],
  "sources": []
}
```

Zusätzlich werden `plants.json`, `sources.json` und `meta.json` geschrieben.

## Migrationen

```bash
bun run db:generate   # neue Migration aus Schemaänderung
bun run db:migrate    # Migrationen anwenden
bun run db:reset      # lokale DB löschen
```

Migrationen liegen in `packages/db/migrations` und werden versioniert. Das Schema
ist die einzige Quelle der Wahrheit; Migrationen werden nicht manuell verändert.

## Idempotenz

Der Seed löscht für jede Pflanze die abhängigen Zeilen und schreibt sie neu.
Pflanzen werden über den Slug aktualisiert. Nicht mehr kuratierte Pflanzen und
verwaiste Quellen werden entfernt. Ein zweiter Lauf erzeugt keine Duplikate.
