import { DISCLAIMER, formatDateDE, LEGAL_STATUS_META, type Plant } from "@pflanzen-nah/shared";
import {
  ArrowRight,
  BookOpen,
  Database,
  Droplets,
  FileSearch,
  FlaskConical,
  Image as ImageIcon,
  Layers,
  Leaf,
  Scale,
  Search,
  ShieldCheck,
  Sprout,
  Sun,
  Thermometer,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PlantCard } from "../components/PlantCard";
import { SectionHeading } from "../components/SectionHeading";
import { useDataset } from "../lib/data";
import { DOCS_URL } from "../lib/env";
import { plantImageSrc } from "../lib/plant";

const PROCESS_STEPS = [
  {
    icon: Scale,
    title: "Amtliche Quellen",
    text: "AMVV, BtMG, MedCanG, KCanG und BfArM bilden die rechtliche Basis.",
  },
  {
    icon: FileSearch,
    title: "Quellen auslesen",
    text: "Jede Quelle wird abgerufen, gehasht und auf Pflanzennennungen geprüft.",
  },
  {
    icon: Layers,
    title: "Daten anreichern",
    text: "Bilder, Taxonomie, Botanik, Anbau, Klima, Phasen und Ernte kommen hinzu.",
  },
  {
    icon: BookOpen,
    title: "Nachvollziehbar darstellen",
    text: "Jede Feldgruppe ist mit Quelle, Abrufdatum und Lizenz verknüpft.",
  },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Recht & Status",
    text: "Sechs Statusklassen unterscheiden Verschreibungspflicht, BtM-Recht und kontrollierte, nicht verschreibbare Pflanzen.",
  },
  {
    icon: Leaf,
    title: "Botanischer Steckbrief",
    text: "Lebensform, Wuchs, Höhe, Verbreitung, Habitat und Winterhärte – kompakt und quellenbelegt.",
  },
  {
    icon: Thermometer,
    title: "Anbau & Klima",
    text: "Temperaturfenster, Luftfeuchtigkeit, Boden, pH-Wert, Wasser, Nährstoffe und Indoor-/Outdoor-Eignung.",
  },
  {
    icon: Sprout,
    title: "Phasen & Ernte",
    text: "Vom Keimling bis zur Samenreife: Dauer, Bedingungen und Besonderheiten jeder Phase.",
  },
  {
    icon: FlaskConical,
    title: "Wirkstoffe & Warnungen",
    text: "Charakteristische Inhaltsstoffe, Toxizität und klare Sicherheitshinweise ohne Dosierungsangaben.",
  },
  {
    icon: ImageIcon,
    title: "Bilder & Lizenzen",
    text: "Lokale WebP-Bilder aus Wikimedia Commons, inklusive Urheber, Lizenz und Dateiseite.",
  },
];

const STATUS_ORDER = [
  "prescription_only",
  "conditionally_prescription_only",
  "narcotic_prescription_only",
  "medical_prescription_only",
  "controlled_prohibited",
  "controlled_tradeable",
] as const;

function HeroPlant({
  plant,
  className,
  label,
}: {
  plant: Plant | undefined;
  className: string;
  label: string;
}) {
  const image = plant ? plantImageSrc(plant) : null;
  return (
    <figure className={`hero-plant ${className}`}>
      {image ? (
        <img
          src={image}
          alt={plant?.image?.alt ?? label}
          width={plant?.image?.width}
          height={plant?.image?.height}
          loading="eager"
          decoding="async"
        />
      ) : (
        <div className="hero-plant__placeholder" aria-hidden="true">
          <Leaf size={34} />
        </div>
      )}
      <figcaption>
        <span>{plant?.commonNameDe ?? label}</span>
        <em>{plant?.scientificName}</em>
      </figcaption>
    </figure>
  );
}

export function HomePage() {
  const { data } = useDataset();
  const find = (slug: string) => data?.plants.find((plant) => plant.slug === slug);
  const featured = [
    "atropa-belladonna",
    "papaver-somniferum",
    "digitalis-purpurea",
    "hypericum-perforatum",
  ]
    .map(find)
    .filter((plant): plant is Plant => Boolean(plant));
  const displayFeatured = featured.length > 0 ? featured : (data?.plants.slice(0, 4) ?? []);

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--pill">
              <span className="live-dot" aria-hidden="true" />
              Quellenbasiertes Pflanzenregister
            </p>
            <h1>
              Rezeptpflichtige Pflanzen.
              <span className="hero__accent"> Bis zur Quelle erklärt.</span>
            </h1>
            <p className="hero__lead">
              PflanzenNah verbindet amtliche Rechtsquellen mit Botanik, Anbau, Klima und Ernte. Für{" "}
              {data?.meta.plantCount ?? 35} regulierte Pflanzen – jede Aussage nachvollziehbar
              belegt.
            </p>
            <div className="hero__actions">
              <Link to="/pflanzen" className="button button--primary button--lg">
                Pflanzen entdecken <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/methodik" className="button button--secondary button--lg">
                <BookOpen size={17} aria-hidden="true" /> Methodik lesen
              </Link>
            </div>
            <dl className="hero__meta">
              <div>
                <dt>Amtliche Quellen</dt>
                <dd>{data?.meta.officialSourceCount ?? 9}</dd>
              </div>
              <div>
                <dt>Verschreibungspflichtig</dt>
                <dd>{data?.meta.prescriptionCount ?? 29}</dd>
              </div>
              <div>
                <dt>Entwicklungsphasen</dt>
                <dd>{data?.meta.phaseCount ?? 157}</dd>
              </div>
              <div>
                <dt>Zuletzt geprüft</dt>
                <dd>{formatDateDE(data?.meta.lastVerifiedAt)}</dd>
              </div>
            </dl>
          </div>

          <div className="hero__visual">
            <div className="hero__arch hero__arch--main">
              <HeroPlant plant={find("atropa-belladonna")} className="" label="Tollkirsche" />
            </div>
            <div className="hero__arch hero__arch--top">
              <HeroPlant plant={find("papaver-somniferum")} className="" label="Schlafmohn" />
            </div>
            <div className="hero__arch hero__arch--bottom">
              <HeroPlant plant={find("digitalis-purpurea")} className="" label="Fingerhut" />
            </div>
            <div className="hero-card">
              <span className="eyebrow">Beispielstatus</span>
              <strong>Verschreibungspflichtig</strong>
              <p>AMVV Anlage 1 · Belladonnae folium</p>
            </div>
            <div className="hero-card hero-card--source">
              <Database size={16} aria-hidden="true" />
              <span>
                <strong>{data?.meta.sourceCount ?? 148}</strong> Quellen
              </span>
            </div>
          </div>
        </div>
        <div className="container hero__ticker">
          <span className="mono">AMVV</span>
          <span className="mono">BtMG I–III</span>
          <span className="mono">MedCanG</span>
          <span className="mono">BfArM</span>
          <span className="mono">Kew POWO</span>
          <span className="mono">GBIF</span>
          <span className="mono">Wikimedia Commons</span>
        </div>
      </section>

      <section className="stats-band" aria-label="Kennzahlen">
        <div className="container stats-band__grid">
          <div>
            <strong>{data?.meta.plantCount ?? 35}</strong>
            <span>Pflanzen im Register</span>
          </div>
          <div>
            <strong>{data?.meta.prescriptionCount ?? 29}</strong>
            <span>verschreibungspflichtig</span>
          </div>
          <div>
            <strong>{data?.meta.controlledCount ?? 6}</strong>
            <span>kontrolliert, nicht verschreibbar</span>
          </div>
          <div>
            <strong>{data?.meta.officialSourceCount ?? 9}</strong>
            <span>amtliche Primärquellen</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="So funktioniert es"
            title="Von der Amtsquelle zur Pflanze"
            intro="Keine Blackbox: Die Pipeline macht sichtbar, woher eine Aussage kommt – vom Gesetzestext bis zum Bildnachweis."
          />
          <div className="process-grid">
            {PROCESS_STEPS.map((step, index) => (
              <article className="process-step" key={step.title}>
                <span className="process-step__number mono">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="process-step__icon">
                  <step.icon size={22} aria-hidden="true" />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            eyebrow="Ausgewählte Steckbriefe"
            title="Pflanzen mit Geschichte"
            intro="Von der Tollkirsche bis zum Schlafmohn: Jede Art zeigt, wie eng Botanik, Medizin und Recht miteinander verwoben sind."
            action={
              <Link to="/pflanzen" className="button button--secondary">
                Alle Pflanzen <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
          <div className="plant-grid plant-grid--featured">
            {displayFeatured.map((plant, index) => (
              <PlantCard key={plant.slug} plant={plant} priority={index < 2} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Status verstehen"
            title="Sechs Klassen, klare Grenzen"
            intro="Verschreibungspflicht und Betäubungsmittelrecht sind nicht dasselbe. PflanzenNah trennt die Begriffe konsequent."
          />
          <div className="status-legend">
            {STATUS_ORDER.map((status) => {
              const meta = LEGAL_STATUS_META[status];
              return (
                <article
                  className={`status-legend__item status-legend__item--${meta.tone}`}
                  key={status}
                >
                  <div className="status-legend__head">
                    <span className={`status-dot status-dot--${meta.tone}`} aria-hidden="true" />
                    <h3>{meta.label}</h3>
                  </div>
                  <p>{meta.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="Was drin ist"
            title="Alles Wichtige auf einen Blick"
            intro="Kein Sammelsurium: Die Daten sind strukturiert, gefiltert und für jede Pflanze gleich aufgebaut."
          />
          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <article className="feature" key={feature.title}>
                <span className="feature__icon">
                  <feature.icon size={20} aria-hidden="true" />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container scope-band">
          <div className="scope-band__copy">
            <p className="eyebrow">Scope & Abgrenzung</p>
            <h2>Warum nicht jede Pflanze mit einem Arzneistoff?</h2>
            <p>
              Aufgenommen werden Pflanzen, die im amtlichen Verzeichnis selbst genannt sind oder
              einen gelisteten Stoff enthalten. Pflanzen, aus denen zwar verschreibungspflichtige
              Arzneistoffe isoliert werden, die aber selbst nicht gelistet sind, bleiben bewusst
              draußen. Die Methodik erklärt jedes Kriterium.
            </p>
            <Link to="/methodik" className="button button--secondary">
              Kriterien im Detail <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <aside className="scope-band__aside">
            <div className="scope-stat">
              <Search size={18} aria-hidden="true" />
              <strong>4 Schritte</strong>
              <span>Quelle → Extraktion → Anreicherung → Darstellung</span>
            </div>
            <div className="scope-stat">
              <Droplets size={18} aria-hidden="true" />
              <strong>Feldbezogen</strong>
              <span>Jede Quellenzeile nennt die belegten Felder</span>
            </div>
            <div className="scope-stat">
              <Sun size={18} aria-hidden="true" />
              <strong>Transparent</strong>
              <span>Abrufdatum, Hash und Lizenz sind sichtbar</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <p className="eyebrow">Bereit?</p>
            <h2>Finde die Pflanze, die du suchst.</h2>
            <p>
              Suche nach deutschem oder wissenschaftlichem Namen, filtere nach Status, Familie,
              Lebensform und Klimazone.
            </p>
          </div>
          <div className="cta-band__actions">
            <Link to="/pflanzen" className="button button--primary button--lg">
              Zum Explorer <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a className="button button--secondary button--lg" href={DOCS_URL}>
              <BookOpen size={17} aria-hidden="true" /> Dokumentation
            </a>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container disclaimer-band">
          <Scale size={20} aria-hidden="true" />
          <p>{DISCLAIMER}</p>
        </div>
      </section>
    </>
  );
}
