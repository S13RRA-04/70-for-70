import { expect, test } from "@playwright/test";

test.describe("guitar auction placement", () => {
  test("is not on the homepage", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#auction")).toHaveCount(0);
  });

  test("is in the Shop menu while items are listed", async ({ page, request }) => {
    const listed = (await request.get("/campaigns/stages/auction")).status() !== 404;
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("button", { name: "Shop" }).click();
    const link = page.getByLabel("Shop").getByRole("link", { name: "Signed Guitar Auction" });
    if (listed) await expect(link).toHaveAttribute("href", "/campaigns/stages/auction");
    else await expect(link).toHaveCount(0);
  });
});
