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
  test("leads with the three pillars, before who we serve", async ({ page }) => {
    await page.goto("/about");
    const headings = await page.locator("main h2").allTextContents();
    expect(headings[0]).toBe("How We Move the Mission Forward");
    expect(headings.indexOf("Who We Serve")).toBeGreaterThan(0);
    for (const name of ["Find Support", "Get Involved", "See the Impact"]) {
      await expect(page.locator("#move-the-mission").getByRole("heading", { name })).toBeVisible();
    }
  });

  test("each group tile opens the directory filtered to that group", async ({ page }) => {
    await page.goto("/about");
    const tiles = page.locator("main section").filter({ has: page.getByRole("heading", { name: "Who We Serve" }) });
    for (const [label, who] of GROUPS) {
      await expect(tiles.getByRole("link", { name: label })).toHaveAttribute("href", `/resources?who=${who}`);
    }
  });

  test("puts crisis contacts in the same section as the warning signs", async ({ page }) => {
    await page.goto("/about");
    const section = page.locator("main section").filter({ has: page.getByRole("heading", { name: "A Handful of Things Anyone Can Do" }) });
    await expect(section.getByRole("link", { name: "Call 988" })).toHaveAttribute("href", "tel:988");
    await expect(section.getByRole("link", { name: /text 838255/ })).toHaveAttribute("href", "sms:838255");
  });

  test("keeps the founder's story and the anchors other pages link to", async ({ page }) => {
    await page.goto("/about");
    for (const id of ["founders-story", "my-story", "why-22", "why-it-matters", "why-black", "the-mark", "mission-going"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    await expect(page.getByRole("heading", { name: "Why For The 22 Exists" })).toBeVisible();
  });

  test("/mission and /advocacy redirect to /about", async ({ page }) => {
    await page.goto("/mission");
    await expect(page).toHaveURL(/\/about$/);
    await page.goto("/advocacy");
    await expect(page).toHaveURL(/\/about#why-it-matters$/);
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`does not scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/about");
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});
