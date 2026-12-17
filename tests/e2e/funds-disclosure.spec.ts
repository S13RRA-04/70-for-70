import { expect, test } from "@playwright/test";

// The STAGES proceeds model isn't formalized; the only settled facts are that
// For The 22 keeps no net proceeds and all of them go to fundraising partners.
// Every page that discusses STAGES money must say exactly that, and no more.
for (const path of ["/campaigns/stages", "/campaigns/stages/auction", "/transparency"]) {
  test(`${path} states the settled STAGES funds disclosure`, async ({ page }) => {
    const response = await page.goto(path);
    test.skip(response?.status() === 404, "auction page only exists while items are listed");
    const main = page.getByRole("main");
    await expect(main).toContainText("For The 22 retains no net proceeds");
    await expect(main).not.toContainText("initial recipient");
    await expect(main).not.toContainText("distributed evenly");
  });
}
