import { expect, test } from "@playwright/test";

test.describe("Startseite", () => {
  test("zeigt Positionierung, Kennzahlen und Quellen", async ({ page }) => {
    await page.goto("/");
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toContainText("Rezeptpflichtige Pflanzen");
    await expect(page.getByText("35", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("9", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("AMVV", { exact: true }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /Pflanzen entdecken/ }).first()).toBeVisible();
    await expect(page.getByText(/Kein medizinischer oder rechtlicher Rat/).first()).toBeVisible();
  });

  test("führt vom Hero in den Explorer", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("link", { name: /Pflanzen entdecken/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/pflanzen/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Regulierte Pflanzen");
  });

  test("zeigt die Prozessschritte und Statuslegende", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Von der Amtsquelle zur Pflanze" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Sechs Klassen, klare Grenzen" })).toBeVisible();
    await expect(page.getByText("BtM-verschreibungspflichtig").first()).toBeVisible();
  });
});
