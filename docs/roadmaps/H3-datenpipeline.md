---

sidebar_position: 3
title: H3 – Quellen und Datenanreicherung
---

# H3 – Quellen und Datenanreicherung

**Übergeordnete Phase:** [High-Level-Roadmap](../03-roadmap-high-level.md)  
**Ziel:** Amtliche Quellen werden tatsächlich gelesen; jede Pflanze erhält belegte
Zusatzinformationen.

## Aufgaben

| ID   | Aufgabe                    | Ergebnis                                            | Commit                                                  |
| ---- | -------------------------- | --------------------------------------------------- | ------------------------------------------------------- |
| H3.1 | Quellenregister anlegen    | 9 amtliche Quellen mit Metadaten                    | `data: add official source registry`                    |
| H3.2 | Ingest implementieren      | Fetch, Timeout, Hash, Text, Mention-Erkennung       | `data: implement source ingestion with snapshots`       |
| H3.3 | Quellen-Snapshots erzeugen | `snapshots/sources/*.json`                          | `data: capture official source snapshots`               |
| H3.4 | Pflanzen kuratieren        | 35 Profile mit Botanik, Anbau, Phasen, Ernte, Recht | `data: add curated profiles for 35 regulated plants`    |
| H3.5 | Bilder anreichern          | Commons-Suche, WebP, Credits                        | `data: enrich plants with wikimedia images and credits` |
| H3.6 | Referenzdaten anreichern   | Wikipedia, GBIF, POWO                               | `data: add botanical reference enrichment`              |
| H3.7 | Statischen Export bauen    | `dataset.json` + Meta                               | `data: export static dataset for github pages`          |
| H3.8 | Datenvalidierung           | Zod, Vollständigkeitsprüfung                        | `test(data): validate plant dataset completeness`       |

## Amtliche Quellen

| ID                | Quelle                  | Typ     | Zweck                                    |
| ----------------- | ----------------------- | ------- | ---------------------------------------- |
| `amvv-anlage-1`   | AMVV Anlage 1           | Gesetz  | Verschreibungspflichtige Stoffe/Pflanzen |
| `btmg-anlage-1`   | BtMG Anlage I           | Gesetz  | Nicht verkehrsfähige Betäubungsmittel    |
| `btmg-anlage-2`   | BtMG Anlage II          | Gesetz  | Verkehrsfähige, nicht verschreibbare BtM |
| `btmg-anlage-3`   | BtMG Anlage III         | Gesetz  | Verkehrsfähige, verschreibbare BtM       |
| `btmg-paragraf-1` | BtMG § 1                | Gesetz  | Betäubungsmittelbegriff                  |
| `btmg-paragraf-2` | BtMG § 2                | Gesetz  | Pflanzen als Stoff                       |
| `medcang`         | MedCanG                 | Gesetz  | Medizinisches Cannabis                   |
| `cang`            | CanG                    | Gesetz  | Nichtmedizinisches Cannabis              |
| `bfarm-btm`       | BfArM Bundesopiumstelle | Behörde | Einordnung und Vollzugshinweise          |

## Anreicherungsquellen

| Typ           | Quelle                      | Felder                                          |
| ------------- | --------------------------- | ----------------------------------------------- |
| Bild          | Wikimedia Commons API       | `image`, `imageCredit`, `imageLicense`          |
| Taxonomie     | GBIF Species Match API      | `family`, `genus`, `scientificName`, `taxonKey` |
| Übersicht     | Wikipedia REST API (DE/EN)  | `summary`, `description`, `nativeRange`         |
| Verbreitung   | Kew POWO                    | `nativeRange`, `habitat`                        |
| Botanik/Anbau | Kuratierte Literaturangaben | `cultivation.*`, `phases`, `harvest`            |

## Pipeline-Regeln

1. Netzwerkfehler sind nicht fatal; die Quelle erhält Status `error` und eine
   Fehlermeldung.
2. Jeder erfolgreiche Abruf schreibt SHA-256, Zeichenzahl und Abrufzeitpunkt.
3. Extraktionen sind deterministisch und werden bei unverändertem Hash nicht neu
   geschrieben.
4. Bilder werden nur übernommen, wenn Lizenz und Urheber verfügbar sind.
5. Der Export enthält niemals lokale Pfade oder Secrets.
6. Kuratierte Texte haben Vorrang vor automatisch extrahierten Texten.

## Akzeptanzkriterien

- [ ] Alle 9 amtlichen Quellen haben einen Snapshot oder einen dokumentierten Fehler.
- [ ] Jede Pflanze hat mindestens eine amtliche Rechtsreferenz.
- [ ] Jede Pflanze hat ein lokales Bild mit Lizenz und Urheber.
- [ ] Jede Pflanze hat mindestens 4 Phasen.
- [ ] Jede Pflanze hat mindestens 2 ergänzende Quellen.
- [ ] `bun run data:refresh` ist idempotent.
- [ ] Der Export ist valide und enthält keine `undefined`-Werte.

## Risiken

| Risiko                      | Gegenmaßnahme                                      |
| --------------------------- | -------------------------------------------------- |
| Quellseiten blockieren Bots | User-Agent, Timeout, Snapshots, manueller Fallback |
| Wikipedia-Inhalte veralten  | Abrufdatum und Quellenlink                         |
| Bildrechte                  | Nur Commons, Lizenzpflicht, Credit sichtbar        |
| Botanische Fehler           | Quellen pro Feld, Unsicherheiten kennzeichnen      |
| Scope-Drift                 | Aufnahmekriterien in der Projektbeschreibung       |

## Exit-Kriterium

Ein vollständiger, valider Datensatz mit 35 Pflanzen, 9 amtlichen Quellen, Bildern,
Phasen und Provenienz liegt vor und kann exportiert werden.
