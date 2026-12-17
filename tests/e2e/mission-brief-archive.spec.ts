import { expect, test } from "@playwright/test";

test.describe("Mission Brief archive", () => {
  test("is in the About menu and lists the December 2026 issue", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Mission Brief archive" })).toHaveAttribute("href", "/newsletter/issues");

    await page.goto("/newsletter/issues");
    await expect(page.getByRole("heading", { level: 1, name: "Past issues" })).toBeVisible();
    await page.getByRole("link", { name: /From awareness to action/ }).click();
    await expect(page).toHaveURL(/\/newsletter\/issues\/2026-12$/);
  });

  test("an issue page renders the issue", async ({ page }) => {
    await page.goto("/newsletter/issues/2026-12");
    await expect(page.getByRole("heading", { level: 1, name: "From awareness to action" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Mission at a glance" })).toBeVisible();
    await expect(page.getByText("Figures verified December 17, 2026")).toBeVisible();
    await expect(page.getByRole("link", { name: /Explore VA Vet Centers/ })).toHaveAttribute("href", "https://www.vetcenter.va.gov/");
  });

  test("an unknown issue 404s", async ({ page }) => {
    const res = await page.goto("/newsletter/issues/1999-01");
    expect(res?.status()).toBe(404);
  });

  test("the signup page links the latest issue", async ({ page }) => {
    await page.goto("/newsletter");
    await expect(page.getByRole("link", { name: /From awareness to action/ })).toHaveAttribute("href", "/newsletter/issues/2026-12");
  });
});
