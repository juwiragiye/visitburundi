import { expect, test } from "@playwright/test";

test("the province map updates featured destinations and keeps their locale", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/fr");

  const provinces = page.getByRole("group", {
    name: "Choisissez une province",
  });
  await expect(provinces.getByRole("button")).toHaveCount(5);
  await expect(
    provinces.getByRole("button", { name: "Bujumbura" }),
  ).toHaveAttribute("aria-pressed", "true");

  const north = provinces.getByRole("button", { name: "Butanyerera" });
  await north.focus();
  await page.keyboard.press("Enter");
  await expect(north).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("link", { name: /Lac Rwihinda/ }),
  ).toHaveAttribute("href", "/fr/destinations/lake-rwihinda");

  const gitegaLabel = page
    .locator("figure svg text")
    .filter({ hasText: /^Gitega$/ });
  await gitegaLabel.scrollIntoViewIfNeeded();
  const labelBox = await gitegaLabel.boundingBox();
  expect(labelBox).not.toBeNull();
  if (!labelBox) throw new Error("Gitega map label is missing");
  await page.mouse.click(
    labelBox.x + labelBox.width / 2,
    labelBox.y + labelBox.height / 2,
  );
  await expect(
    provinces.getByRole("button", { name: "Gitega" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("link", { name: /Tambourinaires royaux/ }).last(),
  ).toHaveAttribute("href", "/fr/destinations/gishora");
});
