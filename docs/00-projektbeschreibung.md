---

sidebar_position: 1
title: Projektbeschreibung
---

# PflanzenNah – Projektbeschreibung

## 1. Ausgangslage

Wer nach „verschreibungspflichtigen Pflanzen“ sucht, findet selten eine belastbare,
einheitliche Übersicht. Amtliche Informationen liegen verstreut in Arzneimittel-,
Betäubungsmittel- und Cannabisrecht. Botanische Angaben, Anbauhinweise und Bilder
stammen aus ganz unterschiedlichen Quellen. Dabei wird häufig nicht getrennt zwischen:

- Pflanzen, deren **Zubereitungen** verschreibungspflichtig sind,
- Pflanzen, die einen **betäubungsmittelrechtlich gelisteten Stoff** enthalten,
- Pflanzen, die **nicht verschreibbar**, aber verkehrsfähig oder verboten sind,
- und Pflanzen, aus denen zwar verschreibungspflichtige Arzneistoffe gewonnen werden,
  die selbst aber nicht im amtlichen Verzeichnis stehen.

PflanzenNah schafft eine nachvollziehbare, offene und technisch reproduzierbare
Übersicht. Jede Aussage wird auf eine Quelle zurückgeführt. Die Anwendung ist
Informationsangebot, kein medizinischer oder juristischer Rat.

## 2. Ziel

PflanzenNah beantwortet vier Fragen in einer Web-App:

1. **Welche amtlichen Quellen** definieren die Verschreibungspflicht oder
   betäubungsmittelrechtliche Kontrolle von Pflanzen in Deutschland?
2. **Was steht in diesen Quellen** – und welche Pflanzen werden dort erfasst?
3. **Welche ergänzenden Quellen** liefern Bild, Taxonomie, Verbreitung, Botanik,
   Anbau, Klima, Entwicklungsphasen und Ernte?
4. **Wie lässt sich alles** verständlich, filterbar und quellenbelegt darstellen?

## 3. Zielgruppen

| Zielgruppe                       | Bedürfnis                                   | Angebot                                        |
| -------------------------------- | ------------------------------------------- | ---------------------------------------------- |
| Interessierte Öffentlichkeit     | Verstehen, warum eine Pflanze reguliert ist | Klare Statusbadges, Rechtstexte, Methodik      |
| Botanik- und Garteninteressierte | Botanische und kultivierungsbezogene Daten  | Steckbriefe, Klima, Phasen, Ernte              |
| Apotheke / Pharmazie             | Schneller quellenbasierter Überblick        | Amtliche Fundstellen, Wirkstoffe, Warnhinweise |
| Journalismus / Forschung         | Zitierfähige, nachvollziehbare Daten        | Quellenmatrix, Abrufzeitpunkt, Hashes, Export  |
| Entwicklung / Open Source        | Reproduzierbare Pipeline                    | Doku, Tests, Drizzle-Schema, CI/CD             |

## 4. Begriffsabgrenzung und Scope

### 4.1 Was zählt als „verschreibungspflichtig“?

Die Anwendung unterscheidet vier verschreibungsbezogene Status:

- **Verschreibungspflichtig (AMVV):** Die Pflanze bzw. ihre Pflanzenteile sind in
  Anlage 1 der Arzneimittelverschreibungsverordnung (AMVV) genannt.
- **Bedingt verschreibungspflichtig:** Die Verschreibungspflicht gilt nur für
  bestimmte Zubereitungen, Anwendungsarten oder Indikationen (z. B. Johanniskraut
  bei mittelschweren Depressionen, Ephedra zur oralen Anwendung).
- **BtM-verschreibungspflichtig:** Ein pflanzlicher Rohstoff ist in BtMG Anlage III
  genannt (z. B. Opium aus _Papaver somniferum_).
- **Medizinisch verschreibungspflichtig:** Medizinisches Cannabis nach MedCanG.

### 4.2 Zusätzlich aufgenommene kontrollierte Pflanzen

Pflanzen, die einen Stoff der BtMG-Anlagen I oder II enthalten oder dort als Pflanze
genannt sind, sind **nicht verschreibbar**, aber betäubungsmittelrechtlich kontrolliert.
Sie werden als eigene Statusgruppe aufgenommen, weil die Abgrenzung in der öffentlichen
Wahrnehmung häufig unscharf ist. Die Explorer-Ansicht zeigt standardmäßig die
verschreibungspflichtigen Pflanzen; die kontrollierten Pflanzen lassen sich bewusst
einblenden.

### 4.3 Aufnahmekriterien

Eine Pflanze wird aufgenommen, wenn mindestens eines zutrifft:

1. Sie ist in **AMVV Anlage 1** als Pflanze, Pflanzenteil oder Gattung ausdrücklich genannt.
2. Sie ist in **BtMG Anlage I, II oder III** als Pflanze bzw. Pflanzenteil ausdrücklich genannt.
3. Sie enthält einen in **BtMG Anlage I–III** genannten Stoff und fällt damit über
   § 2 BtMG (Pflanzen als „Stoff“) in den Regelungsbereich.
4. Sie ist als **medizinisches Cannabis** nach MedCanG verschreibungspflichtig.

### 4.4 Nicht im Scope

- Pflanzen, aus denen verschreibungspflichtige Arzneistoffe isoliert werden, die aber
  selbst nicht gelistet sind (z. B. _Taxus_ → Paclitaxel, _Catharanthus_ → Vinca-Alkaloide).
  Diese Abgrenzung wird in der Methodik erklärt.
- Dosierungs-, Zubereitungs-, Extraktions- oder Syntheseanleitungen.
- Medizinische Empfehlungen, Therapieentscheidungen oder Rechtsberatung.
- Vollständigkeit aller weltweit denkbaren phytopharmazeutischen Stoffe.
- Kultivierungsoptimierung für illegale Zwecke. Bei kontrollierten Pflanzen werden
  ökologische und botanische Grunddaten dokumentiert, keine Ertrags- oder
  Wirkstoffmaximierung.

## 5. Lieferumfang

1. **Marketing-Webseite** mit Positionierung, Methodik, Statuserklärung und Einstieg.
2. **Pflanzen-Explorer** mit Suche, Status-, Familien- und Klimafiltern.
3. **Detailseiten** mit Steckbrief, Botanik, Anbau/Klima, Phasen-Timeline, Ernte,
   Wirkstoffen, Warnhinweisen und Quellenmatrix.
4. **Quellenregister** mit amtlichen und ergänzenden Quellen, Abrufstatus, Hash und
   Extraktionsergebnissen.
5. **Methodikseite** mit Scope, Pipeline, Grenzen und Aktualisierungsdatum.
6. **Docusaurus-Dokumentation** inklusive Projekt-, Feature-, Architektur- und
   Roadmap-Dokumenten.
7. **Datenpipeline** zum Abrufen, Parsen, Anreichern, Seedn und Exportieren.
8. **API** für lokale Entwicklung und Betrieb.
9. **Automatisierung** über npm-/Bun-Skripte und GitHub Actions.
10. **Tests** auf Unit-, API-, Komponenten- und E2E-Ebene.
11. **Git-Historie** mit einem Commit pro Aufgabe bzw. Teilaufgabe.
12. **GitHub-Pages-Deployment** für Web-App und Dokumentation.

## 6. Datenbestand (Zielbild)

- **35 Pflanzen** aus 22 Familien.
- **29 Pflanzen** in der Gruppe „verschreibungspflichtig“ (inkl. bedingt und BtM/MedCanG).
- **6 Pflanzen** in der Gruppe „kontrolliert / nicht verschreibbar“.
- **9 amtliche Primärquellen** (AMVV, BtMG Anlagen I–III, BtMG §§ 1–2, MedCanG, CanG,
  BfArM).
- **Ergänzende Quellen** je Pflanze für Bild, Taxonomie, Verbreitung und Botanik.
- **Mindestens 4 Entwicklungsphasen** pro Pflanze.
- **Feldbezogene Quellenzuordnung** in der Datenbank.

## 7. Erfolgskriterien

| Kriterium           | Messung                                                                                   |
| ------------------- | ----------------------------------------------------------------------------------------- |
| Quellenwahrheit     | Jede Pflanze hat mindestens eine amtliche Rechtsquelle und zwei ergänzende Quellen.       |
| Nachvollziehbarkeit | Jede Quelle besitzt URL, Herausgeber, Abrufzeitpunkt, Status und Inhalts-Hash.            |
| Bedienbarkeit       | Suche und Filter funktionieren ohne Reload; Detailseiten sind direkt verlinkbar.          |
| Barrierefreiheit    | Semantische Struktur, Tastaturbedienung, Fokusindikatoren, Alt-Texte, Kontrast.           |
| Reproduzierbarkeit  | `bun install && bun run setup && bun run build` erzeugt die Seite ohne manuelle Schritte. |
| Qualität            | Typecheck, Lint, Unit-/API-Tests und E2E-Tests laufen in CI grün.                         |
| Hosting             | GitHub Actions veröffentlicht Web-App und Doku auf GitHub Pages.                          |
| Historie            | Die Git-Historie bildet die Aufgaben und Teilaufgaben nachvollziehbar ab.                 |

## 8. Grundsätze

1. **Quelle vor Aussage.** Keine Pflanze ohne amtliche Fundstelle, keine Feldgruppe
   ohne Quellenzuordnung.
2. **Statusklarheit.** „Verschreibungspflichtig“, „bedingt“, „BtM-verschreibungspflichtig“
   und „kontrolliert“ werden nie vermischt.
3. **Keine Handlungsanleitung.** Keine Dosierungen, keine Extraktion, keine
   Synthese, keine Optimierung illegaler Kulturen.
4. **Sicherheit.** Toxizität und Warnhinweise sind prominent, aber ohne gefährliche
   Mengenangaben.
5. **Transparenz.** Abrufdatum, Hash, Lizenz und Grenzen der Daten sind sichtbar.
6. **Offenheit.** Code MIT, kuratierte Daten CC BY-SA 4.0, Bilder mit Einzelnachweis.
7. **Reproduzierbarkeit.** Alles, was die Seite zeigt, entsteht aus dem Repository.

## 9. Rechtlicher Hinweis

PflanzenNah ist kein Arzneimittelinformationssystem im Sinne des § 4a AMG und ersetzt
keine Packungsbeilage, Fachinformation oder behördliche Auskunft. Rechtliche
Einschätzungen können sich durch Gesetzesänderungen, Übergangsvorschriften und
Einzelfallentscheidungen ändern. Maßgeblich sind die amtlichen Fassungen zum
Abrufzeitpunkt.
