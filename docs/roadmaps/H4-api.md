---

sidebar_position: 4
title: H4 – API
---

# H4 – API

**Übergeordnete Phase:** [High-Level-Roadmap](../03-roadmap-high-level.md)  
**Ziel:** Eine stabile, testbare HTTP-Schnittstelle für Entwicklung und externe Nutzung.

## Aufgaben

| ID   | Aufgabe                     | Ergebnis                                       | Commit                                                    |
| ---- | --------------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| H4.1 | Hono-App anlegen            | App-Factory, Middleware, CORS                  | `feat(api): scaffold hono application`                    |
| H4.2 | Datenzugriff implementieren | Drizzle-Queries und Mapper                     | `feat(api): add plant and source queries`                 |
| H4.3 | Endpunkte                   | Health, Meta, Plants, Detail, Sources, Dataset | `feat(api): expose plants, sources and dataset endpoints` |
| H4.4 | Fehlerbehandlung            | Einheitliches Fehlerformat, 404                | `feat(api): add consistent error handling`                |
| H4.5 | Tests                       | 200/404/Filter-Tests mit `:memory:`            | `test(api): add integration tests for all endpoints`      |

## Endpunkte

```text
GET /api/health
GET /api/meta
GET /api/plants?q=&status=&family=
GET /api/plants/:slug
GET /api/sources
GET /api/dataset
```

## Design

- **Reine App-Factory** (`createApp(deps)`) ermöglicht Tests ohne Netzwerk.
- **Dependency Injection** für DB-Client und Datenstand.
- **Mapper** übersetzen DB-Zeilen in Shared Types; die API liefert keine Rohzeilen.
- **CORS** nur für lokale Entwicklung (`localhost:5173`), in Production nicht nötig.
- **Cache-Control:** `public, max-age=300` für Listen, `no-store` für Health.
- **Filter** werden in Shared Functions validiert, nicht ad hoc in Routen.

## Fehlerformat

```json
{
  "error": {
    "code": "PLANT_NOT_FOUND",
    "message": "Pflanze nicht gefunden.",
    "requestId": "..."
  }
}
```

## Akzeptanzkriterien

- [ ] `GET /api/health` liefert `status: "ok"`.
- [ ] `GET /api/plants` liefert standardmäßig alle Pflanzen.
- [ ] `?status=prescription` filtert korrekt.
- [ ] `?q=eisenhut` findet _Aconitum napellus_.
- [ ] `GET /api/plants/atropa-belladonna` enthält Phasen, Ernte, Quellen und Recht.
- [ ] Unbekannter Slug liefert 404 mit `PLANT_NOT_FOUND`.
- [ ] `GET /api/dataset` ist identisch zum statischen Export.
- [ ] Tests laufen ohne externe Datenbank.

## Risiken

| Risiko                              | Gegenmaßnahme                       |
| ----------------------------------- | ----------------------------------- |
| API und Export driften auseinander  | Beide nutzen denselben Mapper       |
| N+1-Abfragen                        | Explizite Joins bzw. Batch-Abfragen |
| SQLite-Sperren bei parallelen Tests | `:memory:` pro Testsuite            |

## Exit-Kriterium

Die Web-App kann vollständig über die API betrieben werden; alle Endpunkte sind
getestet und dokumentiert.
