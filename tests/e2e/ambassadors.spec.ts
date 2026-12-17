import { expect, test } from "@playwright/test";

test.describe("ambassador recruitment", () => {
  test("is on the homepage, in the Get Involved menu, and on /campaigns", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Become an ambassador in your community" })).toHaveAttribute("href", "/ambassadors");
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Become an ambassador" })).toHaveAttribute("href", "/ambassadors");
    await page.getByRole("button", { name: "Get Involved" }).click();
    await page.getByLabel("Get Involved").getByRole("link", { name: "Ambassadors" }).click();
    await expect(page).toHaveURL(/\/ambassadors$/);
    await expect(page.getByRole("heading", { level: 1, name: "Carry the mission where you live" })).toBeVisible();

    await page.goto("/campaigns");
    await expect(page.getByRole("link", { name: /Become an ambassador/ }).first()).toHaveAttribute("href", "/ambassadors");
  });

  test("sits between the volunteer and founding team lanes", async ({ page }) => {
    await page.goto("/ambassadors");
    const lanes = page.getByRole("region", { name: "Which is right for you?" });
    await expect(lanes.locator("article")).toHaveCount(3);
    await expect(lanes.locator("[aria-current=page]")).toContainText("Ambassador");
    await expect(lanes.getByRole("link", { name: /^Volunteer/ })).toHaveAttribute("href", "/volunteer");
    await expect(lanes.getByRole("link", { name: /See the roles/ })).toHaveAttribute("href", "/founding-team");

    await page.goto("/volunteer");
    await expect(page.getByRole("region", { name: "Which is right for you?" }).getByRole("link", { name: /Become an ambassador/ })).toHaveAttribute(
      "href",
      "/ambassadors",
    );
  });

  test("shows the role and the application form", async ({ page }) => {
    await page.goto("/ambassadors");
    await expect(page.locator("#what-you-do li")).toHaveCount(4);
    const form = page.locator("#apply form");
    await expect(form.getByLabel("Your connection to the mission")).toBeVisible();
    await expect(form.getByRole("button", { name: "Apply to be an ambassador" })).toBeVisible();
  });
});
