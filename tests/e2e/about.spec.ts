import { expect, test } from "@playwright/test";

const GROUPS = [
  ["Veterans", "veteran"],
  ["Law Enforcement", "le"],
  ["Fire", "fire"],
  ["EMS", "ems"],
  ["Dispatch", "dispatch"],
  ["Corrections", "corrections"],
  ["Families & Caregivers", "family"],
] as const;

test.describe("About page", () => {
  test("runs in order of importance, with nothing as large as the H1", async ({ page }) => {
    await page.goto("/about");
    const headings = await page.locator("main h2").allTextContents();
    expect(headings).toEqual([
      "How We Move the Mission Forward",
      "Who We Serve",
      "The number changes. The mission doesn't.",
      "Why For The 22 Exists",
      "Where the Mission Stands",
      "How We Work",
      "Where the Mission Is Going",
    ]);
    const h1 = await page.locator("main h1").evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    const sizes = await page.locator("main h2").evaluateAll((els) => els.map((el) => parseFloat(getComputedStyle(el).fontSize)));
    for (const size of sizes) expect(size).toBeLessThan(h1);
    await expect(page.getByText("An independent initiative, not a registered nonprofit.")).toBeVisible();
  });

  test("each group tile opens the directory filtered to that group", async ({ page }) => {
    await page.goto("/about");
    const tiles = page.locator("#who-we-serve");
    for (const [label, who] of GROUPS) {
      await expect(tiles.locator("ul").first().getByRole("link", { name: label })).toHaveAttribute("href", `/resources?who=${who}`);
    }
    await expect(tiles.getByRole("link", { name: "Call 988" })).toHaveAttribute("href", "tel:988");
  });

  test("Why 22 leads with today's figure, not the 2012 one", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator("#why-22")).toContainText("17.7 a day in 2024");
    await expect(page.locator("#why-22").getByRole("link", { name: /What the mark means/ })).toHaveAttribute("href", "/press#the-mark");
  });

  test("keeps the anchors other pages link to", async ({ page }) => {
    await page.goto("/about");
    for (const id of ["move-the-mission", "who-we-serve", "why-it-matters", "why-22", "founders-story", "my-story", "how-we-work", "mission-going"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });

  test("/mission redirects to /about", async ({ page }) => {
    await page.goto("/mission");
    await expect(page).toHaveURL(/\/about$/);
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`does not scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/about");
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("moved off /about", () => {
  test("How to help someone is its own page under Find Support", async ({ page }) => {
    await page.goto("/advocacy");
    await expect(page.getByRole("heading", { level: 1, name: "A Handful of Things Anyone Can Do" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Learn the Signs" })).toBeVisible();
    await expect(page.locator("main").getByRole("link", { name: "Call 988" })).toHaveAttribute("href", "tel:988");
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "How to help someone" })).toHaveAttribute("href", "/advocacy");
  });

  test("the mark and Why black live on /press", async ({ page }) => {
    await page.goto("/press");
    await expect(page.locator("#the-mark")).toHaveCount(1);
    await expect(page.locator("#why-black")).toContainText("Black is mourning");
  });
});
