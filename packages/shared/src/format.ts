import type { IndoorOutdoor, SourceKind, SourceStatus } from "./schemas";

const dateFormatter = new Intl.DateTimeFormat("de-DE", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const dateTimeFormatter = new Intl.DateTimeFormat("de-DE", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatDateDE(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return dateFormatter.format(date);
}

export function formatDateTimeDE(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return dateTimeFormatter.format(date);
}

export function formatNumberDE(value: number): string {
  return new Intl.NumberFormat("de-DE").format(value);
}

export function formatBytes(bytes: number | null | undefined): string {
  if (bytes === null || bytes === undefined) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1).replace(".", ",")} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
}

export function shortHash(hash: string | null | undefined, length = 10): string {
  if (!hash) return "—";
  return hash.slice(0, length);
}

export function formatTemperatureRange(temperature: {
  minC: number;
  optimalMinC: number;
  optimalMaxC: number;
  maxC: number;
}): string {
  return `${formatNumberDE(temperature.minC)}–${formatNumberDE(
    temperature.maxC,
  )} °C (optimal ${formatNumberDE(temperature.optimalMinC)}–${formatNumberDE(
    temperature.optimalMaxC,
  )} °C)`;
}

export const INDOOR_OUTDOOR_LABELS: Record<IndoorOutdoor, string> = {
  indoor: "Indoor",
  outdoor: "Outdoor",
  both: "Indoor & Outdoor",
};

export function formatIndoorOutdoor(value: IndoorOutdoor): string {
  return INDOOR_OUTDOOR_LABELS[value];
}

export const SOURCE_KIND_LABELS: Record<SourceKind, string> = {
  official: "Amtliche Quelle",
  image: "Bildquelle",
  botanical: "Botanische Quelle",
  reference: "Referenz",
};

export function formatSourceKind(kind: SourceKind): string {
  return SOURCE_KIND_LABELS[kind];
}

export const SOURCE_STATUS_LABELS: Record<SourceStatus, string> = {
  read: "Gelesen",
  cached: "Aus Snapshot",
  error: "Fehler",
  pending: "Ausstehend",
};

export function formatSourceStatus(status: SourceStatus): string {
  return SOURCE_STATUS_LABELS[status];
}

export function pluralizeDE(count: number, singular: string, plural: string): string {
  return count === 1 ? singular : plural;
}
