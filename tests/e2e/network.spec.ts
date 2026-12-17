import { expect, test } from "@playwright/test";

test.describe("network page", () => {
  test("hero index links to each part of the network", async ({ page }) => {
    await page.goto("/network");
    const index = page.getByRole("navigation", { name: "On this page" });
    for (const [label, id] of [
      ["Resources", "resources"],
      ["Beneficiaries", "beneficiaries"],
      ["Campaign partners", "partners"],
      ["Community", "community"],
    ]) {
      await expect(index.getByRole("link", { name: new RegExp(`^${label}`) })).toHaveAttribute("href", `#${id}`);
      await expect(page.locator(`section#${id}`)).toHaveCount(1);
    }
  });

  test("partner tiles name the partner at rest and open from the keyboard", async ({ page }) => {
    await page.goto("/network");
    const tile = page.locator("#partners details").first();
    await expect(tile.locator("summary")).toContainText(/\w/);
    await expect(tile.getByRole("link", { name: "Partner story" })).toBeHidden();
    await tile.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(tile.getByRole("link", { name: "Partner story" })).toBeVisible();
  });

  for (const width of [390, 768, 1280]) {
    test(`does not scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/network");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
