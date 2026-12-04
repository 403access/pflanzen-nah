import type { IndoorOutdoor, LegalStatus, Plant, StatusGroup } from "./schemas";
import { getStatusGroup } from "./status";

export type StatusFilter = "all" | StatusGroup | LegalStatus;
export type PlantSort = "name" | "family" | "status";
export type IndoorOutdoorFilter = "all" | IndoorOutdoor;

export interface PlantFilters {
  q: string;
  status: StatusFilter;
  family: string;
  lifeForm: string;
  indoorOutdoor: IndoorOutdoorFilter;
  climateZone: string;
}

export const DEFAULT_FILTERS: PlantFilters = {
  q: "",
  status: "prescription",
  family: "all",
  lifeForm: "all",
  indoorOutdoor: "all",
  climateZone: "all",
};

const LEGAL_STATUS_VALUES = new Set<string>([
  "prescription_only",
  "conditionally_prescription_only",
  "narcotic_prescription_only",
  "medical_prescription_only",
  "controlled_prohibited",
  "controlled_tradeable",
]);

const STATUS_VALUES = new Set<string>(["all", "prescription", "controlled"]);

export function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function searchHaystack(plant: Plant): string {
  return normalizeSearch(
    [
      plant.commonNameDe,
      plant.commonNameEn,
      plant.scientificName,
      plant.genus,
      plant.family,
      plant.synonyms.join(" "),
      plant.activeCompounds.join(" "),
      plant.summary,
      plant.botany.lifeForm,
      plant.botany.nativeRange,
    ].join(" "),
  );
}

export function matchesQuery(plant: Plant, query: string): boolean {
  const normalized = normalizeSearch(query);
  if (!normalized) return true;
  const haystack = searchHaystack(plant);
  return normalized.split(" ").every((token) => haystack.includes(token));
}

export function matchesStatus(plant: Plant, status: StatusFilter): boolean {
  if (status === "all") return true;
  if (status === "prescription" || status === "controlled") {
    return getStatusGroup(plant.legal.status) === status;
  }
  return plant.legal.status === status;
}

export function matchesIndoorOutdoor(plant: Plant, filter: IndoorOutdoorFilter): boolean {
  if (filter === "all") return true;
  return plant.cultivation.indoorOutdoor === filter || plant.cultivation.indoorOutdoor === "both";
}

export function filterPlants(plants: Plant[], filters: PlantFilters): Plant[] {
  return plants.filter((plant) => {
    if (!matchesQuery(plant, filters.q)) return false;
    if (!matchesStatus(plant, filters.status)) return false;
    if (filters.family !== "all" && plant.family !== filters.family) return false;
    if (filters.lifeForm !== "all" && plant.botany.lifeForm !== filters.lifeForm) return false;
    if (!matchesIndoorOutdoor(plant, filters.indoorOutdoor)) return false;
    if (filters.climateZone !== "all" && plant.botany.climateZone !== filters.climateZone) {
      return false;
    }
    return true;
  });
}

export function sortPlants(plants: Plant[], sort: PlantSort): Plant[] {
  const copy = [...plants];
  if (sort === "family") {
    return copy.sort(
      (a, b) =>
        a.family.localeCompare(b.family, "de") ||
        a.scientificName.localeCompare(b.scientificName, "de"),
    );
  }
  if (sort === "status") {
    return copy.sort(
      (a, b) =>
        a.legal.status.localeCompare(b.legal.status, "de") ||
        a.scientificName.localeCompare(b.scientificName, "de"),
    );
  }
  return copy.sort(
    (a, b) =>
      a.commonNameDe.localeCompare(b.commonNameDe, "de") ||
      a.scientificName.localeCompare(b.scientificName, "de"),
  );
}

export interface FilterOptions {
  families: string[];
  lifeForms: string[];
  climateZones: string[];
}

function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b, "de"));
}

export function getFilterOptions(plants: Plant[]): FilterOptions {
  return {
    families: uniqueSorted(plants.map((plant) => plant.family)),
    lifeForms: uniqueSorted(plants.map((plant) => plant.botany.lifeForm)),
    climateZones: uniqueSorted(plants.map((plant) => plant.botany.climateZone)),
  };
}

export function countByStatusGroup(plants: Plant[], group: StatusGroup): number {
  return plants.filter((plant) => getStatusGroup(plant.legal.status) === group).length;
}

export function parseFilters(params: URLSearchParams): PlantFilters {
  const status = params.get("status") ?? DEFAULT_FILTERS.status;
  const indoorOutdoor = params.get("indoorOutdoor") ?? DEFAULT_FILTERS.indoorOutdoor;
  const validStatus =
    STATUS_VALUES.has(status) || LEGAL_STATUS_VALUES.has(status)
      ? (status as StatusFilter)
      : DEFAULT_FILTERS.status;
  return {
    q: params.get("q") ?? DEFAULT_FILTERS.q,
    status: validStatus,
    family: params.get("family") ?? DEFAULT_FILTERS.family,
    lifeForm: params.get("lifeForm") ?? DEFAULT_FILTERS.lifeForm,
    indoorOutdoor:
      indoorOutdoor === "indoor" || indoorOutdoor === "outdoor" || indoorOutdoor === "both"
        ? indoorOutdoor
        : DEFAULT_FILTERS.indoorOutdoor,
    climateZone: params.get("climateZone") ?? DEFAULT_FILTERS.climateZone,
  };
}

export function filtersToSearchParams(filters: PlantFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.status !== DEFAULT_FILTERS.status) params.set("status", filters.status);
  if (filters.family !== DEFAULT_FILTERS.family) params.set("family", filters.family);
  if (filters.lifeForm !== DEFAULT_FILTERS.lifeForm) params.set("lifeForm", filters.lifeForm);
  if (filters.indoorOutdoor !== DEFAULT_FILTERS.indoorOutdoor) {
    params.set("indoorOutdoor", filters.indoorOutdoor);
  }
  if (filters.climateZone !== DEFAULT_FILTERS.climateZone) {
    params.set("climateZone", filters.climateZone);
  }
  return params;
}

export function countActiveFilters(filters: PlantFilters): number {
  let count = 0;
  if (filters.q.trim()) count += 1;
  if (filters.status !== DEFAULT_FILTERS.status) count += 1;
  if (filters.family !== DEFAULT_FILTERS.family) count += 1;
  if (filters.lifeForm !== DEFAULT_FILTERS.lifeForm) count += 1;
  if (filters.indoorOutdoor !== DEFAULT_FILTERS.indoorOutdoor) count += 1;
  if (filters.climateZone !== DEFAULT_FILTERS.climateZone) count += 1;
  return count;
}

export function hasActiveFilters(filters: PlantFilters): boolean {
  return countActiveFilters(filters) > 0;
}
