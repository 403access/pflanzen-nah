import { describe, expect, it } from "bun:test";
import {
  countByStatusGroup,
  filterPlants,
  getFilterOptions,
  type PlantFilters,
  sortPlants,
} from "@pflanzen-nah/shared";
import { curatedPlants } from "./curated";

const DEFAULT: PlantFilters = {
  q: "",
  status: "prescription",
  family: "all",
  lifeForm: "all",
  indoorOutdoor: "all",
  climateZone: "all",
};

describe("curated dataset", () => {
  it("contains 35 plants with unique slugs and scientific names", () => {
    expect(curatedPlants).toHaveLength(35);
    expect(new Set(curatedPlants.map((plant) => plant.slug)).size).toBe(35);
    expect(new Set(curatedPlants.map((plant) => plant.scientificName)).size).toBe(35);
  });

  it("has 29 prescription and 6 controlled plants", () => {
    expect(countByStatusGroup(curatedPlants, "prescription")).toBe(29);
    expect(countByStatusGroup(curatedPlants, "controlled")).toBe(6);
  });

  it("gives every plant at least four phases and two sources", () => {
    for (const plant of curatedPlants) {
      expect(plant.phases.length).toBeGreaterThanOrEqual(4);
      expect(plant.sources.length).toBeGreaterThanOrEqual(2);
      expect(plant.legal.references.length).toBeGreaterThanOrEqual(1);
      expect(plant.activeCompounds.length).toBeGreaterThanOrEqual(1);
      expect(plant.warnings.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("contains the expected legal bases for selected plants", () => {
    const atropa = curatedPlants.find((plant) => plant.slug === "atropa-belladonna");
    expect(atropa?.legal.references[0]?.sourceId).toBe("amvv-anlage-1");
    const papaver = curatedPlants.find((plant) => plant.slug === "papaver-somniferum");
    expect(papaver?.legal.references[0]?.sourceId).toBe("btmg-anlage-3");
    const coca = curatedPlants.find((plant) => plant.slug === "erythroxylum-coca");
    expect(coca?.legal.references.some((ref) => ref.sourceId === "btmg-anlage-2")).toBe(true);
  });
});

describe("filtering", () => {
  it("finds the monkshood by German name", () => {
    const result = filterPlants(curatedPlants, { ...DEFAULT, q: "Eisenhut" });
    expect(result.map((plant) => plant.slug)).toEqual(["aconitum-napellus"]);
  });

  it("filters by status group", () => {
    expect(filterPlants(curatedPlants, { ...DEFAULT, status: "controlled" })).toHaveLength(6);
    expect(filterPlants(curatedPlants, { ...DEFAULT, status: "all" })).toHaveLength(35);
  });

  it("combines family and query", () => {
    const result = filterPlants(curatedPlants, {
      ...DEFAULT,
      family: "Solanaceae",
      q: "Tollkirsche",
    });
    expect(result.map((plant) => plant.slug)).toEqual(["atropa-belladonna"]);
  });

  it("treats both indoor/outdoor plants as matching either filter", () => {
    const both = curatedPlants.filter((plant) => plant.cultivation.indoorOutdoor === "both");
    expect(both.length).toBeGreaterThan(0);
    const indoor = filterPlants(curatedPlants, {
      ...DEFAULT,
      status: "all",
      indoorOutdoor: "indoor",
    });
    const outdoor = filterPlants(curatedPlants, {
      ...DEFAULT,
      status: "all",
      indoorOutdoor: "outdoor",
    });
    expect(indoor.length).toBeGreaterThan(0);
    expect(outdoor.length).toBeGreaterThan(0);
  });

  it("sorts by name and family", () => {
    const byName = sortPlants(curatedPlants, "name");
    expect(
      byName[0]?.commonNameDe.localeCompare(byName[1]?.commonNameDe ?? "", "de"),
    ).toBeLessThanOrEqual(0);
    const byFamily = sortPlants(curatedPlants, "family");
    expect(byFamily[0]?.family.localeCompare(byFamily[1]?.family ?? "", "de")).toBeLessThanOrEqual(
      0,
    );
  });

  it("builds filter options", () => {
    const options = getFilterOptions(curatedPlants);
    expect(options.families).toContain("Solanaceae");
    expect(options.lifeForms.length).toBeGreaterThan(5);
    expect(options.climateZones.length).toBeGreaterThan(3);
  });
});
