---

sidebar_position: 7
title: Quellen & Methodik
---

# Quellen & Methodik

## Aufnahmekriterien

Eine Pflanze wird aufgenommen, wenn mindestens eines zutrifft:

1. Sie ist in **AMVV Anlage 1** als Pflanze, Pflanzenteil oder Gattung genannt.
2. Sie ist in **BtMG Anlage I, II oder III** als Pflanze bzw. Pflanzenteil genannt.
3. Sie enthält einen in **BtMG Anlage I–III** genannten Stoff und fällt über § 2 BtMG
   (Pflanzen als „Stoff“) in den Regelungsbereich.
4. Sie ist als **medizinisches Cannabis** nach MedCanG verschreibungspflichtig.

Nicht aufgenommen werden Pflanzen, aus denen zwar verschreibungspflichtige
Arzneistoffe isoliert werden, die selbst aber nicht gelistet sind (z. B. _Taxus_ →
Paclitaxel, _Catharanthus_ → Vinca-Alkaloide).

## Amtliche Quellen

| ID                | Quelle                  | Zweck                                             |
| ----------------- | ----------------------- | ------------------------------------------------- |
| `amvv-anlage-1`   | AMVV Anlage 1           | Verschreibungspflichtige Stoffe und Pflanzenteile |
| `btmg-anlage-1`   | BtMG Anlage I           | Nicht verkehrsfähige Betäubungsmittel             |
| `btmg-anlage-2`   | BtMG Anlage II          | Verkehrsfähige, nicht verschreibbare BtM          |
| `btmg-anlage-3`   | BtMG Anlage III         | Verkehrsfähige, verschreibbare BtM                |
| `btmg-paragraf-1` | BtMG § 1                | Betäubungsmittelbegriff                           |
| `btmg-paragraf-2` | BtMG § 2                | Pflanzen als Stoff                                |
| `medcang`         | MedCanG                 | Medizinisches Cannabis                            |
| `kcang`           | KCanG                   | Nichtmedizinisches Cannabis                       |
| `bfarm-btm`       | BfArM Bundesopiumstelle | Behördliche Einordnung                            |

## Ergänzende Quellen

| Typ          | Quelle              | Felder                                         |
| ------------ | ------------------- | ---------------------------------------------- |
| Taxonomie    | GBIF                | `scientificName`, `family`, `genus`, `author`  |
| Botanik      | Wikipedia (DE/EN)   | `botany.description`, `nativeRange`, `habitat` |
| Kultur       | Plants For A Future | `botany.height`, `cultivation.*`               |
| Bild         | Wikimedia Commons   | `image`, Credit, Lizenz                        |
| Rechtsstatus | Amtliche Quellen    | `legal.status`, `legal.references`             |

Kew POWO wird als taxonomische Referenz in der Dokumentation genannt, aber nicht
automatisiert abgerufen, weil die Seite Bots blockiert. Die taxonomische Prüfung
erfolgt über GBIF.

## Pipeline

```bash
bun run data:ingest    # amtliche Quellen abrufen, hashen, Nennungen erkennen
bun run data:seed      # kuratierte Daten + Snapshots in SQLite schreiben
bun run data:enrich    # Wikipedia, GBIF, PFAF, Commons-Bilder
bun run data:seed      # angereicherte Bilder/Credits erneut einlesen
bun run data:export    # dataset.json für die Web-App
bun run data:validate  # Vollständigkeit und Quellen prüfen
```

### Ingest

- HTTP-Abruf mit Timeout und User-Agent
- HTML-zu-Text-Normalisierung
- SHA-256 über den normalisierten Text
- Erkennung von Pflanzennennungen anhand des Quellenregisters
- Snapshot unter `packages/data/snapshots/sources/<id>.json`

Fehler blockieren den Build nicht; die Quelle wird als `error` markiert.

### Enrichment

- Wikipedia-REST-API (DE, Fallback EN)
- GBIF Species Match API inkl. Fallback-Suche
- PFAF-Seite für Kultivierungsdaten
- Wikimedia Commons für Bild und Lizenz
- Bilder werden auf 1200 px skaliert, als WebP gespeichert und mit Credit versehen

### Kuratierung

Die botanischen und kultivierungsbezogenen Texte sind redaktionell erstellt und
mit den ergänzenden Quellen verknüpft. Automatisch extrahierte Texte werden nicht
ungeprüft übernommen. Bei Unsicherheiten werden Felder konservativ formuliert.

## Quellenhierarchie

1. **Amtliche Rechtsquelle** – maßgeblich für den Status.
2. **Taxonomische Referenz** – maßgeblich für Name und Einordnung.
3. **Botanische Fachreferenz** – ergänzend für Kultur und Habitat.
4. **Bildquelle** – nur mit Lizenz und Urheber.

Bei Konflikten gewinnt die amtliche Quelle. Die UI zeigt Originalzitate, damit die
Einordnung nachvollziehbar bleibt.

## Statusklassen

| Klasse                            | Bedeutung                                  |
| --------------------------------- | ------------------------------------------ |
| `prescription_only`               | AMVV Anlage 1                              |
| `conditionally_prescription_only` | nur für bestimmte Anwendungen/Indikationen |
| `narcotic_prescription_only`      | BtMG Anlage III                            |
| `medical_prescription_only`       | MedCanG                                    |
| `controlled_prohibited`           | BtMG Anlage I oder erfasster Stoff         |
| `controlled_tradeable`            | BtMG Anlage II                             |

## Grenzen

- Keine Dosierungs-, Therapie-, Extraktions- oder Syntheseanleitungen.
- Keine Rechtsberatung im Einzelfall.
- Keine Garantie auf Vollständigkeit; Gesetze und wissenschaftliche Erkenntnisse
  können sich ändern.
- Bilder sind Anschauungsmaterial, kein Bestimmungsbeweis.
- Automatisierte Quellen können sich ändern; deshalb werden Abrufdatum und Hash
  gespeichert.

## Aktualisierung

`data:refresh` führt Ingest, Seed, Enrichment und Export in einem Lauf aus. Der
manuelle GitHub-Actions-Workflow `data-refresh` kann später einen Pull Request mit
aktualisierten Snapshots erzeugen.
