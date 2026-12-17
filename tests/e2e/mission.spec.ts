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

test.describe("Mission page", () => {
  test("leads with the three pillars, before who we serve", async ({ page }) => {
    await page.goto("/mission");
    const headings = await page.locator("main h2").allTextContents();
    expect(headings[0]).toBe("How We Move the Mission Forward");
    expect(headings.indexOf("Who We Serve")).toBeGreaterThan(0);
    for (const name of ["Find Support", "Get Involved", "See the Impact"]) {
      await expect(page.locator("#move-the-mission").getByRole("heading", { name })).toBeVisible();
    }
  });

  test("each group tile opens the directory filtered to that group", async ({ page }) => {
    await page.goto("/mission");
    const tiles = page.locator("main section").filter({ has: page.getByRole("heading", { name: "Who We Serve" }) });
    for (const [label, who] of GROUPS) {
      await expect(tiles.getByRole("link", { name: label })).toHaveAttribute("href", `/resources?who=${who}`);
    }
  });

  test("puts crisis contacts in the same section as the warning signs", async ({ page }) => {
    await page.goto("/mission");
    const section = page.locator("main section").filter({ has: page.getByRole("heading", { name: "Learn the Signs" }) });
    await expect(section.getByRole("link", { name: "Call 988" })).toHaveAttribute("href", "tel:988");
    await expect(section.getByRole("link", { name: /text 838255/ })).toHaveAttribute("href", "sms:838255");
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`does not scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/mission");
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});
