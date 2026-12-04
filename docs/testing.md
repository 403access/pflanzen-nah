---

sidebar_position: 10
title: Testing
---

# Testing

## Strategie

PflanzenNah testet auf vier Ebenen:

| Ebene       | Werkzeug                 | Fokus                                               |
| ----------- | ------------------------ | --------------------------------------------------- |
| Unit        | `bun:test`               | Statuslogik, Filter, Formatierung, Datenvalidierung |
| Integration | `bun:test` + Hono        | API-Routen gegen `:memory:`-SQLite                  |
| Komponente  | Vitest + Testing Library | zentrale UI-Zustände                                |
| E2E         | Playwright               | echte Nutzerflüsse gegen den statischen Build       |

## Befehle

```bash
bun run test:shared
bun run test:data
bun run test:db
bun run test:api
bun run test:web
bun run test:e2e
bun run test            # alle Ebenen
bun run check           # Lint + Typecheck + Tests
```

## E2E-Szenarien

1. Startseite: Hero, Kennzahlen, CTA, Footer-Disclaimer
2. Navigation: Startseite → Explorer → Detail → zurück
3. Suche: „Eisenhut“ findet _Aconitum napellus_
4. Statusfilter: „Kontrolliert“ zeigt nur kontrollierte Pflanzen
5. Kombifilter: Familie + Standort + Suche
6. Leerzustand und Filter-Reset
7. Detail: Rechtstext, mindestens vier Phasen, Quellen, Bildcredit
8. Quellen: amtliche Quellen mit Status und Hash
9. Methodik: Scope und Disclaimer
10. Deep-Link: direkter Aufruf einer Detail-URL
11. Mobil: 390 px, Navigation und Karten ohne Overflow
12. Barrierefreiheit: Sprunglink, Fokus, Alt-Texte, ein H1 pro Seite

## Playwright-Konfiguration

- Browser: Chromium (lokal auch `channel: "chrome"`)
- Web-Server: statischer Build auf Port 4173
- Retries: 1 in CI, 0 lokal
- Trace/Screenshot bei Fehlschlag
- Reporter: `list` lokal, `github` in CI

## Testdaten

E2E nutzt denselben statischen Export wie die Produktion. Es gibt keine separaten
Fixtures, die driften können. Die Datenbank wird vor dem Build aus dem
versionierten Seed erzeugt.

## Neue Tests

- Neue Filterlogik → Unit-Test in `packages/shared/src/*.test.ts`
- Neuer API-Endpunkt → Integrationstest in `apps/api/src/app.test.ts`
- Neue Kernkomponente → Komponententest in `apps/web/src/**/*.test.tsx`
- Neuer Nutzerfluss → E2E-Szenario in `apps/web/e2e/`

## Qualitätsregeln

- Tests dürfen nicht vom externen Netzwerk abhängen.
- E2E läuft gegen den Production-Build, nicht gegen den Dev-Server.
- Selektoren bevorzugen Rollen, Labels und sichtbaren Text.
- Flaky Tests werden behoben, nicht ignoriert.
- Jede amtliche Quelle muss im Datenvalidierungstest abgedeckt sein.
