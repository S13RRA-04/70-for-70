import { expect, test } from "@playwright/test";

// The drawer once silently failed to open in production (scroll locked, no
// panel). Keep this covering open, close, and navigate.
test.describe("mobile menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens, closes with Escape, and closes after navigating", async ({ page }) => {
    await page.goto("/");
    const panel = page.locator("#mobile-nav-panel");

    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("link", { name: "Volunteer", exact: true }).last()).toHaveAttribute("href", "/volunteer");
    await expect(panel.getByRole("link", { name: "Get Help Now" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(panel).toHaveCount(0);

    await page.getByRole("button", { name: "Open menu" }).click();
    await panel.getByRole("link", { name: "ROOTS For The 22" }).click();
    await expect(page).toHaveURL(/\/roots$/);
    await expect(panel).toHaveCount(0);
  });
});
