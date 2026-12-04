import { DISCLAIMER, SITE } from "@pflanzen-nah/shared";
import {
  ArrowRight,
  BookOpen,
  Database,
  FileSearch,
  Filter,
  Image,
  Layers,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { PageHeader, SectionHeading } from "../components/SectionHeading";
import { DOCS_URL } from "../lib/env";

const PIPELINE = [
  {
    icon: FileSearch,
    title: "1 · Registrieren und auslesen",
    text: "Neun amtliche HTML-Quellen werden mit Timeout und User-Agent abgerufen, zu Text normalisiert, gehasht und auf Pflanzennennungen geprüft.",
  },
  {
    icon: Layers,
    title: "2 · Kuratieren und strukturieren",
    text: "Für jede Pflanze entsteht ein Steckbrief mit Botanik, Anbau, Klima, Phasen, Ernte, Wirkstoffen, Warnungen und Rechtsreferenzen.",
  },
  {
    icon: Image,
    title: "3 · Anreichern",
    text: "Wikimedia Commons liefert Bilder inklusive Lizenz, Wikipedia Kurztexte, GBIF die Taxonomie und PFAF Kultivierungsdaten.",
  },
  {
    icon: Database,
    title: "4 · Seeden und exportieren",
    text: "Drizzle schreibt alles idempotent in SQLite. Der Export erzeugt einen statischen Datensatz für GitHub Pages.",
  },
];

const INCLUDED = [
  "Pflanzen und Pflanzenteile, die in AMVV Anlage 1 ausdrücklich genannt sind",
  "Pflanzen, die in BtMG Anlage I, II oder III als Pflanze bzw. Pflanzenteil genannt sind",
  "Pflanzen, die einen gelisteten Stoff enthalten und über § 2 BtMG erfasst werden",
  "Medizinisches Cannabis nach MedCanG",
  "Kontrollierte, nicht verschreibbare Pflanzen als separate Statusgruppe",
];

const EXCLUDED = [
  "Pflanzen, aus denen zwar verschreibungspflichtige Arzneistoffe isoliert werden, die selbst aber nicht gelistet sind (z. B. Taxus → Paclitaxel)",
  "Nahrungs-, Genuss- und Kosmetikpflanzen ohne arzneimittelrechtliche Relevanz",
  "Dosierungs-, Therapie-, Extraktions- oder Syntheseanleitungen",
  "Vollständigkeit aller weltweit denkbaren phytopharmazeutischen Stoffe",
  "Rechtsberatung im Einzelfall",
];

export function MethodologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Methodik & Abgrenzung"
        title="Wie PflanzenNah zu seinen Aussagen kommt"
        intro="Transparenz ist Teil des Produkts. Diese Seite erklärt Aufnahmekriterien, Statusklassen, Quellenhierarchie, Pipeline und Grenzen."
        aside={
          <div className="page-header__stat-card">
            <span className="eyebrow">Stand</span>
            <div className="stat-card__row">
              <strong>{SITE.lastVerifiedAt}</strong>
              <span>letzte Prüfung</span>
            </div>
            <div className="stat-card__row">
              <strong>35</strong>
              <span>Pflanzen im Register</span>
            </div>
            <div className="stat-card__row">
              <strong>9</strong>
              <span>amtliche Primärquellen</span>
            </div>
            <a className="button button--secondary button--sm" href={DOCS_URL}>
              <BookOpen size={15} aria-hidden="true" /> Vollständige Doku
            </a>
          </div>
        }
      />

      <section className="section section--tight">
        <div className="container">
          <SectionHeading
            eyebrow="01 · Scope"
            title="Was aufgenommen wird"
            intro="Die Liste ist bewusst enger als „alle Pflanzen mit Arzneistoffen“. Sie folgt der amtlichen Nennung, nicht der botanischen Möglichkeit."
          />
          <div className="scope-columns">
            <div className="scope-list scope-list--included">
              <h3>
                <ShieldCheck size={18} aria-hidden="true" /> Aufgenommen
              </h3>
              <ul>
                {INCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="scope-list scope-list--excluded">
              <h3>
                <ShieldAlert size={18} aria-hidden="true" /> Nicht im Scope
              </h3>
              <ul>
                {EXCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            eyebrow="02 · Statusklassen"
            title="Vier verschreibungsbezogene, zwei kontrollierte"
            intro="Die Klasse bestimmt, ob eine Pflanze in der Standardansicht erscheint und welche rechtliche Aussage zulässig ist."
          />
          <div className="status-table">
            <div className="status-table__row status-table__row--head">
              <span>Klasse</span>
              <span>Bedeutung</span>
              <span>Gruppe</span>
            </div>
            <div className="status-table__row">
              <span>
                <ShieldCheck size={15} /> Verschreibungspflichtig
              </span>
              <span>AMVV Anlage 1; Abgabe nur auf ärztliche Verschreibung</span>
              <span>verschreibungspflichtig</span>
            </div>
            <div className="status-table__row">
              <span>
                <Filter size={15} /> Bedingt verschreibungspflichtig
              </span>
              <span>Nur für bestimmte Anwendungen, Indikationen oder Zubereitungen</span>
              <span>verschreibungspflichtig</span>
            </div>
            <div className="status-table__row">
              <span>
                <Scale size={15} /> BtM-verschreibungspflichtig
              </span>
              <span>BtMG Anlage III; verschreibungsfähiges Betäubungsmittel</span>
              <span>verschreibungspflichtig</span>
            </div>
            <div className="status-table__row">
              <span>
                <Sprout size={15} /> Medizinisch verschreibungspflichtig
              </span>
              <span>MedCanG; medizinisches Cannabis</span>
              <span>verschreibungspflichtig</span>
            </div>
            <div className="status-table__row">
              <span>
                <ShieldAlert size={15} /> Kontrolliert – nicht verschreibbar
              </span>
              <span>BtMG Anlage I oder erfasster Stoff; nicht verschreibbar</span>
              <span>kontrolliert</span>
            </div>
            <div className="status-table__row">
              <span>
                <Scale size={15} /> Verkehrsfähig – nicht verschreibbar
              </span>
              <span>BtMG Anlage II; verkehrsfähig, aber nicht verschreibbar</span>
              <span>kontrolliert</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="03 · Datenpipeline"
            title="Vier Schritte, ein reproduzierbarer Ablauf"
            intro="Die Pipeline ist als Code im Repository hinterlegt. Netzwerkabhängige Schritte schreiben Snapshots, damit der Build reproduzierbar bleibt."
          />
          <div className="pipeline">
            {PIPELINE.map((step, index) => (
              <article className="pipeline__step" key={step.title}>
                <span className="pipeline__icon">
                  <step.icon size={21} aria-hidden="true" />
                </span>
                <div>
                  <span className="mono">Schritt {String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            eyebrow="04 · Quellenhierarchie"
            title="Amtlich schlägt enzyklopädisch"
            intro="Bei Konflikten gilt die amtliche Quelle. Ergänzende Quellen dienen der botanischen Einordnung, nicht der Rechtsauslegung."
          />
          <ol className="hierarchy">
            <li>
              <strong>Amtliche Rechtsquellen</strong>
              <span>AMVV, BtMG, MedCanG, KCanG, BfArM – maßgeblich für den Status.</span>
            </li>
            <li>
              <strong>Taxonomische Referenzen</strong>
              <span>GBIF und Kew POWO – maßgeblich für Name, Familie und Gattung.</span>
            </li>
            <li>
              <strong>Botanische Fachreferenzen</strong>
              <span>PFAF, Wikipedia – ergänzend für Verbreitung, Habitat und Kultur.</span>
            </li>
            <li>
              <strong>Bildquellen</strong>
              <span>Wikimedia Commons – nur mit Lizenz und Urheber; Credit ist sichtbar.</span>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="05 · Grenzen"
            title="Was diese Anwendung nicht leistet"
            intro="PflanzenNah ist ein Nachschlagewerk, kein Arzneimittelinformationssystem und keine Rechtsberatung."
          />
          <div className="limits-grid">
            <article>
              <Scale size={20} aria-hidden="true" />
              <h3>Keine Rechtsberatung</h3>
              <p>
                Einzelfälle, Übergangsvorschriften und behördliche Praxis können abweichen.
                Maßgeblich sind die amtlichen Fassungen zum Abrufzeitpunkt.
              </p>
            </article>
            <article>
              <ShieldAlert size={20} aria-hidden="true" />
              <h3>Keine Dosierung</h3>
              <p>
                Es werden bewusst keine Dosierungen, Therapieschemata oder Zubereitungsanleitungen
                genannt. Bei gesundheitlichen Fragen ist Fachpersonal zuständig.
              </p>
            </article>
            <article>
              <Database size={20} aria-hidden="true" />
              <h3>Keine Garantie auf Vollständigkeit</h3>
              <p>
                Die Liste folgt definierten Aufnahmekriterien. Änderungen an den Anlagen oder neue
                wissenschaftliche Erkenntnisse können eine Aktualisierung erforderlich machen.
              </p>
            </article>
            <article>
              <Image size={20} aria-hidden="true" />
              <h3>Bilder sind Kontext, kein Beweis</h3>
              <p>
                Bilder dienen der Anschauung. Bestimmungsrelevante Merkmale können je nach Aufnahme
                fehlen; die Quellenmatrix nennt die botanische Referenz.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="disclaimer-band">
            <Scale size={20} aria-hidden="true" />
            <p>{DISCLAIMER}</p>
          </div>
          <div className="methodology-cta">
            <p>
              Tiefer einsteigen? Die Dokumentation beschreibt Datenmodell, API, Pipeline und
              Deployment im Detail.
            </p>
            <a className="button button--primary" href={DOCS_URL}>
              Zur Dokumentation <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
