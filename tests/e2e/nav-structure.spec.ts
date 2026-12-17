import { expect, test, type Page } from "@playwright/test";

async function menuLabels(page: Page, name: string) {
  await page.getByRole("button", { name }).click();
  const labels = (await page.getByLabel(name).getByRole("link").allTextContents()).map((text) => text.trim());
  await page.keyboard.press("Escape");
  return labels;
}

test.describe("org navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
  });

  test("Get Involved nests the ways to give time under Volunteer", async ({ page }) => {
    const labels = await menuLabels(page, "Get Involved");
    const volunteer = labels.indexOf("Volunteer");
    expect(volunteer).toBeGreaterThan(-1);
    expect(labels.slice(volunteer, volunteer + 4)).toEqual(["Volunteer", "Resource partners", "Ambassadors", "Founding Team"]);
    expect(labels).not.toContain("Partners & network");
    expect(labels).not.toContain("Awareness calendar");
  });

  test("About holds Partners & network and the Awareness calendar", async ({ page }) => {
    const labels = await menuLabels(page, "About");
    expect(labels).toContain("Partners & network");
    expect(labels).toContain("Awareness calendar");
  });
});
