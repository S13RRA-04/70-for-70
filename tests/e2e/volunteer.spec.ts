import { expect, test } from "@playwright/test";

test.describe("volunteer recruitment", () => {
  test("is reachable from the Get Involved menu, the homepage, and /campaigns", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Or volunteer to help build For The 22" })).toHaveAttribute("href", "/volunteer");
    await expect(page.getByRole("banner").getByRole("link", { name: "Volunteer", exact: true })).toHaveAttribute("href", "/volunteer");
    await expect(page.getByRole("main").getByRole("link", { name: "Volunteer", exact: true }).first()).toHaveAttribute("href", "/volunteer");
    await page.getByRole("button", { name: "Get Involved" }).click();
    await page.getByLabel("Get Involved").getByRole("link", { name: "Volunteer", exact: true }).click();
    await expect(page).toHaveURL(/\/volunteer$/);
    await expect(page.getByRole("heading", { level: 1, name: "Help us build what comes next" })).toBeVisible();

    await page.goto("/campaigns");
    await expect(page.getByRole("link", { name: /^Volunteer/ }).first()).toHaveAttribute("href", "/volunteer");
  });

  test("lists the areas of need and asks for a note before submitting", async ({ page }) => {
    await page.goto("/volunteer");
    await expect(page.getByRole("heading", { name: "Bring what you know" })).toBeVisible();
    const form = page.locator("#volunteer-form form");
    await expect(form.getByRole("checkbox")).toHaveCount(8); // seven areas + "Something else"
    await expect(form.getByRole("checkbox", { name: "Education and mental health" })).toBeVisible();
    await expect(form.getByRole("button", { name: "I want to help" })).toBeVisible();
  });
});
