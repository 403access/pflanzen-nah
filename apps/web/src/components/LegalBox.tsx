import { type Dataset, LEGAL_STATUS_META, type Plant } from "@pflanzen-nah/shared";
import { ArrowUpRight, FileCheck2, Scale } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

export function LegalBox({ plant, dataset }: { plant: Plant; dataset: Dataset }) {
  const meta = LEGAL_STATUS_META[plant.legal.status];
  return (
    <section className={`legal-box legal-box--${meta.tone}`} aria-labelledby="recht-status">
      <div className="legal-box__head">
        <div>
          <p className="eyebrow">
            <Scale size={14} aria-hidden="true" /> Rechtliche Einordnung
          </p>
          <h2 id="recht-status">{meta.label}</h2>
        </div>
        <StatusBadge status={plant.legal.status} />
      </div>
      <p className="legal-box__lead">{meta.description}</p>
      <p>{plant.legal.notes}</p>

      <div className="legal-box__references">
        {plant.legal.references.map((reference) => {
          const source = dataset.sources.find((entry) => entry.id === reference.sourceId);
          return (
            <article
              className="legal-reference"
              key={`${reference.sourceId}-${reference.provision}-${reference.excerpt.slice(0, 24)}`}
            >
              <div className="legal-reference__head">
                <span className="legal-reference__instrument">
                  <FileCheck2 size={15} aria-hidden="true" />
                  {reference.instrument} · {reference.provision}
                </span>
                {source && (
                  <a
                    className="text-link"
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Amtliche Fassung <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
              <blockquote>{reference.excerpt}</blockquote>
              <p>{reference.note}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
