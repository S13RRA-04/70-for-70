import { expect, test } from "@playwright/test";

test.describe("founding team", () => {
  test("is in the Get Involved menu and shows the leadership structure and open roles", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("button", { name: "Get Involved" }).click();
    await page.getByLabel("Get Involved").getByRole("link", { name: "Founding Team" }).click();
    await expect(page).toHaveURL(/\/founding-team$/);

    await expect(page.getByText("Founder & Executive Director")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Operations Director" })).toBeVisible();
    await expect(page.getByText("Recruiting")).toHaveCount(4);
    await expect(page.locator("#positions li")).toHaveCount(7);
    await expect(page.locator("#positions")).not.toContainText("Event Volunteers");

    const lanes = page.getByRole("region", { name: "Which is right for you?" });
    await expect(lanes.locator("[aria-current=page]")).toContainText("Founding Team");
    await expect(lanes.getByRole("link", { name: /^Volunteer/ })).toHaveAttribute("href", "/volunteer");
  });

  test("a role's interest link preselects it in the form", async ({ page }) => {
    await page.goto("/founding-team");
    await page.getByRole("link", { name: "I'm interested in Financial Advisor / Treasurer" }).click();
    await expect(page).toHaveURL(/role=Financial%20Advisor%20%2F%20Treasurer#interest$/);
    await expect(page.getByLabel("Role you're interested in")).toHaveValue("Financial Advisor / Treasurer");
    await expect(page.getByLabel(/Referred by/)).toBeVisible();
  });
});
