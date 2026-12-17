import { expect, test } from "@playwright/test";

test.describe("speaking", () => {
  test("is in the About menu after Press & Media", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("button", { name: "About" }).click();
    const labels = (await page.getByLabel("About").getByRole("link").allTextContents()).map((text) => text.trim());
    expect(labels.indexOf("Speaking")).toBe(labels.indexOf("Press & Media") + 1);
  });

  test("lists the talks, the host intro, and the request form", async ({ page }) => {
    await page.goto("/speaking");
    await expect(page.getByRole("heading", { level: 1, name: "Bring the mission to your people" })).toBeVisible();
    await expect(page.locator("#talks li")).toHaveCount(5);
    await expect(page.getByRole("button", { name: "Copy introduction" })).toBeVisible();
    const form = page.locator("#request form");
    await expect(form.getByLabel(/Date or timeframe/)).toBeVisible();
    await expect(form.getByRole("button", { name: "Request Cody as a speaker" })).toBeVisible();
    await expect(page.locator("#request")).toContainText("There is no speaking fee.");
  });
});
