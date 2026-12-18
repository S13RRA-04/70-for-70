import { expect, test } from "@playwright/test";

test.describe("homepage latest Voices message", () => {
  test("shows the newest released message with a player and links to the gallery", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("section", { has: page.locator("#home-voice-heading") });
    await expect(section.locator("#home-voice-heading")).not.toBeEmpty();
    await expect(section.locator("video")).toHaveAttribute("preload", "none");
    await expect(section.getByRole("link", { name: "Watch Every Message" })).toHaveAttribute("href", "/voices");
    await expect(section.getByRole("link", { name: "Share this message →" })).toHaveAttribute("href", /^\/voices\/[a-z0-9-]+$/);
  });

  for (const width of [390, 1280]) {
    test(`homepage does not scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
