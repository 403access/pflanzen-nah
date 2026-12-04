---

sidebar_position: 6
title: H6 – Doku und Deployment
---

# H6 – Doku und Deployment

**Übergeordnete Phase:** [High-Level-Roadmap](../03-roadmap-high-level.md)  
**Ziel:** Dokumentation und Anwendung sind öffentlich, versioniert und automatisiert
ausgeliefert.

## Aufgaben

| ID   | Aufgabe                   | Ergebnis                                   | Commit                                                    |
| ---- | ------------------------- | ------------------------------------------ | --------------------------------------------------------- |
| H6.1 | Docusaurus initialisieren | Config, Sidebar, Theme                     | `feat(docs): configure docusaurus documentation site`     |
| H6.2 | Kanonische Docs einbinden | `docs/` als Doku-Quelle                    | `feat(docs): wire canonical project docs into docusaurus` |
| H6.3 | Design anpassen           | Markenfarben, Typografie, Startseite       | `feat(docs): apply brand styling to documentation`        |
| H6.4 | CI-Workflow               | Install, DB, Typecheck, Lint, Tests, Build | `ci: add continuous integration workflow`                 |
| H6.5 | Pages-Workflow            | Build, Merge, Upload, Deploy               | `ci: add github pages deployment`                         |
| H6.6 | SPA-Fallback              | `404.html`, Base-Path                      | `ci: add spa fallback and base path handling`             |
| H6.7 | Doku-Inhalte              | API, Datenmodell, Testing, Deployment      | `docs: add development, api and deployment guides`        |

## Docusaurus-Konfiguration

- `path: '../../docs'` – keine Duplikation der Projekt-Dokumente.
- `routeBasePath: '/'` – Doku liegt unter `/docs/` durch `baseUrl`.
- `baseUrl: '/pflanzen-nah/docs/'` in CI, lokal `/docs/`.
- Klassisches Preset mit Suche, Dark Mode und „Edit this page“.
- Mermaid für Architekturdiagramme aktivieren.
- Navbar: „Zur App“, „GitHub“, „Quellen“.

## GitHub Pages

```text
https://403access.github.io/pflanzen-nah/            → Web-App
https://403access.github.io/pflanzen-nah/pflanzen/   → Explorer (SPA)
https://403access.github.io/pflanzen-nah/docs/       → Docusaurus
```

- `VITE_BASE_PATH=/pflanzen-nah/` beim Web-Build.
- `DOCUSAURUS_BASE_URL=/pflanzen-nah/docs/` beim Doku-Build.
- Doku-Build nach `apps/web/dist/docs/` kopieren.
- `index.html` als `404.html` duplizieren.
- `.nojekyll` anlegen.

## Workflows

### CI (`ci.yml`)

Trigger: Pull Request, Push auf `main`.

1. Checkout
2. Bun installieren
3. `bun install --frozen-lockfile`
4. DB migrieren und seeden
5. Statischen Export erzeugen
6. Typecheck, Lint
7. Unit-/API-/Komponenten-Tests
8. Web- und Doku-Build
9. Playwright installieren und E2E ausführen
10. Artefakte hochladen

### Deploy (`deploy.yml`)

Trigger: Push auf `main`, manuell.

1. Build wie CI
2. Pages-Artefakt hochladen
3. `actions/deploy-pages`

Berechtigungen: `contents: read`, `pages: write`, `id-token: write`.

## Akzeptanzkriterien

- [ ] Doku erscheint unter `/docs/` mit allen Dokumenten.
- [ ] App-Links in der Doku funktionieren mit Base-Path.
- [ ] Deep-Link-Reload auf `/pflanzen/atropa-belladonna` funktioniert.
- [ ] Assets werden mit `/pflanzen-nah/` geladen.
- [ ] Workflows sind grün.
- [ ] Pages-Deployment ist ohne manuelle Schritte wiederholbar.

## Risiken

| Risiko                       | Gegenmaßnahme                                    |
| ---------------------------- | ------------------------------------------------ |
| Base-Path-Fehler             | `import.meta.env.BASE_URL` konsequent nutzen     |
| SPA-404 auf Pages            | `404.html`-Kopie und Test                        |
| Docusaurus und React-Version | React 18 pinnen, Build in CI prüfen              |
| Workflow-Rechte zu weit      | Minimale Permissions, Environment `github-pages` |

## Exit-Kriterium

Ein Push auf `main` veröffentlicht App und Doku; alle internen Links und Deep-Links
funktionieren auf der öffentlichen URL.
