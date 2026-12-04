import {
  formatDateDE,
  formatIndoorOutdoor,
  formatTemperatureRange,
  type Plant,
} from "@pflanzen-nah/shared";
import {
  Archive,
  ArrowLeft,
  ArrowUpRight,
  Bug,
  CalendarDays,
  Droplets,
  FlaskConical,
  Gauge,
  Globe2,
  Hand,
  HeartHandshake,
  Home,
  Leaf,
  MapPin,
  Mountain,
  MoveHorizontal,
  Package,
  Ruler,
  Scissors,
  ShieldAlert,
  Snowflake,
  Sprout,
  Sun,
  Thermometer,
  TriangleAlert,
  Waves,
  Wind,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { FactGrid, type FactItem } from "../components/FactGrid";
import { ImageCredit } from "../components/ImageCredit";
import { LegalBox } from "../components/LegalBox";
import { PhaseTimeline } from "../components/PhaseTimeline";
import { PlantCard } from "../components/PlantCard";
import { SectionHeading } from "../components/SectionHeading";
import { SourceTable, type SourceTableRow } from "../components/SourceTable";
import { ErrorState, LoadingState } from "../components/States";
import { StatusBadge } from "../components/StatusBadge";
import { type useDataset, usePlant } from "../lib/data";
import { plantImageSrc, relatedPlants } from "../lib/plant";
import { NotFoundPage } from "./NotFoundPage";

const SECTIONS = [
  { id: "ueberblick", label: "Überblick" },
  { id: "botanik", label: "Botanik" },
  { id: "anbau", label: "Anbau & Klima" },
  { id: "phasen", label: "Entwicklungsphasen" },
  { id: "ernte", label: "Ernte" },
  { id: "sicherheit", label: "Sicherheit" },
  { id: "quellen", label: "Quellen" },
];

function botanyFacts(plant: Plant): FactItem[] {
  return [
    { label: "Lebensform", value: plant.botany.lifeForm, icon: <Leaf size={17} /> },
    {
      label: "Lebenszyklus",
      value: plant.botany.lifecycle,
      icon: <Sprout size={17} />,
      wide: true,
    },
    { label: "Wuchshöhe", value: plant.botany.height, icon: <Ruler size={17} /> },
    { label: "Wuchsbreite", value: plant.botany.spread, icon: <MoveHorizontal size={17} /> },
    { label: "Wuchsgeschwindigkeit", value: plant.botany.growthRate, icon: <Gauge size={17} /> },
    { label: "Winterhärte", value: plant.botany.hardinessZone, icon: <Snowflake size={17} /> },
    { label: "Klimazone", value: plant.botany.climateZone, icon: <Globe2 size={17} /> },
    {
      label: "Verbreitung",
      value: plant.botany.nativeRange,
      icon: <MapPin size={17} />,
      wide: true,
    },
    { label: "Habitat", value: plant.botany.habitat, icon: <Mountain size={17} />, wide: true },
  ];
}

function cultivationFacts(plant: Plant): FactItem[] {
  return [
    { label: "Licht", value: plant.cultivation.light, icon: <Sun size={17} /> },
    {
      label: "Temperatur",
      value: formatTemperatureRange(plant.cultivation.temperature),
      icon: <Thermometer size={17} />,
    },
    {
      label: "Temperaturhinweis",
      value: plant.cultivation.temperature.note,
      icon: <Thermometer size={17} />,
      wide: true,
    },
    { label: "Luftfeuchtigkeit", value: plant.cultivation.humidity, icon: <Droplets size={17} /> },
    { label: "Boden", value: plant.cultivation.soil, icon: <Mountain size={17} /> },
    { label: "Boden-pH", value: plant.cultivation.soilPh, icon: <FlaskConical size={17} /> },
    { label: "Wasser", value: plant.cultivation.water, icon: <Waves size={17} /> },
    { label: "Nährstoffe", value: plant.cultivation.nutrients, icon: <Sprout size={17} /> },
    {
      label: "Standort",
      value: formatIndoorOutdoor(plant.cultivation.indoorOutdoor),
      icon: <Home size={17} />,
    },
    { label: "Vermehrung", value: plant.cultivation.propagation, icon: <Scissors size={17} /> },
    { label: "Aussaat", value: plant.cultivation.sowing, icon: <CalendarDays size={17} /> },
    { label: "Pflanzung", value: plant.cultivation.planting, icon: <Sprout size={17} /> },
    {
      label: "Pflege",
      value: plant.cultivation.care,
      icon: <HeartHandshake size={17} />,
      wide: true,
    },
    { label: "Rückschnitt", value: plant.cultivation.pruning, icon: <Scissors size={17} /> },
    { label: "Schädlinge", value: plant.cultivation.pests, icon: <Bug size={17} /> },
    { label: "Krankheiten", value: plant.cultivation.diseases, icon: <ShieldAlert size={17} /> },
  ];
}

function harvestFacts(plant: Plant): FactItem[] {
  return [
    { label: "Geerntete Teile", value: plant.harvest.parts, icon: <Scissors size={17} /> },
    { label: "Zeitpunkt", value: plant.harvest.time, icon: <CalendarDays size={17} /> },
    { label: "Methode", value: plant.harvest.method, icon: <Hand size={17} />, wide: true },
    { label: "Ertrag", value: plant.harvest.yield, icon: <Package size={17} /> },
    { label: "Trocknung", value: plant.harvest.drying, icon: <Wind size={17} /> },
    { label: "Lagerung", value: plant.harvest.storage, icon: <Archive size={17} /> },
  ];
}

function sourceRows(
  plant: Plant,
  data: NonNullable<ReturnType<typeof useDataset>["data"]>,
): SourceTableRow[] {
  const order = { official: 0, botanical: 1, image: 2, reference: 3 } as const;
  const rows: SourceTableRow[] = [];
  for (const link of plant.sources) {
    const source = data.sources.find((entry) => entry.id === link.sourceId);
    if (source) rows.push({ source, fields: link.fields, note: link.note });
  }
  return rows.sort(
    (a, b) =>
      order[a.source.kind] - order[b.source.kind] ||
      a.source.title.localeCompare(b.source.title, "de"),
  );
}

export function PlantDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, isError, error, refetch, plant } = usePlant(slug);

  if (isLoading) {
    return (
      <div className="container section">
        <LoadingState label="Steckbrief wird geladen …" />
      </div>
    );
  }
  if (isError) {
    return (
      <div className="container section">
        <ErrorState
          message={error instanceof Error ? error.message : undefined}
          onRetry={() => void refetch()}
        />
      </div>
    );
  }
  if (!data || !plant) return <NotFoundPage />;

  const image = plantImageSrc(plant);
  const related = relatedPlants(data.plants, plant);
  const rows = sourceRows(plant, data);

  return (
    <article className="plant-detail">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Start</Link>
          <span aria-hidden="true">/</span>
          <Link to="/pflanzen">Pflanzen</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{plant.commonNameDe}</span>
        </nav>

        <header className="detail-hero">
          <div className="detail-hero__copy">
            <div className="detail-hero__eyebrow">
              <StatusBadge status={plant.legal.status} />
              <span className="mono">{plant.family}</span>
            </div>
            <h1>{plant.commonNameDe}</h1>
            <p className="detail-hero__scientific">
              <em>{plant.scientificName}</em> <span>{plant.author}</span>
            </p>
            <p className="detail-hero__summary">{plant.summary}</p>
            {plant.synonyms.length > 0 && (
              <p className="detail-hero__synonyms">
                <span className="mono">Synonyme</span> {plant.synonyms.join(", ")}
              </p>
            )}
            <dl className="detail-hero__facts">
              <div>
                <dt>Lebensform</dt>
                <dd>{plant.botany.lifeForm}</dd>
              </div>
              <div>
                <dt>Wuchshöhe</dt>
                <dd>{plant.botany.height}</dd>
              </div>
              <div>
                <dt>Standort</dt>
                <dd>{formatIndoorOutdoor(plant.cultivation.indoorOutdoor)}</dd>
              </div>
              <div>
                <dt>Klimazone</dt>
                <dd>{plant.botany.climateZone}</dd>
              </div>
            </dl>
            <div className="detail-hero__actions">
              <Link to="/pflanzen" className="button button--secondary">
                <ArrowLeft size={16} aria-hidden="true" /> Zurück zum Explorer
              </Link>
              <a href="#quellen" className="button button--ghost">
                Quellen ansehen <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="detail-hero__media">
            {image ? (
              <figure className="detail-image">
                <img
                  src={image}
                  alt={plant.image?.alt ?? plant.commonNameDe}
                  width={plant.image?.width}
                  height={plant.image?.height}
                  loading="eager"
                  decoding="async"
                />
                <figcaption>
                  <ImageCredit image={plant.image} />
                </figcaption>
              </figure>
            ) : (
              <div className="detail-image detail-image--placeholder" aria-hidden="true">
                <Leaf size={40} />
              </div>
            )}
            <div className="detail-media__note">
              <span className="eyebrow">Datenstand</span>
              <p>Zuletzt geprüft am {formatDateDE(plant.updatedAt)}.</p>
              <p className="mono">{rows.length} Quellen verknüpft</p>
            </div>
          </div>
        </header>

        <LegalBox plant={plant} dataset={data} />

        <div className="detail-layout">
          <aside className="detail-aside">
            <nav className="toc" aria-label="Inhaltsverzeichnis">
              <p className="eyebrow">Auf dieser Seite</p>
              {SECTIONS.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.label}
                </a>
              ))}
            </nav>
            <div className="aside-note">
              <TriangleAlert size={18} aria-hidden="true" />
              <p>
                Keine Dosierungs-, Therapie- oder Extraktionshinweise. Bei gesundheitlichen Fragen
                ärztlichen oder apothekerlichen Rat einholen.
              </p>
            </div>
          </aside>

          <div className="detail-main">
            <section id="ueberblick" className="detail-section">
              <SectionHeading eyebrow="01 · Überblick" title="Die Pflanze im Porträt" />
              <p className="prose">{plant.botany.description}</p>
              <div className="fact-callout">
                <span className="fact-callout__label">Kurz gesagt</span>
                <p>{plant.summary}</p>
              </div>
              <div className="mini-heading">
                <h3>Besonderheiten</h3>
              </div>
              <ul className="fact-list">
                {plant.interestingFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </section>

            <section id="botanik" className="detail-section">
              <SectionHeading
                eyebrow="02 · Botanik"
                title="Steckbrief"
                intro="Taxonomie, Wuchs und natürlicher Lebensraum."
              />
              <FactGrid items={botanyFacts(plant)} columns={3} />
            </section>

            <section id="anbau" className="detail-section">
              <SectionHeading
                eyebrow="03 · Anbau & Klima"
                title="Was die Pflanze braucht"
                intro="Kultivierungsdaten aus botanischen Referenzen – keine Anbauempfehlung für kontrollierte Pflanzen."
              />
              <FactGrid items={cultivationFacts(plant)} columns={3} />
            </section>

            <section id="phasen" className="detail-section">
              <SectionHeading
                eyebrow="04 · Entwicklungsphasen"
                title="Vom Austrieb bis zur Ruhe"
                intro="Dauer und Bedingungen der einzelnen Phasen im Überblick."
              />
              <PhaseTimeline phases={plant.phases} />
            </section>

            <section id="ernte" className="detail-section">
              <SectionHeading
                eyebrow="05 · Ernte"
                title="Ernte, Trocknung und Lagerung"
                intro="Botanische Angaben; bei Arzneipflanzen nur durch Fachpersonal."
              />
              <FactGrid items={harvestFacts(plant)} columns={2} />
            </section>

            <section id="sicherheit" className="detail-section">
              <SectionHeading
                eyebrow="06 · Sicherheit"
                title="Wirkstoffe und Warnhinweise"
                intro="Keine Dosierungsangaben. Bei Verdacht auf Vergiftung immer den Notruf wählen."
              />
              <div className="compound-list">
                {plant.activeCompounds.map((compound) => (
                  <span className="compound" key={compound}>
                    <FlaskConical size={14} aria-hidden="true" /> {compound}
                  </span>
                ))}
              </div>
              <div className="warning-box">
                <div className="warning-box__head">
                  <TriangleAlert size={20} aria-hidden="true" />
                  <h3>Toxizität</h3>
                </div>
                <p>{plant.toxicity}</p>
              </div>
              <ul className="warning-list">
                {plant.warnings.map((warning) => (
                  <li key={warning}>{warning}</li>
                ))}
              </ul>
            </section>

            <section id="quellen" className="detail-section">
              <SectionHeading
                eyebrow="07 · Provenienz"
                title="Quellenmatrix"
                intro="Jede Quelle nennt die Felder, die sie belegt. Amtliche Quellen stehen zuerst."
              />
              <SourceTable rows={rows} dataset={data} />
              <p className="source-footnote">
                Hashes sind SHA-256-Kurzformen des zum Abrufzeitpunkt gespeicherten Inhalts. Die
                vollständigen Werte stehen im Quellenregister.
              </p>
            </section>

            {related.length > 0 && (
              <section className="detail-section">
                <SectionHeading
                  eyebrow="Verwandt"
                  title={`Weitere Pflanzen aus ${plant.family}`}
                  action={
                    <Link
                      to={`/pflanzen?family=${encodeURIComponent(plant.family)}`}
                      className="text-link"
                    >
                      Alle anzeigen <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  }
                />
                <div className="plant-grid plant-grid--compact">
                  {related.map((entry) => (
                    <PlantCard key={entry.slug} plant={entry} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
