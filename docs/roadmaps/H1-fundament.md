---

sidebar_position: 1
title: H1 – Repository und Tooling
---

# H1 – Repository und Tooling

**Übergeordnete Phase:** [High-Level-Roadmap](../03-roadmap-high-level.md)  
**Ziel:** Ein frischer Checkout ist reproduzierbar installierbar, prüfbar und startbar.

## Aufgaben

| ID   | Aufgabe                          | Ergebnis                                                        | Commit                                                  |
| ---- | -------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------- |
| H1.1 | Git-Repository initialisieren    | `main`, Remote, `.gitignore`, `.gitattributes`, `.editorconfig` | `chore: initialize repository with project conventions` |
| H1.2 | Bun-Workspaces konfigurieren     | Root-`package.json`, Workspace-Pakete, TypeScript-Basis         | `chore: configure bun workspaces and tooling`           |
| H1.3 | Qualitätswerkzeuge einrichten    | Biome, TypeScript-Configs, Editor-Einstellungen                 | `chore: add linting, formatting and typecheck setup`    |
| H1.4 | Umgebungsvariablen dokumentieren | `.env.example`, Konfigurationsmodul                             | `chore: document environment configuration`             |
| H1.5 | Lizenzen und Beitragsregeln      | `LICENSE`, `LICENSE-DATA`, `CONTRIBUTING.md`                    | `docs: add licenses and contribution guidelines`        |

## Technische Details

- Workspaces: `apps/*`, `packages/*`.
- Gemeinsame TypeScript-Basis `tsconfig.base.json` mit `strict`, `noUncheckedIndexedAccess`,
  `verbatimModuleSyntax` und `moduleResolution: "bundler"`.
- Bun als Package Manager; `bun.lock` wird versioniert.
- Biome übernimmt Linting und Formatierung; keine ESLint-/Prettier-Dopplung.
- Node-kompatible Skripte vermeiden `bun:sqlite`, wo sie nicht benötigt werden.

## Akzeptanzkriterien

- [ ] `bun install` läuft ohne Fehler.
- [ ] `bun run typecheck` und `bun run lint` sind grün.
- [ ] `bun run dev` startet mindestens einen Platzhalter.
- [ ] Alle Workspaces sind im Root sichtbar.
- [ ] Lizenzen und Datenlizenz sind getrennt dokumentiert.

## Risiken

| Risiko                             | Gegenmaßnahme                                     |
| ---------------------------------- | ------------------------------------------------- |
| Versionskonflikte React/Docusaurus | React 18.3 in allen Workspaces pinnen             |
| Bun- und Node-Inkompatibilität     | DB-Skripte explizit mit `bun` ausführen           |
| Überkonfiguration                  | Nur notwendige Tools, keine doppelte Linter-Kette |

## Exit-Kriterium

Ein neuer Entwickler kann mit `bun install && bun run check` den Leerzustand prüfen.
