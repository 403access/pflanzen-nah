import { expect, test } from "@playwright/test";

test.describe("Methodik", () => {
  test("erklärt Scope, Statusklassen und Grenzen", async ({ page }) => {
    await page.goto("/methodik");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Wie PflanzenNah zu seinen Aussagen kommt",
    );
    await expect(page.getByRole("heading", { name: "Was aufgenommen wird" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Nicht im Scope" })).toBeVisible();
    await expect(page.getByText(/Taxus/).first()).toBeVisible();
    await expect(page.getByText(/Keine Dosierung/).first()).toBeVisible();
    await expect(page.getByText(/Kein medizinischer oder rechtlicher Rat/i).first()).toBeVisible();
  });

  test("verlinkt die vollständige Dokumentation", async ({ page }) => {
    await page.goto("/methodik");
    await expect(page.getByRole("link", { name: /Vollständige Doku/ })).toBeVisible();
  });
});
