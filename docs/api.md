---

sidebar_position: 12
title: API
---

# API

Basis-URL lokal: `http://localhost:3001/api`

## Endpunkte

### `GET /health`

```json
{
  "status": "ok",
  "version": "0.1.0",
  "timestamp": "2026-12-04T08:14:11.990Z"
}
```

### `GET /meta`

Liefert Kennzahlen und Datenstand:

```json
{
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
}
```

### `GET /plants`

Optionale Query-Parameter:

| Parameter       | Werte                                              | Bedeutung                             |
| --------------- | -------------------------------------------------- | ------------------------------------- |
| `q`             | Text                                               | Suche über Namen, Familie, Wirkstoffe |
| `status`        | `all`, `prescription`, `controlled` oder Status-ID | Statusfilter                          |
| `family`        | Text                                               | exakte Familie                        |
| `lifeForm`      | Text                                               | exakte Lebensform                     |
| `indoorOutdoor` | `indoor`, `outdoor`, `both`                        | Standort                              |
| `climateZone`   | Text                                               | exakte Klimazone                      |

Beispiel:

```bash
curl "http://localhost:3001/api/plants?q=eisenhut"
```

Antwort:

```json
{
  "plants": [],
  "count": 1,
  "total": 35
}
```

### `GET /plants/:slug`

Liefert eine Pflanze inklusive Phasen, Ernte, Quellen und Rechtsreferenzen.

```bash
curl "http://localhost:3001/api/plants/atropa-belladonna"
```

Unbekannter Slug:

```json
{
  "error": {
    "code": "PLANT_NOT_FOUND",
    "message": "Pflanze nicht gefunden."
  }
}
```

### `GET /sources`

```json
{
  "sources": [],
  "count": 148
}
```

### `GET /dataset`

Vollständiger Datensatz, identisch zum statischen Export.

## Fehlerformat

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Endpunkt nicht gefunden."
  }
}
```

## Cache

Listen und Detailseiten senden `Cache-Control: public, max-age=300`. Der
statische Export wird über GitHub Pages mit den üblichen CDN-Headern ausgeliefert.

## CORS

CORS ist für die lokale Entwicklung auf `http://localhost:5173` beschränkt und
über `CORS_ORIGIN` konfigurierbar. Im statischen Betrieb gibt es keine API.

## Stabilität

Die Feldnamen folgen den Shared Types in `packages/shared/src/schemas.ts`. Neue
Felder werden ergänzt, bestehende nicht ohne Migration umbenannt.
