import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("shows the empty table with default settings", async ({ page }) => {
  await expect(page.getByLabel("Language")).toHaveValue("en-US");
  await expect(page.getByLabel("Seed", { exact: true })).toHaveValue("");
  await expect(page.getByRole("columnheader", { name: "Title" })).toBeVisible();
  await expect(page.getByText("No movies to show")).toBeVisible();
});

test("switches the language", async ({ page }) => {
  await page.getByLabel("Language").selectOption("de-DE");

  await expect(page.getByRole("columnheader", { name: "Titel" })).toBeVisible();
  await expect(page.getByText("Keine Filme vorhanden")).toBeVisible();
});

test("keeps only digits in the seed", async ({ page }) => {
  const seed = page.getByLabel("Seed", { exact: true });

  await seed.pressSequentially("a1b2-3");

  await expect(seed).toHaveValue("123");
});

test("fills a random seed", async ({ page }) => {
  await page.getByRole("button", { name: "Random seed" }).click();

  await expect(page.getByLabel("Seed", { exact: true })).toHaveValue(/^\d+$/);
});

test("shows the chosen likes and reviews", async ({ page }) => {
  await page.getByLabel(/^Likes:/).fill("7.5");
  await page.getByLabel(/^Reviews:/).fill("0.4");

  await expect(page.getByText("Likes: 7.5")).toBeVisible();
  await expect(page.getByText("Reviews: 0.4")).toBeVisible();
});

test("switches between the table and the gallery", async ({ page }) => {
  await page.getByRole("button", { name: "Gallery" }).click();
  await expect(page.getByRole("table")).toHaveCount(0);
  await expect(page.getByText("No movies to show")).toBeVisible();

  await page.getByRole("button", { name: "Table" }).click();
  await expect(page.getByRole("table")).toBeVisible();
});

test("returns to the first page after a setting changes", async ({ page }) => {
  const current = page.locator(".page-item.active");
  const previous = page
    .locator(".page-item")
    .filter({ has: page.getByLabel("Previous page") });

  await expect(previous).toHaveClass(/disabled/);
  await page.getByRole("button", { name: "Next page" }).click();
  await expect(current).toHaveText("2");

  await page.getByLabel("Seed", { exact: true }).fill("7");
  await expect(current).toHaveText("1");
});
