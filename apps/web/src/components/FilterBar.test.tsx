import { DEFAULT_FILTERS, type PlantFilters } from "@pflanzen-nah/shared";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { FilterBar } from "./FilterBar";

const OPTIONS = {
  families: ["Solanaceae", "Papaveraceae"],
  lifeForms: ["Staude", "Einjährige krautige Pflanze"],
  climateZones: ["Gemäßigt", "Mediterran"],
};

function StatefulFilterBar({
  initial = DEFAULT_FILTERS,
  onChange,
  resultCount = 29,
}: {
  initial?: PlantFilters;
  onChange: (filters: PlantFilters) => void;
  resultCount?: number;
}) {
  const [filters, setFilters] = useState(initial);
  return (
    <FilterBar
      filters={filters}
      options={OPTIONS}
      counts={{ prescription: 29, controlled: 6, all: 35 }}
      sort="name"
      resultCount={resultCount}
      onFiltersChange={(next) => {
        setFilters(next);
        onChange(next);
      }}
      onSortChange={() => undefined}
      onReset={() => {
        setFilters(DEFAULT_FILTERS);
        onChange(DEFAULT_FILTERS);
      }}
    />
  );
}

function renderBar(initial?: PlantFilters, resultCount?: number) {
  const onChange = vi.fn();
  render(<StatefulFilterBar initial={initial} onChange={onChange} resultCount={resultCount} />);
  return { onChange };
}

describe("FilterBar", () => {
  it("updates the query", async () => {
    const user = userEvent.setup();
    const { onChange } = renderBar();
    await user.type(screen.getByLabelText("Pflanzen durchsuchen"), "Eisenhut");
    expect(onChange).toHaveBeenCalled();
    expect(onChange.mock.calls.at(-1)?.[0].q).toBe("Eisenhut");
  });

  it("switches the status group", async () => {
    const user = userEvent.setup();
    const { onChange } = renderBar();
    await user.click(screen.getByRole("button", { name: /Kontrolliert/ }));
    expect(onChange.mock.calls.at(-1)?.[0].status).toBe("controlled");
  });

  it("shows active filters and resets", async () => {
    const user = userEvent.setup();
    const { onChange } = renderBar(
      { ...DEFAULT_FILTERS, q: "Tollkirsche", family: "Solanaceae" },
      1,
    );
    expect(screen.getByText(/Tollkirsche/)).toBeInTheDocument();
    expect(screen.getAllByText("Solanaceae").length).toBeGreaterThan(0);
    await user.click(screen.getByRole("button", { name: "Alles zurücksetzen" }));
    expect(onChange.mock.calls.at(-1)?.[0]).toEqual(DEFAULT_FILTERS);
  });

  it("renders all status counts", () => {
    renderBar();
    expect(screen.getByRole("button", { name: /Verschreibungspflichtig/ })).toHaveTextContent("29");
    expect(screen.getByRole("button", { name: /Kontrolliert/ })).toHaveTextContent("6");
    expect(screen.getByRole("button", { name: /^Alle/ })).toHaveTextContent("35");
  });
});
