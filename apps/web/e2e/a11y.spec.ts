import { expect, test } from "@playwright/test";

test.describe("Barrierefreiheit (Smoke)", () => {
  test("hat genau eine Hauptüberschrift und Landmarks", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });

  test("Sprunglink ist per Tastatur erreichbar", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Zum Inhalt springen" });
    await expect(skipLink).toBeFocused();
    await skipLink.press("Enter");
    await expect(page.locator("#main")).toBeVisible();
  });

  test("alle Bilder haben Alternativexte", async ({ page }) => {
    await page.goto("/pflanzen");
    await expect(page.locator(".plant-card").first()).toBeVisible();
    const images = page.locator("img");
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
    for (let index = 0; index < count; index += 1) {
      const alt = await images.nth(index).getAttribute("alt");
      expect(alt?.trim().length ?? 0).toBeGreaterThan(0);
    }
  });

  test("Formularelemente haben Labels", async ({ page }) => {
    await page.goto("/pflanzen");
    await expect(page.getByLabel("Pflanzen durchsuchen")).toBeVisible();
    await expect(page.getByLabel("Sortieren")).toBeVisible();
    await expect(page.getByLabel("Familie")).toBeVisible();
  });
});
