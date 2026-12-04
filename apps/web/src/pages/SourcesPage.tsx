import { formatDateDE, formatSourceKind, type SourceKind } from "@pflanzen-nah/shared";
import { Download, ExternalLink, FileCheck2, Fingerprint, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { PageHeader, SectionHeading } from "../components/SectionHeading";
import { SourceTable, type SourceTableRow } from "../components/SourceTable";
import { ErrorState, LoadingState } from "../components/States";
import { useDataset } from "../lib/data";
import { BASE_URL } from "../lib/env";

const KIND_FILTERS: Array<{ value: SourceKind | "all"; label: string }> = [
  { value: "all", label: "Alle ergänzenden" },
  { value: "botanical", label: "Botanik" },
  { value: "image", label: "Bilder" },
  { value: "reference", label: "Referenzen" },
];

export function SourcesPage() {
  const { data, isLoading, isError, error, refetch } = useDataset();
  const [kind, setKind] = useState<SourceKind | "all">("all");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(25);

  // Reset pagination when the filter changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: filter changes reset the visible window
  useEffect(() => {
    setVisibleCount(25);
  }, [kind, query]);

  const official = useMemo(
    () =>
      (data?.sources.filter((source) => source.kind === "official") ?? []).sort((a, b) =>
        a.title.localeCompare(b.title, "de"),
      ),
    [data],
  );
  const supplementary = useMemo(
    () => data?.sources.filter((source) => source.kind !== "official") ?? [],
    [data],
  );
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return supplementary.filter((source) => {
      if (kind !== "all" && source.kind !== kind) return false;
      if (!normalized) return true;
      return `${source.title} ${source.publisher} ${source.url}`.toLowerCase().includes(normalized);
    });
  }, [supplementary, kind, query]);

  const officialRows: SourceTableRow[] = official.map((source) => ({ source }));
  const visible = filtered.slice(0, visibleCount);
  const supplementaryRows: SourceTableRow[] = visible.map((source) => ({ source }));
  const counts = {
    botanical: supplementary.filter((source) => source.kind === "botanical").length,
    image: supplementary.filter((source) => source.kind === "image").length,
    reference: supplementary.filter((source) => source.kind === "reference").length,
    all: supplementary.length,
  };

  return (
    <>
      <PageHeader
        eyebrow="Quellenregister"
        title="Jede Aussage hat einen Ursprung"
        intro="Amtliche Rechtsquellen, botanische Referenzen und Bildnachweise werden mit Abrufdatum, Inhalts-Hash und Extraktionsstatus dokumentiert."
        aside={
          <div className="page-header__stat-card">
            <span className="eyebrow">Register</span>
            <div className="stat-card__row">
              <strong>{data?.meta.officialSourceCount ?? "—"}</strong>
              <span>amtliche Quellen</span>
            </div>
            <div className="stat-card__row">
              <strong>{data ? data.meta.sourceCount - data.meta.officialSourceCount : "—"}</strong>
              <span>ergänzende Quellen</span>
            </div>
            <div className="stat-card__row">
              <strong>{data?.meta.sourceCount ?? "—"}</strong>
              <span>Quellen gesamt</span>
            </div>
            <a
              className="button button--secondary button--sm"
              href={`${BASE_URL}data/sources.json`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={15} aria-hidden="true" /> JSON herunterladen
            </a>
          </div>
        }
      />

      {isLoading && (
        <div className="container section">
          <LoadingState label="Quellen werden geladen …" />
        </div>
      )}
      {isError && (
        <div className="container section">
          <ErrorState
            message={error instanceof Error ? error.message : undefined}
            onRetry={() => void refetch()}
          />
        </div>
      )}

      {data && (
        <>
          <section className="section section--tight">
            <div className="container">
              <SectionHeading
                eyebrow="01 · Amtliche Grundlagen"
                title="Gesetze und Behörden"
                intro="Diese Quellen definieren den Rechtsstatus. Sie werden bei jedem Datenlauf tatsächlich abgerufen und geprüft."
              />
              <div className="source-cards">
                {official.map((source) => (
                  <article className="source-card" key={source.id}>
                    <div className="source-card__head">
                      <span className="kind-pill kind-pill--official">
                        <FileCheck2 size={13} aria-hidden="true" /> {formatSourceKind(source.kind)}
                      </span>
                      <span className={`source-status source-status--${source.status}`}>
                        {source.status === "read" ? "Gelesen" : source.status}
                      </span>
                    </div>
                    <h3>
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        {source.title} <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </h3>
                    <p className="source-card__publisher">{source.publisher}</p>
                    <p>{source.description}</p>
                    <dl className="source-card__meta">
                      <div>
                        <dt>Abruf</dt>
                        <dd>{formatDateDE(source.retrievedAt)}</dd>
                      </div>
                      <div>
                        <dt>Umfang</dt>
                        <dd>
                          {source.charCount
                            ? `${source.charCount.toLocaleString("de-DE")} Zeichen`
                            : "—"}
                        </dd>
                      </div>
                      <div>
                        <dt>Nennungen</dt>
                        <dd>{source.mentions.length}</dd>
                      </div>
                      <div>
                        <dt>Hash</dt>
                        <dd>
                          <code className="hash" title={source.contentHash ?? undefined}>
                            {source.contentHash?.slice(0, 12) ?? "—"}…
                          </code>
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
              <div className="source-note">
                <Fingerprint size={18} aria-hidden="true" />
                <p>
                  Der SHA-256-Hash wird über den normalisierten Quellentext gebildet. Ändert sich
                  die amtliche Seite, ändert sich der Hash – so werden Aktualisierungen sichtbar.
                </p>
              </div>
              <div className="table-spacer">
                <SourceTable rows={officialRows} dataset={data} showMentions />
              </div>
            </div>
          </section>

          <section className="section section--tinted">
            <div className="container">
              <SectionHeading
                eyebrow="02 · Ergänzende Quellen"
                title="Botanik, Bilder und Referenzen"
                intro={`${supplementary.length} Quellen liefern Taxonomie, Verbreitung, Kultivierung und Bildnachweise.`}
              />
              <div className="source-toolbar">
                <div className="search-field">
                  <Search size={18} aria-hidden="true" />
                  <label className="sr-only" htmlFor="source-search">
                    Quellen durchsuchen
                  </label>
                  <input
                    id="source-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Quellen durchsuchen …"
                  />
                </div>
                <fieldset className="kind-tabs">
                  <legend className="sr-only">Quellentyp</legend>
                  {KIND_FILTERS.map((filter) => (
                    <button
                      key={filter.value}
                      type="button"
                      className={`kind-tab ${kind === filter.value ? "is-active" : ""}`}
                      aria-pressed={kind === filter.value}
                      onClick={() => setKind(filter.value)}
                    >
                      {filter.label}
                      <span>{counts[filter.value as keyof typeof counts]}</span>
                    </button>
                  ))}
                </fieldset>
              </div>
              <p className="muted source-count">
                {Math.min(visibleCount, filtered.length)} von {filtered.length} gefilterten Quellen
                {filtered.length !== supplementary.length
                  ? ` (${supplementary.length} insgesamt)`
                  : ""}
              </p>
              <SourceTable rows={supplementaryRows} dataset={data} showMentions />
              {visibleCount < filtered.length && (
                <div className="load-more">
                  <button
                    type="button"
                    className="button button--secondary"
                    onClick={() => setVisibleCount((count) => count + 25)}
                  >
                    Weitere 25 Quellen anzeigen
                  </button>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </>
  );
}
