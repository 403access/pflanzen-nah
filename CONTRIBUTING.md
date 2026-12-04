# Beitragen zu PflanzenNah

Danke für dein Interesse! PflanzenNah lebt von sorgfältig belegten Daten und
nachvollziehbarer Technik.

## Bevor du startest

- Lies [Projektbeschreibung](docs/00-projektbeschreibung.md) und
  [Quellen & Methodik](docs/quellen-und-methodik.md).
- Für größere Änderungen bitte zuerst ein Issue öffnen.
- Keine medizinischen Dosierungen, Extraktions- oder Syntheseanleitungen.
- Keine ungeprüften Texte aus automatischen Quellen übernehmen.

## Entwicklung

```bash
bun install
bun run setup
bun run dev
```

Vor einem Pull Request:

```bash
bun run check
```

Der Befehl führt Linting, Typecheck und die Testebenen aus. E2E-Tests starten den
statischen Production-Build.

## Datenbeiträge

### Neue Pflanze

1. Profil in `packages/data/src/plants/prescription-*.ts` oder `controlled.ts`
   ergänzen.
2. `definePlant` mit passenden Quellenoptionen verwenden.
3. Pflanze in `packages/data/src/curated.ts` registrieren.
4. Mindestens eine amtliche Rechtsreferenz mit Originalzitat hinterlegen.
5. `bun run data:enrich --only=<slug> --force` ausführen.
6. `bun run data:seed && bun run data:export && bun run data:validate`.
7. Tests und Build prüfen.

### Neue Quelle

1. Eintrag in `packages/data/src/official-sources.ts` ergänzen.
2. Mention-Pattern für betroffene Pflanzen hinterlegen.
3. `bun run data:ingest` ausführen und Snapshot prüfen.
4. Rechtsreferenzen und Quellenmatrix aktualisieren.

### Bilder

- Nur Wikimedia Commons mit klarer Lizenz.
- Urheber und Lizenz müssen in der Metadaten-Antwort vorhanden sein.
- Keine Bilder mit unklarer oder nicht-kommerzieller Lizenz.
- Der Bildnachweis muss sichtbar bleiben.

## Code-Stil

- TypeScript strict, keine `any`-Fluchtwege.
- Biome für Formatierung und Linting.
- Drizzle für Datenbankzugriffe.
- Deutsche UI-Texte, englische Code-Bezeichner.
- Kleine, nachvollziehbare Commits nach dem Muster `typ(scope): beschreibung`.

## Commit-Typen

| Typ     | Verwendung                      |
| ------- | ------------------------------- |
| `feat`  | neues Feature                   |
| `fix`   | Fehlerbehebung                  |
| `docs`  | Dokumentation                   |
| `data`  | Quellen, Kuratierung, Snapshots |
| `test`  | Tests                           |
| `ci`    | Workflows                       |
| `chore` | Tooling                         |

## Pull Requests

- Beschreibe das Problem und die Lösung.
- Nenne die geprüften Quellen.
- Füge Tests hinzu, wenn sich Logik ändert.
- Halte den Scope klein.
- Stelle sicher, dass `bun run check` grün ist.

## Sicherheit

Sicherheitsrelevante Probleme bitte nicht öffentlich als Issue melden, sondern
gemäß [SECURITY.md](SECURITY.md).
