---

sidebar_position: 11
title: Deployment
---

# Deployment

## Ziel

Web-App und Dokumentation werden als statische Seiten über **GitHub Pages**
veröffentlicht. Es gibt keinen Server zur Laufzeit.

| Pfad                             | Inhalt                                |
| -------------------------------- | ------------------------------------- |
| `/pflanzen-nah/`                 | Marketing-Seite und Pflanzen-Explorer |
| `/pflanzen-nah/pflanzen/`        | Explorer (SPA-Route)                  |
| `/pflanzen-nah/pflanzen/<slug>/` | Detailseite (SPA-Route)               |
| `/pflanzen-nah/docs/`            | Docusaurus-Dokumentation              |

## Build

```bash
VITE_BASE_PATH=/pflanzen-nah/ \
VITE_DATA_MODE=static \
bun run build:data

VITE_BASE_PATH=/pflanzen-nah/ \
VITE_DATA_MODE=static \
bun run build:web

DOCUSAURUS_BASE_URL=/pflanzen-nah/docs/ \
bun run build:docs
```

Der Befehl `bun run build:pages` orchestriert diese Schritte und führt die Builds
zu `apps/web/dist` zusammen:

- `apps/web/dist/` – Web-App
- `apps/web/dist/docs/` – Docusaurus
- `apps/web/dist/404.html` – SPA-Fallback
- `apps/web/dist/.nojekyll`

## GitHub Actions

### CI (`ci.yml`)

Trigger: Pull Request und Push auf `main`.

1. Repository auschecken
2. Bun installieren
3. `bun install --frozen-lockfile`
4. `bun run setup`
5. `bun run data:validate`
6. `bun run typecheck`
7. `bun run lint`
8. `bun run test:shared`, `test:data`, `test:db`, `test:api`, `test:web`
9. Web- und Doku-Build
10. Playwright installieren und E2E ausführen

### Deploy (`deploy.yml`)

Trigger: Push auf `main` und manuell.

1. Build wie CI
2. `actions/upload-pages-artifact`
3. `actions/deploy-pages`

Berechtigungen:

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

## GitHub Pages aktivieren

1. Repository → Settings → Pages
2. Source: **GitHub Actions**
3. Workflow `Deploy to GitHub Pages` ausführen

## Base-Path

Der Base-Path wird zur Build-Zeit gesetzt:

- `VITE_BASE_PATH` für Vite
- `DOCUSAURUS_BASE_URL` für Docusaurus

Die Web-App nutzt `import.meta.env.BASE_URL` für Assets, Bilder und Router-Basename.
Die Doku nutzt `baseUrl` in der Docusaurus-Konfiguration.

## SPA-Fallback

GitHub Pages liefert für unbekannte Pfade `404.html`. Der Pages-Build kopiert
`index.html` nach `404.html`, damit Deep-Links wie
`/pflanzen-nah/pflanzen/atropa-belladonna/` nach einem Reload funktionieren.

## Rollback

Ein Rollback erfolgt über einen neuen Commit oder einen Revert des fehlerhaften
Commits auf `main`. GitHub Pages veröffentlicht den neuen Stand automatisch.

## Daten aktualisieren

```bash
bun run data:refresh
bun run data:validate
git add packages/data/snapshots packages/data/enrichment apps/web/public/data
git commit -m "data: refresh official sources and enrichment"
```

Der manuelle Workflow `data-refresh` kann diesen Lauf automatisieren und einen Pull
Request öffnen. Er ist standardmäßig nicht aktiviert, um unbeabsichtigte
Veröffentlichungen zu vermeiden.
