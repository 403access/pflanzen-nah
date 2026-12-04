import {
  type Dataset,
  formatDateDE,
  formatSourceKind,
  formatSourceStatus,
  SOURCE_STATUS_LABELS,
  type Source,
  shortHash,
} from "@pflanzen-nah/shared";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { fieldLabel, sourceMentions } from "../lib/plant";

export interface SourceTableRow {
  source: Source;
  fields?: string[];
  note?: string;
}

export function SourceTable({
  rows,
  dataset,
  showMentions = false,
}: {
  rows: SourceTableRow[];
  dataset: Dataset;
  showMentions?: boolean;
}) {
  if (rows.length === 0) {
    return <p className="muted">Keine Quellen hinterlegt.</p>;
  }
  return (
    <div className="table-wrap">
      <table className="source-table">
        <caption className="sr-only">Quellen mit Typ, Feldern, Status und Abrufdatum</caption>
        <thead>
          <tr>
            <th scope="col">Quelle</th>
            <th scope="col">Typ</th>
            {!showMentions && <th scope="col">Belegt</th>}
            {showMentions && <th scope="col">Nennt</th>}
            <th scope="col">Status</th>
            <th scope="col">Abruf</th>
            <th scope="col">Hash</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ source, fields, note }) => (
            <tr key={source.id}>
              <td>
                <div className="source-table__title">
                  <a href={source.url} target="_blank" rel="noopener noreferrer">
                    {source.title}
                  </a>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </div>
                <p className="source-table__publisher">{source.publisher}</p>
                {note && <p className="source-table__note">{note}</p>}
              </td>
              <td>
                <span className={`kind-pill kind-pill--${source.kind}`}>
                  {formatSourceKind(source.kind)}
                </span>
              </td>
              {!showMentions && (
                <td>
                  <div className="field-chips">
                    {(fields ?? []).map((field) => (
                      <span className="field-chip" key={field}>
                        {fieldLabel(field)}
                      </span>
                    ))}
                    {(!fields || fields.length === 0) && <span className="muted">—</span>}
                  </div>
                </td>
              )}
              {showMentions && (
                <td>
                  {source.mentions.length > 0 ? (
                    <div className="field-chips">
                      {sourceMentions(dataset, source).map((plant) => (
                        <Link
                          className="field-chip"
                          key={plant.slug}
                          to={`/pflanzen/${plant.slug}`}
                        >
                          {plant.commonNameDe}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <span className="muted">—</span>
                  )}
                </td>
              )}
              <td>
                <span
                  className={`source-status source-status--${source.status}`}
                  title={
                    source.status === "error"
                      ? (source.error ?? "Quelle konnte nicht gelesen werden")
                      : SOURCE_STATUS_LABELS[source.status]
                  }
                >
                  {formatSourceStatus(source.status)}
                </span>
                {source.httpStatus && (
                  <span className="source-table__http">HTTP {source.httpStatus}</span>
                )}
              </td>
              <td className="nowrap">{formatDateDE(source.retrievedAt)}</td>
              <td>
                <code className="hash" title={source.contentHash ?? undefined}>
                  {shortHash(source.contentHash)}
                </code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SourceLink({ url, label }: { url: string; label: string }) {
  return (
    <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">
      {label} <ExternalLink size={13} aria-hidden="true" />
    </a>
  );
}
