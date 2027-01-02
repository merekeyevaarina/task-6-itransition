import { expect, test, type Page } from "@playwright/test";

const rows = (page: Page) => page.locator("tbody tr[aria-expanded]");
const cards = (page: Page) => page.locator("main .card");
const firstTitle = (page: Page) => rows(page).first().locator("td").nth(1);

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(rows(page)).toHaveCount(20);
});

test("shows movies right after the page loads", async ({ page }) => {
  await expect(page.getByLabel("Language")).toHaveValue("en-US");
  await expect(page.getByLabel("Seed", { exact: true })).toHaveValue("");
  await expect(page.getByRole("columnheader", { name: "Title" })).toBeVisible();
  await expect(rows(page).first().locator("td").first()).toHaveText("1");
  await expect(page.getByText("No movies to show")).toHaveCount(0);
});

test("switches the language of the page and the movies", async ({ page }) => {
  const title = await firstTitle(page).innerText();

  await page.getByLabel("Language").selectOption("de-DE");

  await expect(page.getByRole("columnheader", { name: "Titel" })).toBeVisible();
  await expect(firstTitle(page)).not.toHaveText(title);
});

test("keeps only digits in the seed", async ({ page }) => {
  const seed = page.getByLabel("Seed", { exact: true });

  await seed.pressSequentially("a1b2-3");

  await expect(seed).toHaveValue("123");
});

test("changes the movies with a random seed", async ({ page }) => {
  const title = await firstTitle(page).innerText();

  await page.getByRole("button", { name: "Random seed" }).click();

  await expect(page.getByLabel("Seed", { exact: true })).toHaveValue(/^\d+$/);
  await expect(firstTitle(page)).not.toHaveText(title);
});

test("expands a row with likes and reviews", async ({ page }) => {
  await page.getByLabel(/^Likes:/).fill("10");
  await page.getByLabel(/^Reviews:/).fill("2");
  await expect(page.getByRole("status")).toHaveCount(0);

  const row = rows(page).first();
  await row.click();

  await expect(row).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByLabel("Likes", { exact: true })).toBeVisible();
  await expect(page.locator("tbody li:visible")).toHaveCount(2);

  await row.click();

  await expect(page.locator("tbody li:visible")).toHaveCount(0);
});

test("plays the trailer of a movie", async ({ page }) => {
  const title = await firstTitle(page).innerText();
  const row = rows(page).first();
  const play = page.getByRole("button", { name: "Play trailer" });

  await row.click();
  await expect(page.getByRole("img", { name: title })).toBeVisible();

  await play.click();
  await expect(play).toHaveCount(0);
  await expect(play).toBeVisible({ timeout: 12_000 });

  await play.click();
  await row.click();
  await row.click();
  await expect(play).toBeVisible({ timeout: 2_000 });
});

test("keeps the titles when likes and reviews change", async ({ page }) => {
  const title = await firstTitle(page).innerText();

  await page.getByLabel(/^Likes:/).fill("7.5");
  await page.getByLabel(/^Reviews:/).fill("0.4");

  await expect(page.getByText("Likes: 7.5")).toBeVisible();
  await expect(page.getByText("Reviews: 0.4")).toBeVisible();
  await expect(page.getByRole("status")).toHaveCount(0);
  await expect(firstTitle(page)).toHaveText(title);
});

test("returns to the first page after a setting changes", async ({ page }) => {
  const current = page.locator(".page-item.active");

  await page.getByRole("button", { name: "Next page" }).click();
  await expect(current).toHaveText("2");
  await expect(rows(page).first().locator("td").first()).toHaveText("21");

  await page.getByLabel("Seed", { exact: true }).fill("7");

  await expect(current).toHaveText("1");
  await expect(rows(page).first().locator("td").first()).toHaveText("1");
});

test("loads more cards while scrolling and starts over", async ({ page }) => {
  await page.getByRole("button", { name: "Gallery" }).click();
  await expect(page.getByRole("table")).toHaveCount(0);
  await expect(cards(page)).toHaveCount(20);

  await cards(page).last().scrollIntoViewIfNeeded();
  await expect(cards(page)).toHaveCount(40);
  await cards(page).last().scrollIntoViewIfNeeded();
  await expect(cards(page)).toHaveCount(60);

  await page.getByLabel("Seed", { exact: true }).fill("7");

  await expect(cards(page)).toHaveCount(20);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("offers to retry a failed request", async ({ page }) => {
  await page.route("**/api/movies?*", (route) =>
    route.fulfill({ status: 500 }),
  );
  await page.getByLabel("Seed", { exact: true }).fill("5");
  await expect(page.getByText("Could not load the movies")).toBeVisible();

  await page.unroute("**/api/movies?*");
  await page.getByRole("button", { name: "Try again" }).click();

  await expect(page.getByText("Could not load the movies")).toHaveCount(0);
  await expect(rows(page)).toHaveCount(20);
});
