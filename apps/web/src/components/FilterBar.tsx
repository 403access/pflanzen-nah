import {
  countActiveFilters,
  DEFAULT_FILTERS,
  type FilterOptions,
  formatIndoorOutdoor,
  LEGAL_STATUS_META,
  type PlantFilters,
  type PlantSort,
  type StatusFilter,
} from "@pflanzen-nah/shared";
import { Search, SlidersHorizontal, X } from "lucide-react";

const STATUS_TABS: Array<{
  value: StatusFilter;
  label: string;
  countKey: "prescription" | "controlled" | "all";
}> = [
  { value: "prescription", label: "Verschreibungspflichtig", countKey: "prescription" },
  { value: "controlled", label: "Kontrolliert", countKey: "controlled" },
  { value: "all", label: "Alle", countKey: "all" },
];

export function FilterBar({
  filters,
  options,
  counts,
  sort,
  resultCount,
  onFiltersChange,
  onSortChange,
  onReset,
}: {
  filters: PlantFilters;
  options: FilterOptions;
  counts: { prescription: number; controlled: number; all: number };
  sort: PlantSort;
  resultCount: number;
  onFiltersChange: (filters: PlantFilters) => void;
  onSortChange: (sort: PlantSort) => void;
  onReset: () => void;
}) {
  const activeCount = countActiveFilters(filters);
  const statusLabel =
    filters.status === "all"
      ? "Alle Status"
      : filters.status === "prescription" || filters.status === "controlled"
        ? filters.status === "prescription"
          ? "Verschreibungspflichtig"
          : "Kontrolliert"
        : LEGAL_STATUS_META[filters.status].label;

  return (
    <section className="filter-bar" aria-label="Pflanzen filtern">
      <div className="filter-bar__top">
        <div className="search-field">
          <Search size={18} aria-hidden="true" />
          <label className="sr-only" htmlFor="plant-search">
            Pflanzen durchsuchen
          </label>
          <input
            id="plant-search"
            type="search"
            value={filters.q}
            onChange={(event) => onFiltersChange({ ...filters, q: event.target.value })}
            placeholder="Suche nach Name, Familie oder Wirkstoff …"
            autoComplete="off"
          />
          {filters.q && (
            <button
              type="button"
              className="search-field__clear"
              onClick={() => onFiltersChange({ ...filters, q: "" })}
              aria-label="Suche leeren"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="filter-bar__sort">
          <label htmlFor="plant-sort" className="mono">
            Sortieren
          </label>
          <select
            id="plant-sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value as PlantSort)}
          >
            <option value="name">Name A–Z</option>
            <option value="family">Familie</option>
            <option value="status">Status</option>
          </select>
        </div>
      </div>

      <fieldset className="status-tabs">
        <legend className="sr-only">Statusgruppe</legend>
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            className={`status-tab ${filters.status === tab.value ? "is-active" : ""}`}
            aria-pressed={filters.status === tab.value}
            onClick={() => onFiltersChange({ ...filters, status: tab.value })}
          >
            {tab.label}
            <span className="status-tab__count">{counts[tab.countKey]}</span>
          </button>
        ))}
      </fieldset>

      <div className="filter-bar__details">
        <div className="filter-bar__details-title">
          <SlidersHorizontal size={16} aria-hidden="true" />
          <span>Detailfilter</span>
        </div>
        <div className="filter-controls">
          <label>
            <span>Familie</span>
            <select
              value={filters.family}
              onChange={(event) => onFiltersChange({ ...filters, family: event.target.value })}
            >
              <option value="all">Alle Familien</option>
              {options.families.map((family) => (
                <option value={family} key={family}>
                  {family}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Lebensform</span>
            <select
              value={filters.lifeForm}
              onChange={(event) => onFiltersChange({ ...filters, lifeForm: event.target.value })}
            >
              <option value="all">Alle Lebensformen</option>
              {options.lifeForms.map((lifeForm) => (
                <option value={lifeForm} key={lifeForm}>
                  {lifeForm}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Standort</span>
            <select
              value={filters.indoorOutdoor}
              onChange={(event) =>
                onFiltersChange({
                  ...filters,
                  indoorOutdoor: event.target.value as PlantFilters["indoorOutdoor"],
                })
              }
            >
              <option value="all">Indoor & Outdoor</option>
              <option value="indoor">Indoor</option>
              <option value="outdoor">Outdoor</option>
              <option value="both">Beides</option>
            </select>
          </label>
          <label>
            <span>Klimazone</span>
            <select
              value={filters.climateZone}
              onChange={(event) => onFiltersChange({ ...filters, climateZone: event.target.value })}
            >
              <option value="all">Alle Klimazonen</option>
              {options.climateZones.map((zone) => (
                <option value={zone} key={zone}>
                  {zone}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="filter-bar__footer">
        <p className="filter-bar__result" aria-live="polite">
          <strong>{resultCount}</strong> {resultCount === 1 ? "Pflanze" : "Pflanzen"} gefunden
        </p>
        <div className="filter-chips">
          {filters.q && (
            <button
              type="button"
              className="filter-chip"
              onClick={() => onFiltersChange({ ...filters, q: "" })}
            >
              „{filters.q}“ <X size={13} aria-hidden="true" />
            </button>
          )}
          {filters.status !== DEFAULT_FILTERS.status && (
            <button
              type="button"
              className="filter-chip"
              onClick={() => onFiltersChange({ ...filters, status: DEFAULT_FILTERS.status })}
            >
              {statusLabel} <X size={13} aria-hidden="true" />
            </button>
          )}
          {filters.family !== "all" && (
            <button
              type="button"
              className="filter-chip"
              onClick={() => onFiltersChange({ ...filters, family: "all" })}
            >
              {filters.family} <X size={13} aria-hidden="true" />
            </button>
          )}
          {filters.lifeForm !== "all" && (
            <button
              type="button"
              className="filter-chip"
              onClick={() => onFiltersChange({ ...filters, lifeForm: "all" })}
            >
              {filters.lifeForm} <X size={13} aria-hidden="true" />
            </button>
          )}
          {filters.indoorOutdoor !== "all" && (
            <button
              type="button"
              className="filter-chip"
              onClick={() => onFiltersChange({ ...filters, indoorOutdoor: "all" })}
            >
              {formatIndoorOutdoor(filters.indoorOutdoor)} <X size={13} aria-hidden="true" />
            </button>
          )}
          {filters.climateZone !== "all" && (
            <button
              type="button"
              className="filter-chip"
              onClick={() => onFiltersChange({ ...filters, climateZone: "all" })}
            >
              {filters.climateZone} <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>
        {activeCount > 0 && (
          <button type="button" className="button button--ghost button--sm" onClick={onReset}>
            Alles zurücksetzen
          </button>
        )}
      </div>
    </section>
  );
}
