import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("appearance follows the system and remembers explicit choices across locales", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/en");
  const root = page.locator("html");
  const appearance = page.getByRole("combobox", { name: "Appearance" });
  await expect(appearance).toHaveValue("system");
  await expect(root).toHaveCSS("color-scheme", "dark");
  const darkBackground = await page
    .locator("body")
    .evaluate((body) => getComputedStyle(body).backgroundColor);

  await appearance.selectOption("light");
  await expect(root).toHaveCSS("color-scheme", "light");
  await expect(page.locator("body")).not.toHaveCSS(
    "background-color",
    darkBackground,
  );

  await page.goto("/fr/plan");
  const frenchAppearance = page.getByRole("combobox", { name: "Apparence" });
  await expect(frenchAppearance).toHaveValue("light");
  await expect(root).toHaveCSS("color-scheme", "light");

  await frenchAppearance.selectOption("dark");
  await page.emulateMedia({ colorScheme: "light" });
  await page.reload();
  await expect(frenchAppearance).toHaveValue("dark");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    darkBackground,
  );

  await frenchAppearance.selectOption("system");
  await expect(root).toHaveCSS("color-scheme", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toHaveCSS("color-scheme", "dark");
});

test("dark theme has no serious or critical accessibility violations on the homepage", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/en");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.filter(
      ({ impact }) => impact === "serious" || impact === "critical",
    ),
  ).toEqual([]);
});
