import { describe, expect, it } from "bun:test";
import {
  countActiveFilters,
  DEFAULT_FILTERS,
  filtersToSearchParams,
  normalizeSearch,
  parseFilters,
} from "./filter";
import { formatDateDE, formatSourceKind, formatTemperatureRange, shortHash } from "./format";
import { getStatusGroup, isPrescriptionStatus, LEGAL_STATUS_META } from "./status";

describe("status metadata", () => {
  it("covers all six legal statuses", () => {
    expect(Object.keys(LEGAL_STATUS_META)).toHaveLength(6);
    expect(getStatusGroup("prescription_only")).toBe("prescription");
    expect(getStatusGroup("controlled_prohibited")).toBe("controlled");
    expect(isPrescriptionStatus("medical_prescription_only")).toBe(true);
    expect(isPrescriptionStatus("controlled_tradeable")).toBe(false);
  });
});

describe("search normalization", () => {
  it("normalizes umlauts, case and punctuation", () => {
    expect(normalizeSearch("Schwarze Tollkirsche")).toBe("schwarze tollkirsche");
    expect(normalizeSearch("Aconitum napellus")).toBe("aconitum napellus");
    expect(normalizeSearch("Weißer Germer")).toBe("weisser germer");
    expect(normalizeSearch("  Bilsenkraut  ")).toBe("bilsenkraut");
  });
});

describe("URL filter parsing", () => {
  it("uses prescription-only as default status", () => {
    expect(parseFilters(new URLSearchParams()).status).toBe("prescription");
  });

  it("parses valid filters and ignores invalid values", () => {
    const filters = parseFilters(
      new URLSearchParams(
        "q=Tollkirsche&status=controlled&family=Solanaceae&lifeForm=Staude&indoorOutdoor=indoor&climateZone=Gemäßigt",
      ),
    );
    expect(filters.q).toBe("Tollkirsche");
    expect(filters.status).toBe("controlled");
    expect(filters.family).toBe("Solanaceae");
    expect(filters.lifeForm).toBe("Staude");
    expect(filters.indoorOutdoor).toBe("indoor");
    expect(filters.climateZone).toBe("Gemäßigt");

    const invalid = parseFilters(new URLSearchParams("status=nope&indoorOutdoor=nope"));
    expect(invalid.status).toBe("prescription");
    expect(invalid.indoorOutdoor).toBe("all");
  });

  it("serializes only non-default filters", () => {
    const params = filtersToSearchParams({ ...DEFAULT_FILTERS, q: "Eisenhut" });
    expect(params.toString()).toBe("q=Eisenhut");
    expect(filtersToSearchParams(DEFAULT_FILTERS).toString()).toBe("");
  });

  it("counts active filters", () => {
    expect(countActiveFilters(DEFAULT_FILTERS)).toBe(0);
    expect(
      countActiveFilters({ ...DEFAULT_FILTERS, q: "x", family: "Solanaceae", status: "all" }),
    ).toBe(3);
  });
});

describe("formatting", () => {
  it("formats dates and hashes", () => {
    expect(formatDateDE("2026-12-04")).toContain("2026");
    expect(formatDateDE(null)).toBe("—");
    expect(shortHash("abcdef0123456789", 6)).toBe("abcdef");
    expect(shortHash(null)).toBe("—");
    expect(formatSourceKind("official")).toBe("Amtliche Quelle");
  });

  it("formats temperature ranges", () => {
    expect(
      formatTemperatureRange({ minC: -15, optimalMinC: 12, optimalMaxC: 22, maxC: 28 }),
    ).toContain("°C");
  });
});
