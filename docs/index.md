---

slug: /
sidebar_position: 0
title: PflanzenNah Dokumentation
---

# PflanzenNah Dokumentation

Willkommen bei der technischen und fachlichen Dokumentation von **PflanzenNah** –
einem quellenbasierten Nachschlagewerk zu verschreibungspflichtigen und
betäubungsmittelrechtlich regulierten Pflanzen in Deutschland.

## Schnellstart

```bash
bun install
bun run setup
bun run dev
```

- Web-App: [http://localhost:5173](http://localhost:5173)
- API: [http://localhost:3001/api/health](http://localhost:3001/api/health)
- Doku: [http://localhost:3002/docs/](http://localhost:3002/docs/)

## Einstiegspunkte

| Dokument                                          | Inhalt                                         |
| ------------------------------------------------- | ---------------------------------------------- |
| [Projektbeschreibung](/projektbeschreibung)       | Ziel, Scope, Zielgruppen und Erfolgskriterien  |
| [Feature-Beschreibung](/features)                 | Funktionen, Prioritäten und Akzeptanzkriterien |
| [Technische Architektur](/technische-architektur) | Stack, Datenfluss, ADRs und Deployment         |
| [High-Level-Roadmap](/roadmap-high-level)         | Phasen, Abhängigkeiten und Commit-Strategie    |
| [Datenmodell](/datenmodell)                       | Tabellen, Beziehungen und Exportformat         |
| [Quellen & Methodik](/quellen-und-methodik)       | Pipeline, Quellenhierarchie und Grenzen        |
| [API](/api)                                       | Endpunkte, Filter und Fehlerformat             |
| [Entwicklung](/entwicklung)                       | Lokale Einrichtung, Skripte und Konventionen   |
| [Testing](/testing)                               | Unit-, API-, Komponenten- und E2E-Tests        |
| [Deployment](/deployment)                         | GitHub Actions und GitHub Pages                |
| [Rechtlicher Hinweis](/rechtlicher-hinweis)       | Einordnung und Haftung                         |

:::warning Kein medizinischer oder rechtlicher Rat
Die Inhalte dienen der Information. Sie ersetzen keine ärztliche, apothekerliche
oder juristische Beratung. Maßgeblich sind die amtlichen Fassungen zum jeweiligen
Abrufzeitpunkt.
:::

## Was ist besonders?

- **Amtliche Quellen werden tatsächlich gelesen**, gehasht und auf Pflanzennennungen
  geprüft.
- **Jede Pflanze hat eine Quellenmatrix**: Bild, Botanik, Anbau und Recht sind
  feldbezogen belegt.
- **Verschreibungspflicht und Betäubungsmittelrecht werden getrennt**: sechs
  Statusklassen statt einer pauschalen Aussage.
- **Die Anwendung ist statisch hostbar**: SQLite + Drizzle im Build, `dataset.json`
  für GitHub Pages.

## Repository

- GitHub: [403access/pflanzen-nah](https://github.com/403access/pflanzen-nah)
- Lizenz Code: MIT
- Lizenz kuratierte Daten: CC BY-SA 4.0
- Bilder: jeweilige Wikimedia-Commons-Lizenz
