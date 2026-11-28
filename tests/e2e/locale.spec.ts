import { expect, test } from "@playwright/test";

test("switching languages retains filters and keeps destination links localized", async ({
  page,
}) => {
  await page.goto("/en/destinations?category=Culture");
  await page.locator("#language").selectOption("fr");
  await expect(page).toHaveURL(/\/fr\/destinations\?category=Culture$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");

  const gishora = page.getByRole("link", { name: /Tambourinaires royaux/ });
  await expect(gishora).toHaveAttribute("href", "/fr/destinations/gishora");
  await gishora.click();
  await expect(page).toHaveURL(/\/fr\/destinations\/gishora$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Tambourinaires royaux de Gishora",
  );
});
