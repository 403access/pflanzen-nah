# Changelog

Alle wesentlichen Änderungen an PflanzenNah.

## [0.1.0] – 2026-12-04

### Hinzugefügt

- Quellenbasiertes Pflanzenregister mit 35 regulierten Pflanzen
- 9 amtliche Primärquellen mit Abrufstatus, Hash und Extraktionserkennung
- Kuratierte Steckbriefe mit Botanik, Anbau, Klima, Phasen und Ernte
- Quellenmatrix mit feldbezogener Provenienz
- 35 WebP-Bilder aus Wikimedia Commons inklusive Credits
- React-Web-App mit Marketing-Seite, Explorer, Detailseiten und Quellenregister
- Methodikseite mit Scope, Statusklassen und Grenzen
- Hono-API mit Health-, Meta-, Pflanzen-, Quellen- und Dataset-Endpunkt
- Drizzle-Schema, Migrationen und idempotenter Seed
- Docusaurus-Dokumentation mit Projekt-, Feature-, Architektur- und Roadmap-Dokumenten
- Unit-, API-, Komponenten- und 24 Playwright-E2E-Tests
- GitHub Actions CI und GitHub Pages Deployment
- Automatisierte npm-/Bun-Skripte für Setup, Daten, Build und Tests

### Bekannte Einschränkungen

- Die Liste folgt definierten Aufnahmekriterien und erhebt keinen Anspruch auf
  Vollständigkeit aller Welt.
- Kew POWO wird als Referenz genannt, aber wegen Bot-Schutz nicht automatisiert
  abgerufen; die taxonomische Prüfung erfolgt über GBIF.
- Rechtliche Einordnungen sind keine Rechtsberatung.
