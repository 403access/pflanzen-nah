import { expect, test } from "@playwright/test";

test.describe("Pflanzen-Detailseite", () => {
  test("zeigt Recht, Phasen, Ernte und Quellen", async ({ page }) => {
    await page.goto("/pflanzen/atropa-belladonna");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Schwarze Tollkirsche");
    await expect(page.getByText("Atropa belladonna").first()).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Verschreibungspflichtig" }).first(),
    ).toBeVisible();
    await expect(page.getByText("Belladonnae folium und ihre Zubereitungen").first()).toBeVisible();
    await expect(page.locator(".timeline__item")).toHaveCount(5);
    await expect(
      page.getByRole("heading", { name: "Ernte, Trocknung und Lagerung" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Quellenmatrix" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Anlage 1 AMVV/ }).first()).toBeVisible();
    await expect(page.getByText(/CC BY-SA/).first()).toBeVisible();
  });

  test("verlinkt verwandte Pflanzen derselben Familie", async ({ page }) => {
    await page.goto("/pflanzen/atropa-belladonna");
    await expect(
      page.getByRole("heading", { name: /Weitere Pflanzen aus Solanaceae/ }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /Gemeiner Stechapfel/ }).first()).toBeVisible();
  });

  test("zeigt bei unbekanntem Slug eine 404-Seite", async ({ page }) => {
    await page.goto("/pflanzen/gibt-es-nicht");
    await expect(
      page.getByRole("heading", { name: "Diese Pflanze steht nicht im Register." }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Zum Explorer" })).toBeVisible();
  });

  test("funktioniert als direkter Deep-Link", async ({ page }) => {
    await page.goto("/pflanzen/papaver-somniferum");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Schlafmohn");
    await expect(page.getByText("BtM-verschreibungspflichtig").first()).toBeVisible();
    await expect(page.getByText(/Opium \(der geronnene Saft/).first()).toBeVisible();
  });
});
