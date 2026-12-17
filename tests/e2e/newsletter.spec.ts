import { expect, test } from "@playwright/test";

test.describe("Mission Brief", () => {
  test("is linked from the footer and shows the signup", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Get the Mission Brief" })).toHaveAttribute("href", "/newsletter");

    await page.goto("/newsletter");
    await expect(page.getByRole("heading", { level: 1, name: "Stay close to the mission" })).toBeVisible();
    await expect(page.getByLabel("First Name")).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByRole("button", { name: "Get the Mission Brief" })).toBeVisible();
  });

  test("the privacy policy covers email signups", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page.getByText(/sign up for the Mission Brief/)).toBeVisible();
    await expect(page.getByText(/^Resend:/)).toBeVisible();
  });
});
