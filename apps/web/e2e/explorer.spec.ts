import { expect, test } from "@playwright/test";

test.describe("Pflanzen-Explorer", () => {
  test("zeigt standardmäßig die verschreibungspflichtige Gruppe", async ({ page }) => {
    await page.goto("/pflanzen");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Regulierte Pflanzen");
    await expect(page.locator(".plant-card")).toHaveCount(29);
    await expect(page.getByRole("button", { name: /Verschreibungspflichtig/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  test("sucht nach deutschem Namen und aktualisiert die URL", async ({ page }) => {
    await page.goto("/pflanzen");
    await page.getByLabel("Pflanzen durchsuchen").fill("Eisenhut");
    await expect(page).toHaveURL(/q=Eisenhut/i);
    await expect(page.locator(".plant-card")).toHaveCount(1);
    await expect(
      page.getByRole("link", { name: "Blauer Eisenhut – Aconitum napellus" }),
    ).toBeVisible();
  });

  test("filtert kontrollierte Pflanzen", async ({ page }) => {
    await page.goto("/pflanzen");
    await page.getByRole("button", { name: /Kontrolliert/ }).click();
    await expect(page).toHaveURL(/status=controlled/);
    await expect(page.locator(".plant-card")).toHaveCount(6);
    await expect(page.getByRole("link", { name: /Cocastrauch/ }).first()).toBeVisible();
  });

  test("kombiniert Familie und Suchbegriff", async ({ page }) => {
    await page.goto("/pflanzen");
    await page.getByLabel("Familie").selectOption("Solanaceae");
    await page.getByLabel("Pflanzen durchsuchen").fill("Tollkirsche");
    await expect(page.locator(".plant-card")).toHaveCount(1);
    await expect(page.getByText("Schwarze Tollkirsche")).toBeVisible();
  });

  test("zeigt einen Leerzustand und setzt Filter zurück", async ({ page }) => {
    await page.goto("/pflanzen");
    await page.getByLabel("Pflanzen durchsuchen").fill("gibtesnicht");
    await expect(page.getByRole("heading", { name: "Keine Pflanze gefunden" })).toBeVisible();
    await page.getByRole("button", { name: "Filter zurücksetzen" }).click();
    await expect(page.locator(".plant-card")).toHaveCount(29);
  });
});
