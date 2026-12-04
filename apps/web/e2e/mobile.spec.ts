import { expect, test } from "@playwright/test";

test.describe("Mobile Nutzung", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("öffnet die mobile Navigation und wechselt in den Explorer", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Menü" }).click();
    await expect(page.getByRole("link", { name: "Pflanzen", exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Pflanzen", exact: true }).click();
    await expect(page).toHaveURL(/\/pflanzen/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("hat keinen horizontalen Overflow auf der Startseite", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("zeigt Karten im Ein-Spalten-Layout", async ({ page }) => {
    await page.goto("/pflanzen");
    const first = page.locator(".plant-card").first();
    await expect(first).toBeVisible();
    const box = await first.boundingBox();
    expect(box?.width ?? 0).toBeLessThan(380);
  });
});
