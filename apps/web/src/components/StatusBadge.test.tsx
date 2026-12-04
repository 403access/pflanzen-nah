import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBadge } from "./StatusBadge";

describe("StatusBadge", () => {
  it("renders the full German label and description", () => {
    render(<StatusBadge status="prescription_only" />);
    const badge = screen.getByText("Verschreibungspflichtig");
    expect(badge).toBeInTheDocument();
    expect(badge.parentElement).toHaveAttribute("title");
  });

  it("renders the compact label", () => {
    render(<StatusBadge status="narcotic_prescription_only" compact />);
    expect(screen.getByText("BtM Rx")).toBeInTheDocument();
  });

  it("renders controlled statuses with the lock icon", () => {
    const { container } = render(<StatusBadge status="controlled_prohibited" />);
    expect(screen.getByText("Kontrolliert – nicht verschreibbar")).toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
