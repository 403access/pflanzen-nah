---

sidebar_position: 2
title: Feature-Beschreibung
---

# Feature-Beschreibung

Priorisierung: **M** = Muss, **S** = Soll, **K** = Kann.
Jedes Feature besitzt Akzeptanzkriterien und eine Zuordnung zu den Roadmap-Aufgaben.

## F-01 – Marketing-Startseite (M)

**Nutzerziel:** In wenigen Sekunden verstehen, was PflanzenNah ist, welche Frage es
beantwortet und wie belastbar die Daten sind.

**Umfang**

- Hero mit Positionierung, Primär-CTA „Pflanzen entdecken“ und Sekundär-CTA „Methodik“.
- Kennzahlen: Pflanzen, amtliche Quellen, Statusgruppen, letzte Aktualisierung.
- Erklärung des Vier-Schritte-Modells: Quellen → Auslesen → Anreichern → Darstellen.
- Ausgewählte Pflanzen mit Bild und Status.
- Statuslegende und Disclaimer.
- Quellenvertrauen (AMVV, BtMG, BfArM, Kew, GBIF, Commons).
- Abschluss-CTA zu Explorer und Dokumentation.

**Akzeptanzkriterien**

- [ ] Alle Kennzahlen stammen aus dem exportierten Datensatz, nicht aus Hardcoding.
- [ ] Primär-CTA führt zu `/pflanzen`.
- [ ] Statusunterschiede sind ohne Farbwahrnehmung verständlich (Text + Badge).
- [ ] Der Disclaimer ist ohne Scrollen im Footer bzw. als Hinweis erreichbar.
- [ ] Die Seite funktioniert bei 360 px Breite ohne horizontalen Overflow.

## F-02 – Pflanzen-Explorer (M)

**Nutzerziel:** Die relevante Pflanze schnell finden und den Regulierungsstatus einordnen.

**Umfang**

- Volltextsuche über deutsche und wissenschaftliche Namen, Synonyme, Familie und Wirkstoffe.
- Statusfilter als Tabs: „Verschreibungspflichtig“, „Kontrolliert“, „Alle“.
- Weitere Filter: Familie, Lebensform, Indoor/Outdoor, Klimazone.
- Sortierung: A–Z, Familie, Status.
- Ergebniszähler und aktive Filter als entfernbare Chips.
- Karten mit Bild, Statusbadge, Familie, Kurzbeschreibung, Lebensform und CTA.
- Leerer Zustand mit Filter-Reset.
- URL-Parameter für teilbare Filter (`?q=...&status=...`).

**Akzeptanzkriterien**

- [ ] Suche reagiert ohne Seitenreload.
- [ ] „Eisenhut“ findet _Aconitum napellus_.
- [ ] Der Status-Tab „Verschreibungspflichtig“ zeigt ausschließlich die Gruppe „prescription“.
- [ ] Filterkombinationen sind additiv und rücksetzbar.
- [ ] Bei 0 Treffern erscheint ein erklärender Leerzustand.
- [ ] Jede Karte ist per Tastatur erreichbar und hat einen aussagekräftigen Linktext.

## F-03 – Detailseite einer Pflanze (M)

**Nutzerziel:** Alles Wichtige zu einer Pflanze auf einer Seite erfassen.

**Umfang**

- Breadcrumb und Kopfbereich mit Bild, wissenschaftlichem Namen, deutschen/englischen
  Trivialnamen, Familie und Status.
- Rechtlicher Statuskasten mit amtlicher Fundstelle und Originalzitat.
- Abschnitte:
  - Überblick und Beschreibung
  - Taxonomie und Verbreitung
  - Botanischer Steckbrief
  - Anbau, Klima und Boden
  - Entwicklungsphasen als Timeline
  - Ernte, Trocknung und Lagerung
  - Wirkstoffe, Toxizität und Warnhinweise
  - Interessante Fakten
  - Quellenmatrix mit Feldzuordnung
  - Bildnachweis
- Direkt verlinkbare Anker je Abschnitt.
- „Zurück zum Explorer“-Navigation.
- Verwandte Pflanzen derselben Familie.

**Akzeptanzkriterien**

- [ ] Jede Pflanze hat eine stabile URL `/pflanzen/:slug`.
- [ ] Rechtstext und Quelle sind direkt sichtbar, nicht hinter einem Tooltip versteckt.
- [ ] Mindestens vier Phasen werden als Timeline dargestellt.
- [ ] Jede Quellenzeile nennt die abgedeckten Felder.
- [ ] Bilder haben Alt-Text und Lizenz/Urheber.
- [ ] Bei unbekannten Slugs erscheint eine 404-Seite.

## F-04 – Quellenregister (M)

**Nutzerziel:** Prüfen, welche Quellen verwendet wurden und ob sie gelesen wurden.

**Umfang**

- Gruppierung nach amtlich, Bild, Botanik, Referenz.
- Karten mit Herausgeber, Titel, URL, Lizenz, Abrufzeitpunkt, HTTP-Status, Zeichenzahl,
  Inhalts-Hash und extrahierten Pflanzen.
- Statusbadge „gelesen“, „aus Cache“, „Fehler“.
- Filter nach Quellentyp.
- Erklärung des Extraktionsprozesses.
- Download des Quellenverzeichnisses als JSON.

**Akzeptanzkriterien**

- [ ] Jede amtliche Quelle erscheint mit Abrufstatus.
- [ ] Ein Hash und ein Abrufdatum sind sichtbar.
- [ ] Externe Links öffnen mit `rel="noreferrer noopener"`.
- [ ] Die Seite ist auch ohne JavaScript-Inhalte semantisch sinnvoll aufgebaut.

## F-05 – Methodik und Recht (M)

**Nutzerziel:** Scope, Grenzen und rechtliche Einordnung verstehen.

**Umfang**

- Aufnahmekriterien und Ausschlüsse.
- Erklärung der Statusgruppen.
- Datenpipeline in vier Schritten.
- Quellenhierarchie und Konfliktregeln.
- Aktualisierungsrhythmus und bekannte Lücken.
- Rechtlicher Disclaimer, keine Dosierungs- oder Therapiehinweise.
- Änderungshinweis bei Gesetzesänderungen.

**Akzeptanzkriterien**

- [ ] Die Seite erklärt, warum z. B. _Taxus_ nicht in der Liste ist.
- [ ] Die Statusgruppen sind voneinander abgegrenzt.
- [ ] Es gibt einen sichtbaren Stand (`Zuletzt geprüft`).

## F-06 – Datenpipeline (M)

**Nutzerziel:** Daten reproduzierbar und nachvollziehbar erzeugen.

**Umfang**

- Quellenregister als Code (`official-sources.ts`).
- Abruf amtlicher HTML-Seiten mit Timeout, User-Agent, Retry und Hash.
- HTML-zu-Text-Extraktion, Erkennung von Pflanzennennungen.
- Snapshot-Speicherung (`packages/data/snapshots/`).
- Anreicherung über Wikimedia Commons (Bild + Lizenz), Wikipedia (Kurztext),
  GBIF (Taxonomie), Kew POWO (Verbreitung).
- Bilddownload, WebP-Konvertierung und Credit-Datei.
- Seed in SQLite über Drizzle.
- Static Export als `dataset.json` für GitHub Pages.
- Idempotente Ausführung.

**Akzeptanzkriterien**

- [ ] `bun run data:refresh` ist mehrfach ausführbar, ohne Duplikate zu erzeugen.
- [ ] Jeder Quellenabruf schreibt einen Snapshot mit Hash.
- [ ] Fehlgeschlagene Quellen blockieren den Build nicht, werden aber markiert.
- [ ] Der Export enthält alle Pflanzen, Quellen und Rechtsreferenzen.
- [ ] Bilder liegen lokal vor und haben Credits.

## F-07 – API (M)

**Nutzerziel:** Daten programmatisch nutzen und die Web-App versorgen.

**Umfang**

- `GET /api/health`
- `GET /api/meta`
- `GET /api/plants` (Suche, Status, Familie)
- `GET /api/plants/:slug`
- `GET /api/sources`
- `GET /api/dataset`
- Konsistente Fehlerantworten, CORS für lokale Entwicklung, Cache-Header.

**Akzeptanzkriterien**

- [ ] Alle Endpunkte liefern JSON mit stabilen Feldnamen.
- [ ] Unbekannte Pflanze → HTTP 404 mit Fehlercode.
- [ ] API-Tests decken Health, Liste, Detail und 404 ab.
- [ ] Die Web-App nutzt dieselben Typen wie die API.

## F-08 – Datenmodell und Migrationen (M)

**Nutzerziel:** Schemaentwicklung ohne Datenverlust.

**Umfang**

- Drizzle-Schema für Pflanzen, Phasen, Ernte, Quellen, Rechtsreferenzen und Ingest-Läufe.
- Migrationen via drizzle-kit.
- Fremdschlüssel und Indizes.
- Seed ist idempotent (Upsert).
- Exportierte Typen für Web und API.

**Akzeptanzkriterien**

- [ ] `bun run db:generate` erzeugt eine Migration.
- [ ] `bun run db:migrate` legt alle Tabellen an.
- [ ] `bun run db:seed` kann mehrfach laufen.
- [ ] Abfragen nutzen Drizzle, nicht handgeschriebenes SQL in der API.

## F-09 – Dokumentation (M)

**Nutzerziel:** Projekt verstehen, lokal starten, erweitern und deployen.

**Umfang**

- Docusaurus-Seite mit Projekt-, Feature-, Architektur- und Roadmap-Dokumenten.
- Datenmodell, Quellenmethodik, Recht, API, Testing, Deployment.
- Suchfunktion, Sidebar, Dark Mode, „Edit this page“-Link.
- Markenkonforme Gestaltung.
- Deployment unter `/docs/`.

**Akzeptanzkriterien**

- [ ] `bun run build:docs` erzeugt statische Dateien.
- [ ] Alle Dokumente erscheinen in der Sidebar.
- [ ] Interne Links funktionieren im Production-Build.
- [ ] Doku und App sind über die Navigation gegenseitig erreichbar.

## F-10 – Tests und Qualitätssicherung (M)

**Nutzerziel:** Änderungen sicher durchführen.

**Umfang**

- Unit-Tests für Filter-, Status- und Formatierungslogik.
- API-Integrationstests mit temporärer SQLite-Datenbank.
- Komponenten-Tests für zentrale UI-Zustände.
- Playwright-E2E für Startseite, Explorer, Suche, Filter, Detail, Quellen und Mobile.
- Accessibility-Smoke-Test (Landmarks, Alt-Texte, Tastaturfokus).
- Typecheck, Biome-Lint und Formatprüfung.
- CI-Workflow.

**Akzeptanzkriterien**

- [ ] `bun run test` läuft lokal durch.
- [ ] E2E-Tests starten gegen den statischen Production-Build.
- [ ] Mindestens 8 E2E-Szenarien sind abgedeckt.
- [ ] CI ist bei Pull Requests und Pushes aktiv.

## F-11 – Automatisierung (M)

**Nutzerziel:** Wiederkehrende Aufgaben mit einem Befehl erledigen.

**Umfang**

- npm-Skripte für Setup, Dev, Daten, DB, Build, Test, Lint, Deployment-Prüfung.
- GitHub Actions für CI und Pages.
- Optionaler Refresh-Workflow (manuell auslösbar).
- `data:refresh` als Ein-Befehl-Pipeline.

**Akzeptanzkriterien**

- [ ] `bun run setup` funktioniert in einem frischen Checkout.
- [ ] `bun run check` bündelt Lint, Typecheck und Tests.
- [ ] Deploy-Workflow baut App und Doku und veröffentlicht sie.
- [ ] Workflow hat minimale Berechtigungen.

## F-12 – GitHub-Pages-Hosting (M)

**Nutzerziel:** Die Anwendung ohne eigenen Server erreichen.

**Umfang**

- Statischer Export der Daten.
- Vite-Build mit konfigurierbarem Base-Path.
- Docusaurus-Build unter `/docs/`.
- SPA-Fallback (`404.html`).
- GitHub Actions Deploy über `actions/deploy-pages`.
- Kanonische URLs und korrekte Asset-Pfade.

**Akzeptanzkriterien**

- [ ] App läuft unter `https://403access.github.io/pflanzen-nah/`.
- [ ] Doku läuft unter `.../pflanzen-nah/docs/`.
- [ ] Deep-Links auf Detailseiten funktionieren nach Reload.
- [ ] Bilder und Daten werden mit korrektem Base-Path geladen.

## F-13 – Barrierefreiheit und Performance (S)

- Semantische Landmarks, Sprunglink, sichtbare Fokusringe.
- Reduced-Motion-Unterstützung.
- Lazy Loading und feste Bildmaße gegen Layout-Shifts.
- Selbst gehostete Fonts, keine externen Tracker.
- Ziel: Lighthouse Performance ≥ 90, Accessibility ≥ 95 auf der Startseite.

## F-14 – Open-Source-Metadaten (K)

- README mit Screenshot, Schnellstart und Architekturüberblick.
- Lizenzen für Code und Daten.
- Quellen- und Bildcredits.
- Beitragshinweise (`CONTRIBUTING.md`), Security-Hinweis, Changelog.
