import { CircleAlert, Leaf, RotateCcw, SearchX } from "lucide-react";
import type { ReactNode } from "react";

export function LoadingState({ label = "Pflanzen werden geladen …" }: { label?: string }) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <div className="loading-state__cards" aria-hidden="true">
        {["one", "two", "three", "four", "five", "six"].map((key) => (
          <div className="skeleton-card" key={key}>
            <div className="skeleton skeleton--image" />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line skeleton--short" />
          </div>
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function ErrorState({
  title = "Daten konnten nicht geladen werden",
  message,
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="state-panel state-panel--error" role="alert">
      <CircleAlert size={26} aria-hidden="true" />
      <div>
        <h2>{title}</h2>
        <p>{message ?? "Bitte prüfe die Verbindung und versuche es erneut."}</p>
        {onRetry && (
          <button type="button" className="button button--secondary" onClick={onRetry}>
            <RotateCcw size={16} aria-hidden="true" />
            Erneut versuchen
          </button>
        )}
      </div>
    </div>
  );
}

export function EmptyState({
  title = "Keine Pflanze gefunden",
  message,
  action,
}: {
  title?: string;
  message?: string;
  action?: ReactNode;
}) {
  return (
    <div className="state-panel state-panel--empty">
      <SearchX size={28} aria-hidden="true" />
      <div>
        <h2>{title}</h2>
        <p>{message ?? "Passe die Suche oder die Filter an."}</p>
        {action}
      </div>
    </div>
  );
}

export function InlineNotice({ children }: { children: ReactNode }) {
  return (
    <div className="inline-notice">
      <Leaf size={18} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
