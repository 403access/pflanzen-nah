---

sidebar_position: 5
title: H5 – Web-App
---

# H5 – Web-App

**Übergeordnete Phase:** [High-Level-Roadmap](../03-roadmap-high-level.md)  
**Ziel:** Eine eigenständige, schnelle und barrierearme Anwendung für Marketing,
Recherche und Detailstudium.

## Aufgaben

| ID   | Aufgabe                  | Ergebnis                                   | Commit                                                     |
| ---- | ------------------------ | ------------------------------------------ | ---------------------------------------------------------- |
| H5.1 | Designsystem             | Tokens, Typografie, Layout, Komponenten    | `feat(web): add design system and application shell`       |
| H5.2 | Datenclient              | API-/Static-Adapter, TanStack Query        | `feat(web): add tanstack query data layer`                 |
| H5.3 | Marketing-Startseite     | Hero, Kennzahlen, Prozess, Featured Plants | `feat(web): build marketing landing page`                  |
| H5.4 | Explorer                 | Suche, Filter, Sortierung, URL-State       | `feat(web): build searchable plant explorer`               |
| H5.5 | Detailseite              | Steckbrief, Timeline, Ernte, Quellen       | `feat(web): build plant detail pages with provenance`      |
| H5.6 | Quellen und Methodik     | Register, Pipeline-Erklärung, Disclaimer   | `feat(web): add sources and methodology pages`             |
| H5.7 | Fehlerseiten und Politur | 404, Loading, Empty, Error                 | `feat(web): add empty, loading and error states`           |
| H5.8 | Responsive und A11y      | Mobile Navigation, Fokus, Reduced Motion   | `feat(web): improve responsive behavior and accessibility` |

## Routen

| Route             | Inhalt               |
| ----------------- | -------------------- |
| `/`               | Marketing-Startseite |
| `/pflanzen`       | Explorer             |
| `/pflanzen/:slug` | Detailseite          |
| `/quellen`        | Quellenregister      |
| `/methodik`       | Methodik und Recht   |
| `*`               | 404                  |

## Seitenaufbau Detail

1. **Hero:** Bild, Namen, Familie, Status, Kurzfassung, Schnellfakten.
2. **Rechtsstatus:** Badge, amtliche Fundstelle, Originalzitat, Hinweis.
3. **Botanik:** Lebensform, Wuchs, Höhe, Verbreitung, Habitat.
4. **Anbau:** Licht, Temperatur, Feuchte, Boden, pH, Wasser, Nährstoffe, Indoor/Outdoor.
5. **Phasen:** vertikale Timeline mit Dauer, Temperatur, Licht, Feuchte, Notizen.
6. **Ernte:** Pflanzenteile, Zeitpunkt, Methode, Trocknung, Lagerung.
7. **Sicherheit:** Wirkstoffe, Toxizität, Warnhinweise.
8. **Fakten:** kuratierte Besonderheiten.
9. **Quellen:** Tabelle mit Typ, Feldzuordnung, Link, Abrufdatum.
10. **Bildnachweis:** Urheber, Lizenz, Link.

## Designrichtung

- **Farben:** Papierweiß, Tannengrün, Moos, warmes Amber, Ton.
- **Typografie:** Fraunces (Display), Inter (Text), IBM Plex Mono (Labels).
- **Formensprache:** botanische Archivkarten, feine Linien, große Serif-Überschriften,
  abgerundete Bildbögen.
- **Bewegung:** dezent, `prefers-reduced-motion` respektierend.
- **Statusfarben:** nie allein; immer Text + Symbol.

## Zustände

- **Loading:** Skeleton mit stabiler Höhe.
- **Error:** Erklärung, Retry-Button, Link zur Methodik.
- **Empty:** „Keine Pflanze passt zu …“, Filter-Reset.
- **404:** suchende Illustration, Links zu Explorer und Startseite.

## Akzeptanzkriterien

- [ ] Alle Routen funktionieren im statischen Build.
- [ ] Suche und Filter aktualisieren die URL.
- [ ] Die Detailseite ist ohne API direkt aufrufbar.
- [ ] Mobile Navigation ist per Tastatur bedienbar.
- [ ] Bilder haben Alt-Text, feste Maße und Credits.
- [ ] Es gibt keinen horizontalen Overflow bei 360 px.
- [ ] Reduced Motion wird respektiert.
- [ ] Lighthouse-Ziele aus F-13 werden erreicht.

## Risiken

| Risiko                                   | Gegenmaßnahme                                     |
| ---------------------------------------- | ------------------------------------------------- |
| Zu viele Filter erschweren die Bedienung | Tabs + ausklappbare Detailfilter                  |
| Große Bilder                             | WebP, 960 px, Lazy Loading                        |
| Statischer Modus lädt zu viel            | Ein Dataset, clientseitige Filter, Code-Splitting |
| Rechtstexte wirken wie Beratung          | Disclaimer und nüchterne Sprache                  |

## Exit-Kriterium

Ein Nutzer kann auf Mobil und Desktop eine Pflanze finden, ihren Status verstehen,
Botanik und Anbau lesen und jede Aussage bis zur Quelle zurückverfolgen.
