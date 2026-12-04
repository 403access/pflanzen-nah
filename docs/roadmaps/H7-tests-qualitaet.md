---

sidebar_position: 7
title: H7 – Tests und Qualität
---

# H7 – Tests und Qualität

**Übergeordnete Phase:** [High-Level-Roadmap](../03-roadmap-high-level.md)  
**Ziel:** Kernlogik, Daten, API und Nutzerflüsse sind automatisiert abgesichert.

## Aufgaben

| ID   | Aufgabe           | Ergebnis                           | Commit                                                  |
| ---- | ----------------- | ---------------------------------- | ------------------------------------------------------- |
| H7.1 | Shared-Unit-Tests | Status, Filter, Formatierung       | `test(shared): cover status mapping and filters`        |
| H7.2 | Datenvalidierung  | Zod, Vollständigkeit, Quellen      | `test(data): validate curated dataset`                  |
| H7.3 | DB-Tests          | Migration, Constraints, Idempotenz | `test(db): cover schema and seed behavior`              |
| H7.4 | API-Tests         | Endpunkte, Filter, 404             | `test(api): add integration tests for all endpoints`    |
| H7.5 | Komponenten-Tests | StatusBadge, FilterBar, EmptyState | `test(web): add component tests for core ui`            |
| H7.6 | E2E-Grundgerüst   | Playwright, Static-Server          | `test(e2e): configure playwright against static build`  |
| H7.7 | E2E-Szenarien     | 8+ Flows                           | `test(e2e): cover marketing, explorer and detail flows` |
| H7.8 | A11y-Smoke        | Landmarks, Alt, Fokus              | `test(e2e): add accessibility smoke checks`             |
| H7.9 | CI-Gate           | `bun run check`                    | `ci: enforce quality gate`                              |

## Testpyramide

```text
        ▲  Playwright (8–12 Szenarien, Production-Build)
       ╱ ╲
      ╱   ╲  Vitest + Testing Library (Komponenten)
     ╱─────╲
    ╱       ╲ bun:test (Shared, DB, API)
   ╱─────────╲
  ╱───────────╲ statische Validierung (Build-Smoke)
```

## E2E-Szenarien

1. **Startseite:** Hero, Kennzahlen, CTA, Footer-Disclaimer.
2. **Navigation:** Startseite → Explorer → Detail → Zurück.
3. **Suche:** „Eisenhut“ findet _Aconitum napellus_.
4. **Statusfilter:** „Kontrolliert“ zeigt nur kontrollierte Pflanzen.
5. **Kombifilter:** Familie + Indoor/Outdoor + Suche.
6. **Leerzustand:** unsinnige Suche, Filter-Reset.
7. **Detail:** Rechtstext, mindestens 4 Phasen, Quellen, Bildcredits.
8. **Quellen:** amtliche Quellen mit Abrufstatus und Hash.
9. **Methodik:** Scope und Disclaimer sichtbar.
10. **Deep-Link:** direkter Aufruf einer Detail-URL.
11. **Mobile:** 390 px, Navigation und Karten ohne Overflow.
12. **A11y:** Sprunglink, Fokus, Alt-Texte, ein H1 pro Seite.

## Qualitätsregeln

- Neue Datenfelder benötigen Typ, Seed, Export, UI und Test.
- Neue Quellen benötigen Registereintrag und Feldzuordnung.
- Rechtstexte werden nie automatisch zusammengefasst, ohne Originalzitat.
- Tests dürfen nicht von externem Netzwerk abhängen.
- E2E läuft gegen den statischen Build, nicht gegen den Dev-Server.
- Flaky Tests werden behoben, nicht ignoriert.

## Akzeptanzkriterien

- [ ] `bun run test` führt alle Testebenen aus.
- [ ] `bun run check` ist grün.
- [ ] E2E läuft reproduzierbar in CI.
- [ ] Jede Kernroute hat mindestens einen E2E-Test.
- [ ] Jede amtliche Quelle ist im Datenvalidierungstest abgedeckt.
- [ ] Kein Test benötigt Secrets.

## Risiken

| Risiko                                  | Gegenmaßnahme                            |
| --------------------------------------- | ---------------------------------------- |
| Langsame Playwright-Browserinstallation | Cache in CI, nur Chromium                |
| Netzwerkabhängige Tests                 | Statischer Build + lokale Daten          |
| Selektoren brechen bei Designänderungen | Rollen-/Label-basierte Selektoren        |
| Testdaten driften                       | Seed aus derselben Quelle wie Produktion |

## Exit-Kriterium

Jede Änderung an Daten, API oder UI wird durch mindestens einen automatisierten Test
abgedeckt; die CI verhindert Regressionen.
