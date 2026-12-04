import { expect, test } from "@playwright/test";

test.describe("Quellenregister", () => {
  test("zeigt amtliche Quellen mit Abrufstatus und Hash", async ({ page }) => {
    await page.goto("/quellen");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Jede Aussage hat einen Ursprung",
    );
    await expect(page.getByRole("heading", { name: /Anlage 1 AMVV/ }).first()).toBeVisible();
    await expect(page.getByText("Gelesen").first()).toBeVisible();
    await expect(page.getByText("Amtliche Grundlagen")).toBeVisible();
    await expect(page.getByText(/SHA-256/)).toBeVisible();
  });

  test("filtert ergänzende Quellen nach Typ", async ({ page }) => {
    await page.goto("/quellen");
    await page.getByRole("button", { name: /Bilder/ }).click();
    await expect(page.getByText(/von \d+ gefilterten Quellen/)).toBeVisible();
    await expect(page.getByText("Wikimedia Commons").first()).toBeVisible();
  });

  test("bietet den Quellenexport als JSON an", async ({ page }) => {
    await page.goto("/quellen");
    const link = page.getByRole("link", { name: /JSON herunterladen/ });
    await expect(link).toHaveAttribute("href", /data\/sources\.json/);
  });
});
