import {
  countByStatusGroup,
  DEFAULT_FILTERS,
  filterPlants,
  filtersToSearchParams,
  getFilterOptions,
  type PlantFilters,
  type PlantSort,
  parseFilters,
  sortPlants,
} from "@pflanzen-nah/shared";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FilterBar } from "../components/FilterBar";
import { PlantCard } from "../components/PlantCard";
import { PageHeader } from "../components/SectionHeading";
import { EmptyState, ErrorState, LoadingState } from "../components/States";
import { useDataset } from "../lib/data";

export function ExplorerPage() {
  const { data, isLoading, isError, error, refetch } = useDataset();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState<PlantSort>("name");
  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);

  const updateFilters = (next: PlantFilters) => {
    setSearchParams(filtersToSearchParams(next), { replace: true });
  };

  const options = useMemo(
    () =>
      data ? getFilterOptions(data.plants) : { families: [], lifeForms: [], climateZones: [] },
    [data],
  );
  const filtered = useMemo(
    () => (data ? sortPlants(filterPlants(data.plants, filters), sort) : []),
    [data, filters, sort],
  );

  const counts = data
    ? {
        prescription: countByStatusGroup(data.plants, "prescription"),
        controlled: countByStatusGroup(data.plants, "controlled"),
        all: data.plants.length,
      }
    : { prescription: 0, controlled: 0, all: 0 };

  return (
    <>
      <PageHeader
        eyebrow="Pflanzenregister"
        title="Regulierte Pflanzen von A bis Z"
        intro="Suche nach Name, Familie oder Wirkstoff. Jeder Steckbrief verbindet den amtlichen Rechtsstatus mit Botanik, Anbau, Klima, Entwicklungsphasen und Ernte."
        aside={
          <div className="page-header__stat-card">
            <span className="eyebrow">Datenbasis</span>
            <div className="stat-card__row">
              <strong>{data?.meta.plantCount ?? "—"}</strong>
              <span>Pflanzen</span>
            </div>
            <div className="stat-card__row">
              <strong>{data?.meta.officialSourceCount ?? "—"}</strong>
              <span>amtliche Quellen</span>
            </div>
            <div className="stat-card__row">
              <strong>{data?.meta.phaseCount ?? "—"}</strong>
              <span>Entwicklungsphasen</span>
            </div>
            <p className="mono">Stand {data?.meta.lastVerifiedAt ?? "—"}</p>
          </div>
        }
      >
        <p className="page-header__note">
          Die Standardansicht zeigt die verschreibungspflichtige Gruppe. Kontrollierte, nicht
          verschreibbare Pflanzen lassen sich über den Tab „Kontrolliert“ einblenden.
        </p>
      </PageHeader>

      <section className="section section--tight">
        <div className="container">
          <FilterBar
            filters={filters}
            options={options}
            counts={counts}
            sort={sort}
            resultCount={filtered.length}
            onFiltersChange={updateFilters}
            onSortChange={setSort}
            onReset={() => updateFilters(DEFAULT_FILTERS)}
          />

          {isLoading && <LoadingState />}
          {isError && (
            <ErrorState
              message={error instanceof Error ? error.message : undefined}
              onRetry={() => void refetch()}
            />
          )}
          {data && filtered.length === 0 && (
            <EmptyState
              action={
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => updateFilters(DEFAULT_FILTERS)}
                >
                  Filter zurücksetzen
                </button>
              }
            />
          )}
          {data && filtered.length > 0 && (
            <div className="plant-grid">
              {filtered.map((plant, index) => (
                <PlantCard key={plant.slug} plant={plant} priority={index < 4} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
